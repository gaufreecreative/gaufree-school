// Who Do You Control (WDYC) edge function, copied from the Off-Script template (school-hook).
// Translates questions, replies and lessons between Christa's language and each member's language
// and sends phone alerts. Called by database triggers with a shared hook secret. Tables: wdyc_*.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

let cfg: Record<string, string> | null = null;
let cfgAt = 0;
async function config() {
  if (cfg && Date.now() - cfgAt < 60_000) return cfg;
  const [{ data: s, error: e1 }, { data: c, error: e2 }] = await Promise.all([
    sb.from("wdyc_secrets").select("name,value"),
    sb.from("council_secrets").select("name,value").in("name", ["vapid_public", "vapid_private"]),
  ]);
  if (e1) throw e1;
  if (e2) throw e2;
  const { data: st } = await sb.from("wdyc_settings").select("key,value");
  cfg = Object.fromEntries([...(c ?? []), ...(s ?? []), ...(st ?? []).map((r) => ({ name: r.key, value: r.value }))].map((r) => [r.name, r.value]));
  cfg.app_url ||= "https://who-do-you-control.netlify.app/";
  webpush.setVapidDetails(cfg.app_url, cfg.vapid_public, cfg.vapid_private);
  cfgAt = Date.now();
  return cfg;
}

// ---------- translation ----------
type Lang = string;

async function deepl(texts: string[], from: Lang, to: Lang, key: string): Promise<string[]> {
  const host = key.endsWith(":fx") ? "https://api-free.deepl.com" : "https://api.deepl.com";
  const r = await fetch(host + "/v2/translate", {
    method: "POST",
    headers: { Authorization: "DeepL-Auth-Key " + key, "Content-Type": "application/json" },
    body: JSON.stringify({
      text: texts,
      source_lang: from.toUpperCase(),
      target_lang: to === "en" ? "EN-US" : to === "pt" ? "PT-BR" : to.toUpperCase(),
      preserve_formatting: true,
    }),
  });
  if (!r.ok) throw new Error("deepl " + r.status + " " + (await r.text()).slice(0, 200));
  const j = await r.json();
  return j.translations.map((t: { text: string }) => t.text);
}

// Free fallback (no key): MyMemory. Limited daily volume, chunked to 450 chars.
async function mymemory(text: string, from: Lang, to: Lang): Promise<string> {
  const parts: string[] = [];
  let cur = "";
  for (const seg of text.split(/(?<=[.!?\n])\s*/)) {
    if ((cur + " " + seg).length > 450 && cur) { parts.push(cur); cur = seg; }
    else cur = cur ? cur + " " + seg : seg;
  }
  if (cur) parts.push(cur);
  const out: string[] = [];
  for (const p of parts) {
    if (!p.trim()) { out.push(p); continue; }
    const u = "https://api.mymemory.translated.net/get?langpair=" + from + "|" + to + "&q=" + encodeURIComponent(p);
    const r = await fetch(u);
    const j = await r.json();
    if (j.responseStatus !== 200 && j.responseStatus !== "200") throw new Error("mymemory " + j.responseStatus + " " + j.responseDetails);
    out.push(j.responseData.translatedText);
  }
  return out.join(" ");
}

// Keep ```code blocks``` and `inline code` untouched.
async function translate(text: string | null | undefined, from: Lang, to: Lang): Promise<string> {
  if (!text || !text.trim() || from === to) return text ?? "";
  const c = await config();
  const pieces = text.split(/(```[\s\S]*?```|`[^`\n]+`)/g);
  const idx: number[] = [];
  pieces.forEach((p, i) => { if (!p.startsWith("`") && p.trim()) idx.push(i); });
  if (!idx.length) return text;
  let done: string[];
  if (c.deepl_key) {
    done = await deepl(idx.map((i) => pieces[i]), from, to, c.deepl_key);
  } else {
    done = [];
    for (const i of idx) done.push(await mymemory(pieces[i], from, to));
  }
  idx.forEach((i, k) => {
    // keep the leading/trailing spaces around code
    const lead = pieces[i].match(/^\s*/)![0], trail = pieces[i].match(/\s*$/)![0];
    pieces[i] = lead + done[k].trim() + trail;
  });
  return pieces.join("");
}

// ---------- push ----------
const clip = (s: string, n: number) => {
  const t = (s || "").replace(/\s+/g, " ").trim();
  return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : t;
};

async function push(email: string, payload: Record<string, unknown>) {
  const { data: subs } = await sb.from("wdyc_push").select("*").eq("email", email);
  let sent = 0;
  await Promise.all((subs ?? []).map(async (s) => {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        JSON.stringify(payload), { TTL: 60 * 60 * 24 * 3, urgency: "normal" });
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await sb.from("wdyc_push").delete().eq("endpoint", s.endpoint);
      else console.error("push failed", code, (e as Error).message);
    }
  }));
  return sent;
}

type Member = { email: string; display_name: string; role: string; lang: string; status: string };
async function members() {
  const { data } = await sb.from("wdyc_members").select("email,display_name,role,lang,status");
  const m = (data ?? []) as Member[];
  const by = (e: string) => m.find((x) => x.email === (e || "").toLowerCase());
  return { all: m, teacher: m.find((x) => x.role === "teacher" && x.status === "approved")!, by };
}

// Fill both language versions of a question/work post or a reply.
async function fillMsg(table: "wdyc_posts" | "wdyc_replies", id: string, tLang: Lang, sLang: Lang) {
  const { data: r, error } = await sb.from(table).select("*").eq("id", id).single();
  if (error) throw error;
  const upd = {
    body_t: r.orig_lang === tLang ? r.body_orig : await translate(r.body_orig, r.orig_lang, tLang),
    body_s: r.orig_lang === sLang ? r.body_orig : await translate(r.body_orig, r.orig_lang, sLang),
  };
  await sb.from(table).update(upd).eq("id", id);
  return { ...r, ...upd };
}

async function openCount() {
  const { count } = await sb.from("wdyc_posts").select("id", { count: "exact", head: true }).eq("status", "open");
  return count ?? 0;
}

// ---------- lesson / topic translation caches ----------
// Text fields inside lesson blocks that get translated. Code, links and demo HTML stay as they are.
const TEXT_KEYS = ["md", "caption", "q", "explain", "label", "title"];
function collect(blocks: any[]): string[] {
  const out: string[] = [];
  for (const b of blocks ?? []) {
    for (const k of TEXT_KEYS) if (typeof b[k] === "string" && b[k].trim()) out.push(b[k]);
    if (Array.isArray(b.items)) for (const it of b.items) {
      if (b.type === "sources") continue;
      for (const k of TEXT_KEYS) if (typeof it[k] === "string" && it[k].trim()) out.push(it[k]);
      if (Array.isArray(it.options)) for (const o of it.options) if (typeof o === "string" && o.trim()) out.push(o);
    }
  }
  return out;
}
function apply(blocks: any[], tr: string[]): any[] {
  let i = 0;
  const next = () => tr[i++];
  return (blocks ?? []).map((b) => {
    const nb = { ...b };
    for (const k of TEXT_KEYS) if (typeof b[k] === "string" && b[k].trim()) nb[k] = next();
    if (Array.isArray(b.items)) nb.items = b.items.map((it: any) => {
      if (b.type === "sources") return it;
      const ni = { ...it };
      for (const k of TEXT_KEYS) if (typeof it[k] === "string" && it[k].trim()) ni[k] = next();
      if (Array.isArray(it.options)) ni.options = it.options.map((o: string) => (typeof o === "string" && o.trim() ? next() : o));
      return ni;
    });
    return nb;
  });
}
async function translateMany(texts: string[], from: Lang, to: Lang): Promise<string[]> {
  const out: string[] = [];
  for (let i = 0; i < texts.length; i += 40) {
    const chunk = texts.slice(i, i + 40);
    const c = await config();
    if (c.deepl_key && !chunk.some((t) => t.includes("`"))) out.push(...(await deepl(chunk, from, to, c.deepl_key)));
    else for (const t of chunk) out.push(await translate(t, from, to));
  }
  return out;
}

async function lessonTr(lessonId: string, lang: Lang, tLang: Lang) {
  const { data: l } = await sb.from("wdyc_lessons").select("id,title,blocks,updated_at").eq("id", lessonId).single();
  if (!l) return null;
  if (lang === tLang) return { lesson_id: l.id, lang, title: l.title, blocks: l.blocks };
  const { data: have } = await sb.from("wdyc_lesson_tr").select("*").eq("lesson_id", l.id).eq("lang", lang).maybeSingle();
  if (have && new Date(have.src_updated_at) >= new Date(l.updated_at)) return have;
  const texts = [l.title, ...collect(l.blocks)];
  const tr = await translateMany(texts, tLang, lang);
  const row = { lesson_id: l.id, lang, title: tr[0], blocks: apply(l.blocks, tr.slice(1)), src_updated_at: l.updated_at };
  await sb.from("wdyc_lesson_tr").upsert(row);
  return row;
}

async function topicsTr(lang: Lang, tLang: Lang) {
  if (lang === tLang) return [];
  const { data: topics } = await sb.from("wdyc_topics").select("id,title,summary,updated_at").eq("posted", true);
  const { data: have } = await sb.from("wdyc_topic_tr").select("*").eq("lang", lang);
  const map = new Map((have ?? []).map((h) => [h.topic_id, h]));
  const need = (topics ?? []).filter((t) => !map.has(t.id) || new Date(map.get(t.id).src_updated_at) < new Date(t.updated_at));
  if (need.length) {
    const texts: string[] = [];
    need.forEach((t) => { texts.push(t.title); texts.push(t.summary || "-"); });
    const tr = await translateMany(texts, tLang, lang);
    const rows = need.map((t, i) => ({ topic_id: t.id, lang, title: tr[i * 2], summary: t.summary ? tr[i * 2 + 1] : "", src_updated_at: t.updated_at }));
    await sb.from("wdyc_topic_tr").upsert(rows);
    rows.forEach((r) => map.set(r.topic_id, r));
  }
  return [...map.values()];
}

async function uiTr(lang: Lang) {
  const c = await config();
  const version = c.ui_version || "1";
  const { data: have } = await sb.from("wdyc_ui_tr").select("strings").eq("lang", lang).eq("version", version).maybeSingle();
  if (have) return have.strings;
  const en = JSON.parse(c.ui_en || "{}") as Record<string, string>;
  const keys = Object.keys(en);
  if (!keys.length) return {};
  // keep {placeholders} intact by wrapping them as code
  const src = keys.map((k) => en[k].replace(/\{(\w+)\}/g, "`{$1}`"));
  const tr = await translateMany(src, "en", lang);
  const strings = Object.fromEntries(keys.map((k, i) => [k, tr[i].replace(/`\{(\w+)\}`/g, "{$1}")]));
  await sb.from("wdyc_ui_tr").upsert({ lang, version, strings });
  return strings;
}

const UI: Record<string, Record<string, string>> = {
  es: { replied: "respondió", lesson: "Nueva lección", on: "Las alertas están activadas.", approved: "¡Bienvenido! Tu solicitud fue aprobada." },
  en: { replied: "replied", lesson: "New lesson", on: "Alerts are on.", approved: "Welcome! Your application was approved." },
};
const ui = (lang: string) => UI[lang] ?? UI.en;

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });
const LANG = /^[a-z]{2}$/;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const c = await config();
    const body = await req.json().catch(() => ({}));
    const m = await members();
    const T = m.teacher;
    const tLang = (T?.lang || c.teacher_lang || "en") as Lang;
    const app = c.app_url;

    // ----- calls from the app -----
    if (req.headers.get("x-school-hook") !== c.hook_secret) {
      if (body.op === "ui") {
        if (!LANG.test(body.lang || "")) return json({ error: "lang" }, 400);
        return json({ strings: body.lang === "en" ? {} : await uiTr(body.lang) });
      }
      if (body.op === "testimonials") {
        // public: approved testimonials, translated into the reader's language and cached
        const want = (LANG.test(body.lang || "") ? body.lang : "en") as Lang;
        const { data: rows } = await sb.from("wdyc_testimonials").select("id,display_name,show_name,orig_lang,body_orig,body_en,tr,created_at").eq("status", "approved").order("created_at", { ascending: false }).limit(30);
        const out = [];
        for (const r of rows ?? []) {
          let text = r.orig_lang === want ? r.body_orig : want === "en" && r.body_en ? r.body_en : r.tr?.[want];
          if (!text) {
            try { text = await translate(r.body_orig, r.orig_lang as Lang, want); await sb.from("wdyc_testimonials").update({ tr: { ...(r.tr || {}), [want]: text } }).eq("id", r.id); }
            catch (_) { text = r.body_orig; }
          }
          out.push({ id: r.id, name: r.show_name ? String(r.display_name).split(" ")[0] : null, text, original: r.orig_lang !== want ? r.body_orig : null, lang: r.orig_lang, date: r.created_at });
        }
        return json({ school: c.school_name || "Who Do You Control", url: app, testimonials: out });
      }
      const auth = req.headers.get("Authorization") || "";
      const { data: u } = await sb.auth.getUser(auth.replace(/^Bearer /, ""));
      const me = m.by(u?.user?.email ?? "");
      if (!me || me.status !== "approved") return json({ error: "forbidden" }, 403);
      const lang = (me.role === "teacher" && LANG.test(body.lang || "") ? body.lang : me.lang) as Lang;
      if (body.op === "test") {
        const n = await push(me.email, { title: c.school_name || "Who Do You Control", body: ui(me.lang).on, url: app, tag: "school-test" });
        return json({ sent: n });
      }
      if (body.op === "topics") return json({ topics: await topicsTr(lang, tLang) });
      if (body.op === "lesson") {
        // students may only translate lessons they can see
        if (me.role !== "teacher") {
          const { data: l } = await sb.from("wdyc_lessons").select("posted,student_email").eq("id", body.id).single();
          if (!l || !l.posted || (l.student_email && l.student_email !== me.email)) return json({ error: "forbidden" }, 403);
        }
        return json({ lesson: await lessonTr(body.id, lang, tLang) });
      }
      return json({ error: "bad request" }, 400);
    }

    // ----- database triggers -----
    if (body.table === "wdyc_members") {
      const who = m.by(body.email);
      if (!who) return new Response("ok");
      if (body.status === "pending" && T) {
        const { count } = await sb.from("wdyc_members").select("email", { count: "exact", head: true }).eq("status", "pending");
        await push(T.email, { title: "New application", body: `${who.display_name} wants to join`, url: app + "#apps", tag: "school-apps", badge: count ?? 1 });
      } else if (body.status === "approved" && body.op === "UPDATE") {
        await push(who.email, { title: c.school_name || "Who Do You Control", body: ui(who.lang).approved, url: app, tag: "school-welcome" });
      }
    } else if (body.table === "wdyc_posts") {
      const { data: p0 } = await sb.from("wdyc_posts").select("student_email").eq("id", body.id).single();
      const S = m.by(p0!.student_email)!;
      const r = await fillMsg("wdyc_posts", body.id, tLang, S.lang as Lang);
      if (m.by(r.author_email)?.role === "student") {
        await push(T.email, {
          title: r.kind === "work" ? `${S.display_name} shared a win` : r.kind === "bug" ? `🐞 ${S.display_name} reported a problem` : `${S.display_name} asked a question`,
          body: clip(r.body_t, 160), url: app + "#p=" + r.id, tag: "school-" + r.id, badge: await openCount(),
        });
      } else {
        await push(S.email, { title: T.display_name, body: clip(r.body_s, 160), url: app + "#p=" + r.id, tag: "school-" + r.id });
      }
    } else if (body.table === "wdyc_replies") {
      const { data: rp } = await sb.from("wdyc_replies").select("post_id").eq("id", body.id).single();
      const { data: p } = await sb.from("wdyc_posts").select("id,student_email").eq("id", rp!.post_id).single();
      const S = m.by(p!.student_email)!;
      const r = await fillMsg("wdyc_replies", body.id, tLang, S.lang as Lang);
      if (m.by(r.author_email)?.role === "teacher") {
        await push(S.email, { title: `${T.display_name} ${ui(S.lang).replied}`, body: clip(r.body_s, 160), url: app + "#p=" + p!.id, tag: "school-" + p!.id });
      } else {
        await push(T.email, { title: `${S.display_name} replied`, body: clip(r.body_t, 160), url: app + "#p=" + p!.id, tag: "school-" + p!.id, badge: await openCount() });
      }
    } else if (body.table === "wdyc_testimonials") {
      const { data: t } = await sb.from("wdyc_testimonials").select("id,display_name,orig_lang,body_orig").eq("id", body.id).single();
      if (t) {
        const en = t.orig_lang === "en" ? t.body_orig : await translate(t.body_orig, t.orig_lang as Lang, "en" as Lang).catch(() => null);
        if (en) await sb.from("wdyc_testimonials").update({ body_en: en }).eq("id", t.id);
        if (T) await push(T.email, { title: `⭐ ${t.display_name} left a testimonial`, body: clip(en || t.body_orig, 160), url: app + "#testimonials", tag: "school-t-" + t.id });
      }
    } else if (body.table === "wdyc_lessons") {
      const { data: l } = await sb.from("wdyc_lessons").select("id,title,student_email,posted").eq("id", body.id).single();
      if (l?.posted) {
        const targets = m.all.filter((x) => x.role === "student" && x.status === "approved" && (!l.student_email || x.email === l.student_email));
        for (const S of targets) {
          let title = l.title;
          try { title = (await lessonTr(l.id, S.lang as Lang, tLang))?.title ?? l.title; } catch (_) { /* send in teacher's language */ }
          await push(S.email, { title: ui(S.lang).lesson, body: clip(title, 160), url: app + "#l=" + l.id, tag: "school-l-" + l.id });
        }
      }
    }
    return new Response("ok");
  } catch (e) {
    console.error("wdyc-hook error", (e as Error).message);
    return json({ error: "error" }, 500);
  }
});
