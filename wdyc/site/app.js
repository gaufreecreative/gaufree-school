// Who Do You Control (WDYC), A GauFree Academy. Built from the Off-Script template.
// One-page phone app for Christa (teacher) and members (parents, educators, women and mothers with ADHD).
// Students read lessons and ask questions in their own language; the teacher works in theirs.
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const CFG = window.SCHOOL_CONFIG;
const RECOVERY = /type=recovery/.test(location.hash);
const sb = createClient(CFG.supabaseUrl, CFG.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true } });
const FN = CFG.supabaseUrl + "/functions/v1/wdyc-hook";
const UI_VERSION = "2";

// Languages offered at sign-up. Any two-letter code the translator supports works.
const LANGS = [
  ["en","English"],["es","Español"],["fr","Français"],["pt","Português"],["de","Deutsch"],["it","Italiano"],
  ["nl","Nederlands"],["pl","Polski"],["ro","Română"],["uk","Українська"],["ru","Русский"],["tr","Türkçe"],
  ["ar","العربية"],["he","עברית"],["fa","فارسی"],["hi","हिन्दी"],["bn","বাংলা"],["ur","اردو"],["id","Bahasa Indonesia"],
  ["ms","Bahasa Melayu"],["vi","Tiếng Việt"],["th","ไทย"],["tl","Tagalog"],["zh","中文"],["ja","日本語"],["ko","한국어"],
  ["sw","Kiswahili"],["el","Ελληνικά"],["cs","Čeština"],["sk","Slovenčina"],["hu","Magyar"],["sv","Svenska"],
  ["da","Dansk"],["nb","Norsk"],["fi","Suomi"],["et","Eesti"],["lv","Latviešu"],["lt","Lietuvių"],["bg","Български"],
  ["sl","Slovenščina"],["ht","Kreyòl ayisyen"],
];
const langName = (c) => (LANGS.find((l) => l[0] === c) || [c, c.toUpperCase()])[1];
const RTL = ["ar", "he", "fa", "ur"];

// ---------- words on screen (English is the source; Spanish is hand-written; others are machine-translated once) ----------
const EN = {
  share_t: "Share a testimonial", t_title: "Share your experience", t_intro: "Write a few words about your time here, in your own language. Christa reads it first. If approved, it may be shown on the website, translated for new members. Please don't name any child.", your_t: "Your testimonial", t_placeholder: "What did you learn? How has it helped you or your family or classroom?", show_name: "Show my first name with it", t_thanks: "Thank you! Christa will read it soon.", t_pending: "Waiting for approval", t_approved: "Shown on the website", t_hidden: "Not shown", your_ts: "Your testimonials", students_say: "What members say", t_too_short: "Please write a little more.",
  log_in: "Log in", sign_up: "Sign up", check_email: "Check your email", login_intro: "Welcome back. Log in with your email and password.", signup_intro: "New here? Choose a password to create your account, then apply to join.", no_account: "No account with that email yet. Tap Sign up.",
  password: "Password", forgot: "Forgot password?", forgot_intro: "Enter your email and we'll send you a link to choose a new password.", send_reset: "Send reset link", back_to_login: "Back to log in", new_password: "New password", pw_rule: "Use at least 8 characters.", bad_login: "Email or password is wrong.", confirm_first: "Please confirm your email first. Check your inbox for the link.", confirm_sent: "We sent you a link to confirm your email. Tap it once, then you can log in with your password.", reset_sent: "We sent you a link to choose a new password.", already_account: "You already have an account. Log in, or tap Forgot password to set one.",
  signin_title: "Sign in", signin_intro: "Enter your email and we'll send you a sign-in link.",
  email: "Email", send_code: "Email me a sign-in link", code: "Code from the email", sign_in: "Sign in",
  code_sent: "Check your email and tap the sign-in link. It can take a minute.", other_email: "Use a different email",
  language: "Language", app_lang_note: "The whole app will be shown in this language.",
  apply_title: "Join Who Do You Control", apply_intro: "Tell us a little about you. Christa reviews every application.", groups_q: "I am a… (pick any)", g_parent: "Parent or caregiver", g_educator: "Teacher or educator", g_adhd: "Woman or mother with ADHD", agree: "I understand this is education and lived experience, not medical, diagnostic or therapy advice. I will describe situations, never a child's name, school or other details that could identify them.", agree_needed: "Please tick the box to continue.", not_advice: "Education and lived experience, not medical or therapy advice. In a crisis, call or text 988 (Canada) or your local emergency number.", for_you: "For you", all_topics: "All topics", child_note: "Describe the situation, not the child: no names, schools, photos or details that could identify a child or student.", privacy: "Your questions are private. Only Christa and her support team see them.", groups_label: "About me", free_tester: "Free tester",
  your_name: "Your name", why: "What brings you here? (optional)", send_application: "Send application",
  pending_title: "Application sent", pending_body: "Christa will review it soon. You'll hear back as soon as it's approved.",
  check_again: "Check again", declined_title: "Not approved", declined_body: "Your application wasn't approved this time. You can apply again.",
  apply_again: "Apply again", pay_title: "Membership", pay_body: "You're approved! Membership is a monthly subscription, with a founding price of ${price} CAD a month. Online payment opens soon, and Christa will let you know the moment it does.",
  learn: "Learn", ask: "Ask", my_questions: "My questions", me: "Me",
  topics: "Topics", lessons: "Lessons", no_topics: "No topics yet. Christa is getting things ready.",
  no_lessons: "No lessons here yet.", min: "{n} min",
  ask_title: "Ask Christa", ask_intro: "Write in your own language. Christa will answer in it too.",
  kind_question: "Question", kind_work: "Share a win", kind_bug: "Report a problem", your_bug: "What went wrong? What were you doing when it happened?", bug_note: "We add your device and screen details automatically, so you only need to describe the problem.", report_bug: "Report a problem with the app", your_question: "Your question", your_work: "What went well? Christa loves to hear it.",
  about_topic: "About a topic (optional)", none: "None", send: "Send", sent: "Sent!",
  no_questions: "No questions yet. Ask anything!", waiting: "Waiting for an answer", answered: "Answered",
  translating: "Translating…", show_original: "Show original", reply: "Reply", write_reply: "Write a reply",
  you: "You", quiz: "Quick check", correct: "Correct!", try_again: "Not quite. Try again.",
  try_it: "Try it yourself", sources: "Sources", ask_about_lesson: "Ask a question about this lesson",
  alerts: "Alerts", alerts_on: "Alerts are on", alerts_off: "Turn on alerts", alerts_test: "Send a test alert",
  alerts_unsupported: "To get alerts on iPhone, first add this app to your Home Screen (Share, then Add to Home Screen).",
  sign_out: "Sign out", save: "Save", saved: "Saved", signed_in_as: "Signed in as {email}",
  install_tip: "Tip: add this app to your Home Screen so it opens like a normal app.",
  error: "Something went wrong. Please try again.", back: "Back", loading: "Loading…",
  free_plan: "Free access", founding_plan: "Founding member", standard_plan: "Standard",
};

let STR = EN;
const t = (k, v = {}) => (STR[k] || EN[k] || k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "");

async function loadStrings(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL.includes(lang) ? "rtl" : "ltr";
  if (lang === "en") { STR = EN; return; }
  const key = "ui_" + lang + "_" + UI_VERSION;
  const cached = localStorage.getItem(key);
  if (cached) { STR = { ...EN, ...JSON.parse(cached) }; return; }
  try {
    const r = await fetch(FN, { method: "POST", headers: { "Content-Type": "application/json", apikey: CFG.supabaseKey }, body: JSON.stringify({ op: "ui", lang }) });
    const j = await r.json();
    if (j.strings && Object.keys(j.strings).length) { localStorage.setItem(key, JSON.stringify(j.strings)); STR = { ...EN, ...j.strings }; }
  } catch (_) { STR = EN; }
}

// ---------- tiny helpers ----------
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const md = (s) => DOMPurify.sanitize(marked.parse(String(s ?? ""), { breaks: true }), { ADD_ATTR: ["target"] });
function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2600); }
const when = (d) => { const x = new Date(d); const s = (Date.now() - x) / 1000; if (s < 60) return "•"; if (s < 3600) return Math.floor(s / 60) + "m"; if (s < 86400) return Math.floor(s / 3600) + "h"; return x.toLocaleDateString(S.lang, { month: "short", day: "numeric" }); };
async function fn(body) {
  const { data: { session } } = await sb.auth.getSession();
  const r = await fetch(FN, { method: "POST", headers: { "Content-Type": "application/json", apikey: CFG.supabaseKey, Authorization: "Bearer " + (session?.access_token || "") }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error("fn " + r.status);
  return r.json();
}
function fail(e) { console.error(e); toast(t("error")); }

// ---------- state ----------
const S = {
  lang: localStorage.getItem("lang") || (navigator.language || "en").slice(0, 2).toLowerCase(),
  who: null, tab: null, stack: [], sentCodeTo: null,
  members: [], topics: [], topicTr: {},
};
if (!LANGS.some((l) => l[0] === S.lang)) S.lang = "en";
const isTeacher = () => S.who?.role === "teacher";
const me = () => S.who?.member;
const schoolName = () => S.who?.settings?.school_name || CFG.fallbackName;

// ---------- rendering frame ----------
function frame({ title, back = false, body, tabs = true }) {
  const tabList = isTeacher()
    ? [["inbox", "📥", "Questions"], ["topics", "📚", "Topics"], ["people", "👥", "Members"], ["me", "⚙️", "Settings"]]
    : [["learn", "📚", t("learn")], ["ask", "✍️", t("ask")], ["mine", "💬", t("my_questions")], ["me", "🙂", t("me")]];
  $("#app").innerHTML = `
    <header class="top">
      ${back ? `<button class="back" data-a="back" aria-label="${esc(t("back"))}">‹</button>` : `<img class="crest" src="icon-192.png" alt="">`}
      <h1>${esc(title)}</h1>
    </header>
    <main>${body}</main>
    ${tabs && S.who?.role ? `<nav class="tabs"><div class="in">${tabList.map(([k, e, l]) =>
      `<button data-a="tab" data-id="${k}" class="${S.tab === k ? "on" : ""}"><span class="e">${e}</span>${esc(l)}${badgeFor(k)}</button>`).join("")}</div></nav>` : ""}`;
  window.scrollTo(0, 0);
}
let counts = { open: 0, apps: 0 };
function badgeFor(k) {
  if (k === "inbox" && counts.open) return `<span class="badge">${counts.open}</span>`;
  if (k === "people" && counts.apps) return `<span class="badge">${counts.apps}</span>`;
  return "";
}
function loading(title = "") { frame({ title, body: `<div class="center"><div class="spinner"></div></div>` }); }
function langSelect(id, val) {
  return `<select id="${id}">${LANGS.map(([c, n]) => `<option value="${c}" ${c === val ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>`;
}

const GROUPS = ["parent", "educator", "adhd"];
const groupBoxes = (sel = []) => GROUPS.map((g) => `<label class="check"><input type="checkbox" name="grp" value="${g}" ${sel.includes(g) ? "checked" : ""}> ${esc(t("g_" + g))}</label>`).join("");
const readGroups = () => [...document.querySelectorAll("input[name=grp]:checked")].map((x) => x.value);
const groupPills = (gs) => (gs || []).map((g) => `<span class="pill">${esc(t("g_" + g))}</span>`).join(" ");

const crestFooter = () => `<footer class="gfwm"><img src="gaufree-crest.png" alt="GauFree" width="120"><div class="gf-tag">A GauFree Academy</div></footer>`;

// ---------- navigation ----------
const views = {};
function go(view, arg, push = true) {
  if (push && S.view) S.stack.push([S.view, S.arg]);
  S.view = view; S.arg = arg;
  Promise.resolve(views[view](arg)).catch(fail);
}
function tab(k) { S.tab = k; S.stack = []; S.view = null; go(k, null, false); }
function back() { const p = S.stack.pop(); if (p) go(p[0], p[1], false); else tab(S.tab); }

// ---------- start ----------
async function start() {
  await loadStrings(S.lang);
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return views.signin();
  if (RECOVERY || S.authMode === "newpw") { S.authMode = "newpw"; return views.signin(); }
  await refreshWho();
  route();
}
async function refreshWho() {
  const { data, error } = await sb.rpc("wdyc_whoami");
  if (error) throw error;
  S.who = data;
  const m = data.member;
  if (m?.lang && m.lang !== S.lang) { S.lang = m.lang; localStorage.setItem("lang", S.lang); await loadStrings(S.lang); }
  document.title = schoolName();
}
function route() {
  const m = me();
  if (!m) return views.apply();
  if (m.status === "pending") return views.pending();
  if (m.status === "declined" || m.status === "removed") return views.declined();
  if (!S.who.role) return views.paywall();
  loadCounts();
  const h = location.hash;
  S.tab = isTeacher() ? "inbox" : "learn";
  if (h.startsWith("#p=")) { S.tab = isTeacher() ? "inbox" : "mine"; S.view = S.tab; go("post", h.slice(3)); }
  else if (h.startsWith("#l=")) { S.tab = isTeacher() ? "topics" : "learn"; S.view = S.tab; go(isTeacher() ? "editLesson" : "lesson", h.slice(3)); }
  else if (h === "#apps" && isTeacher()) tab("people");
  else if (h === "#testimonials" && isTeacher()) { S.tab = "people"; S.view = "people"; go("reviews"); }
  else if (h === "#testimonial" && !isTeacher()) { S.tab = "me"; S.view = "me"; go("testimonial"); }
  else tab(S.tab);
  history.replaceState(null, "", location.pathname);
}
async function loadCounts() {
  if (!isTeacher()) return;
  const [{ count: open }, { count: apps }] = await Promise.all([
    sb.from("wdyc_posts").select("id", { count: "exact", head: true }).eq("status", "open"),
    sb.from("wdyc_members").select("email", { count: "exact", head: true }).eq("status", "pending"),
  ]);
  counts = { open: open || 0, apps: apps || 0 };
  document.querySelectorAll("nav.tabs button").forEach((b) => { const k = b.dataset.id; b.querySelector(".badge")?.remove(); b.insertAdjacentHTML("beforeend", badgeFor(k)); });
  if (navigator.setAppBadge) (counts.open + counts.apps ? navigator.setAppBadge(counts.open + counts.apps) : navigator.clearAppBadge()).catch(() => {});
}

// ---------- log in / sign up (email + password) ----------
views.signin = () => {
  S.who = null;
  const mode = S.authMode || "login";
  const pw = (id, ac) => `<label for="${id}">${esc(t("password"))}</label><input id="${id}" type="password" autocomplete="${ac}" minlength="8">`;
  let inner;
  if (mode === "sent") inner = `
        <h2 style="margin-top:0">📬 ${esc(t("check_email"))}</h2>
        <p>${esc(t(S.sentWhy === "reset" ? "reset_sent" : "confirm_sent"))}</p><p class="small muted">${esc(S.sentCodeTo || "")}</p>
        <button class="link" data-a="authMode" data-id="login">${esc(t("back_to_login"))}</button>`;
  else if (mode === "newpw") inner = `
        <h2 style="margin-top:0">🔑 ${esc(t("new_password"))}</h2>
        ${pw("pw1", "new-password")}
        <button class="btn block" data-a="setNewPw">${esc(t("save"))}</button>`;
  else if (mode === "forgot") inner = `
        <h2 style="margin-top:0">${esc(t("forgot"))}</h2>
        <p class="muted">${esc(t("forgot_intro"))}</p>
        <label for="email">${esc(t("email"))}</label>
        <input id="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com">
        <button class="btn block" data-a="sendReset">${esc(t("send_reset"))}</button>
        <button class="link" data-a="authMode" data-id="login">${esc(t("back_to_login"))}</button>`;
  else inner = `
        <div class="row" style="gap:8px;margin-bottom:14px">
          <button class="btn ${mode === "login" ? "" : "ghost"} grow" data-a="authMode" data-id="login">${esc(t("log_in"))}</button>
          <button class="btn ${mode === "signup" ? "" : "ghost"} grow" data-a="authMode" data-id="signup">${esc(t("sign_up"))}</button>
        </div>
        <p class="muted">${esc(t(mode === "login" ? "login_intro" : "signup_intro"))}</p>
        <label for="email">${esc(t("email"))}</label>
        <input id="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com">
        ${pw("pw", mode === "login" ? "current-password" : "new-password")}
        ${mode === "signup" ? `<p class="small muted">${esc(t("pw_rule"))}</p>` : ""}
        <button class="btn block" data-a="${mode === "login" ? "doLogin" : "doSignup"}">${esc(t(mode === "login" ? "log_in" : "sign_up"))}</button>
        ${mode === "login" ? `<button class="link" data-a="authMode" data-id="forgot">${esc(t("forgot"))}</button>` : ""}`;
  frame({ title: CFG.fallbackName, tabs: false, body: `
    <div class="hero"><img src="logo.png" alt="Who Do You Control logo" width="170"><div class="hero-name">${esc(CFG.fallbackName)}</div><div class="hero-tag">${esc(CFG.tagline || "")}</div></div>
    <div class="row" style="justify-content:flex-end;margin-bottom:10px"><span>🌐</span><div style="width:150px">${langSelect("lang", S.lang)}</div></div>
    <div class="card">${inner}</div>
    <div id="tsts"></div>
    <p class="small muted center" style="min-height:0">${esc(t("install_tip"))}</p>
    <p class="small muted center" style="min-height:0">${esc(t("not_advice"))}</p>
    ${crestFooter()}` });
  showTestimonials();
  $("#lang").onchange = async (e) => { S.lang = e.target.value; localStorage.setItem("lang", S.lang); await loadStrings(S.lang); views.signin(); };
  const go = $("[data-a=doLogin],[data-a=doSignup]");
  if (go) $("#pw").addEventListener("keydown", (e) => { if (e.key === "Enter") go.click(); });
};
async function showTestimonials() {
  const box = $("#tsts"); if (!box) return;
  try {
    const lang = S.lang;
    const r = await fetch(FN, { method: "POST", headers: { "Content-Type": "application/json", apikey: CFG.supabaseKey }, body: JSON.stringify({ op: "testimonials", lang }) });
    const j = await r.json();
    if (!$("#tsts") || S.lang !== lang || !j.testimonials?.length) return;
    $("#tsts").innerHTML = `<h2 style="text-align:center">⭐ ${esc(t("students_say"))}</h2>` + j.testimonials.slice(0, 6).map((x) => `<figure class="card tst">
      <blockquote>“${esc(x.text)}”</blockquote>${x.original ? `<details class="small muted"><summary>${esc(t("show_original"))}</summary>${esc(x.original)}</details>` : ""}
      <figcaption class="small muted">${x.name ? esc(x.name) + ", " : ""}${esc(langName(x.lang))}</figcaption></figure>`).join("");
  } catch (_) { /* landing works without them */ }
}
const A = {};
const readEmail = () => { const e = ($("#email")?.value || "").trim().toLowerCase(); return /^\S+@\S+\.\S+$/.test(e) ? e : null; };
A.authMode = (el) => { const e = $("#email")?.value; S.authMode = el.dataset.id; views.signin(); if (e && $("#email")) $("#email").value = e; };
A.doLogin = async (el) => {
  const email = readEmail(), password = $("#pw").value;
  if (!email) return toast(t("email"));
  if (!password) return toast(t("password"));
  el.disabled = true;
  const { error } = await sb.auth.signInWithPassword({ email, password });
  el.disabled = false;
  if (error) { console.error(error); return toast(/confirm/i.test(error.message) ? t("confirm_first") : t("bad_login")); }
  S.authMode = "login"; await refreshWho(); route();
};
A.doSignup = async (el) => {
  const email = readEmail(), password = $("#pw").value;
  if (!email) return toast(t("email"));
  if (password.length < 8) return toast(t("pw_rule"));
  el.disabled = true;
  const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin } });
  el.disabled = false;
  if (error) { console.error(error); return toast(error.message || t("error")); }
  if (data.user && !(data.user.identities || []).length) { S.authMode = "login"; views.signin(); $("#email").value = email; return toast(t("already_account")); }
  if (data.session) { S.authMode = "login"; await refreshWho(); return route(); }
  S.sentCodeTo = email; S.sentWhy = "confirm"; S.authMode = "sent"; views.signin();
};
A.sendReset = async (el) => {
  const email = readEmail(); if (!email) return toast(t("email"));
  el.disabled = true;
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin });
  el.disabled = false;
  if (error) { console.error(error); return toast(error.message || t("error")); }
  S.sentCodeTo = email; S.sentWhy = "reset"; S.authMode = "sent"; views.signin();
};
A.setNewPw = async (el) => {
  const password = $("#pw1").value; if (password.length < 8) return toast(t("pw_rule"));
  el.disabled = true;
  const { error } = await sb.auth.updateUser({ password });
  el.disabled = false;
  if (error) { console.error(error); return toast(error.message || t("error")); }
  toast(t("saved")); S.authMode = "login"; await refreshWho(); route();
};
A.otherEmail = () => { S.sentCodeTo = null; views.signin(); };
A.signOut = async () => { await unsubscribePush().catch(() => {}); await sb.auth.signOut(); S.who = null; views.signin(); };

// ---------- apply / waiting ----------
views.apply = (again = false) => {
  frame({ title: schoolName(), tabs: false, body: `
    <div class="card">
      <h2 style="margin-top:0">${esc(t("apply_title"))}</h2>
      <p class="muted">${esc(t("apply_intro"))}</p>
      <label for="name">${esc(t("your_name"))}</label><input id="name" type="text" maxlength="80" value="${esc(me()?.display_name || "")}">
      <label for="alang">${esc(t("language"))}</label>${langSelect("alang", S.lang)}
      <p class="small muted">${esc(t("app_lang_note"))}</p>
      <label>${esc(t("groups_q"))}</label>${groupBoxes(me()?.groups || [])}
      <label for="why">${esc(t("why"))}</label><textarea id="why" maxlength="1000"></textarea>
      <label class="check"><input type="checkbox" id="agree"> ${esc(t("agree"))}</label>
      <button class="btn block" data-a="sendApp">${esc(t("send_application"))}</button>
    </div>
    <p class="small muted">${esc(t("signed_in_as", { email: S.who?.email }))} · <button class="link" data-a="signOut">${esc(t("sign_out"))}</button></p>` });
  $("#alang").onchange = async (e) => { S.lang = e.target.value; localStorage.setItem("lang", S.lang); const n = $("#name").value, w = $("#why").value, g = readGroups(), ag = $("#agree").checked; await loadStrings(S.lang); views.apply(); $("#name").value = n; $("#why").value = w; $("#agree").checked = ag; document.querySelectorAll("input[name=grp]").forEach((x) => { x.checked = g.includes(x.value); }); $("#alang").value = S.lang; };
};
A.sendApp = async (el) => {
  const name = $("#name").value.trim(); if (!name) return $("#name").focus();
  if (!$("#agree").checked) return toast(t("agree_needed"));
  el.disabled = true;
  const { data, error } = await sb.rpc("wdyc_apply", { p_name: name, p_lang: $("#alang").value, p_reason: $("#why").value.trim(), p_groups: readGroups() });
  el.disabled = false;
  if (error) return fail(error);
  S.who = data; route();
};
views.pending = () => frame({ title: schoolName(), tabs: false, body: `
  <div class="center"><div style="font-size:48px">⏳</div><h2>${esc(t("pending_title"))}</h2><p class="muted">${esc(t("pending_body"))}</p>
  <button class="btn" data-a="recheck">${esc(t("check_again"))}</button>
  <p class="small muted" style="margin-top:24px">${esc(t("signed_in_as", { email: S.who?.email }))} · <button class="link" data-a="signOut">${esc(t("sign_out"))}</button></p></div>` });
views.declined = () => frame({ title: schoolName(), tabs: false, body: `
  <div class="center"><h2>${esc(t("declined_title"))}</h2><p class="muted">${esc(t("declined_body"))}</p>
  <button class="btn" data-a="reapply">${esc(t("apply_again"))}</button>
  <p class="small muted" style="margin-top:24px"><button class="link" data-a="signOut">${esc(t("sign_out"))}</button></p></div>` });
views.paywall = () => frame({ title: schoolName(), tabs: false, body: `
  <div class="center"><div style="font-size:48px">🔒</div><h2>${esc(t("pay_title"))}</h2><p class="muted">${esc(t("pay_body", { price: S.who?.settings?.price_founding_cad || 9 }))}</p>
  <p class="small muted">${esc(t("not_advice"))}</p>
  <button class="btn ghost" data-a="recheck">${esc(t("check_again"))}</button>
  <p class="small muted" style="margin-top:24px"><button class="link" data-a="signOut">${esc(t("sign_out"))}</button></p></div>` });
A.recheck = async () => { await refreshWho(); route(); };
A.reapply = () => views.apply(true);

// ---------- topics + lessons (both sides) ----------
async function loadTopics() {
  const { data, error } = await sb.from("wdyc_topics").select("*").order("sort").order("created_at");
  if (error) throw error;
  S.topics = data;
  if (!isTeacher() && S.lang !== (S.who.teacher?.lang || "en") && data.length) {
    try { const r = await fn({ op: "topics" }); S.topicTr = Object.fromEntries(r.topics.map((x) => [x.topic_id, x])); } catch (e) { console.error(e); }
  }
  return data;
}
const topicTitle = (tp) => S.topicTr[tp.id]?.title || tp.title;
const topicSummary = (tp) => (S.topicTr[tp.id] ? S.topicTr[tp.id].summary : tp.summary);

views.learn = async () => {
  loading(t("learn"));
  await loadTopics();
  const { data: own } = await sb.from("wdyc_lessons").select("id,title,minutes").is("topic_id", null).eq("posted", true).order("sort");
  const ownTr = await titlesFor(own || []);
  const mine = me()?.groups || [];
  const fits = (tp) => !(tp.audience || []).length || (tp.audience || []).some((a) => mine.includes(a));
  const forYou = mine.length ? S.topics.filter((tp) => (tp.audience || []).some((a) => mine.includes(a))) : [];
  const rest = S.topics.filter((tp) => !forYou.includes(tp));
  const topicCard = (tp) => `
      <div class="card tap row" data-a="openTopic" data-id="${tp.id}">
        <div class="icon">${esc(tp.icon)}</div>
        <div class="grow"><div class="title">${esc(topicTitle(tp))}</div><div class="small muted clamp">${esc(topicSummary(tp))}</div></div><div>›</div>
      </div>`;
  frame({ title: schoolName(), body: `
    ${forYou.length ? `<h2>${esc(t("for_you"))}</h2>${forYou.map(topicCard).join("")}<h2>${esc(t("all_topics"))}</h2>${rest.map(topicCard).join("")}` : `<h2>${esc(t("topics"))}</h2>
    ${S.topics.length ? S.topics.map((tp) => `
      <div class="card tap row" data-a="openTopic" data-id="${tp.id}">
        <div class="icon">${esc(tp.icon)}</div>
        <div class="grow"><div class="title">${esc(topicTitle(tp))}</div><div class="small muted clamp">${esc(topicSummary(tp))}</div></div><div>›</div>
      </div>`).join("") : `<div class="empty">${esc(t("no_topics"))}</div>`}`}
    ${own?.length ? `<h2>${esc(t("lessons"))}</h2>${own.map((l) => lessonCard(l, ownTr[l.id])).join("")}` : ""}
    ${crestFooter()}` });
};
async function titlesFor(lessons) {
  // translated titles for a list (uses cache rows the student can read)
  if (isTeacher() || !lessons.length || S.lang === (S.who.teacher?.lang || "en")) return {};
  const { data } = await sb.from("wdyc_lesson_tr").select("lesson_id,title").eq("lang", S.lang).in("lesson_id", lessons.map((l) => l.id));
  return Object.fromEntries((data || []).map((r) => [r.lesson_id, r.title]));
}
const lessonCard = (l, trTitle) => `
  <div class="card tap row" data-a="openLesson" data-id="${l.id}">
    <div class="icon">📄</div>
    <div class="grow"><div class="title">${esc(trTitle || l.title)}</div>
      ${l.minutes ? `<div class="small muted">${esc(t("min", { n: l.minutes }))}</div>` : ""}</div><div>›</div>
  </div>`;
A.openTopic = (el) => go("topic", el.dataset.id);
A.openLesson = (el) => go(isTeacher() ? "editLesson" : "lesson", el.dataset.id);
views.topic = async (id) => {
  if (!S.topics.length) await loadTopics();
  const tp = S.topics.find((x) => x.id === id);
  loading(tp ? topicTitle(tp) : "");
  const { data: ls } = await sb.from("wdyc_lessons").select("id,title,minutes,sort").eq("topic_id", id).eq("posted", true).order("sort").order("created_at");
  const tr = await titlesFor(ls || []);
  frame({ title: topicTitle(tp), back: true, body: `
    <p class="muted">${esc(topicSummary(tp))}</p>
    ${ls?.length ? ls.map((l) => lessonCard(l, tr[l.id])).join("") : `<div class="empty">${esc(t("no_lessons"))}</div>`}` });
};

views.lesson = async (id, previewLang) => {
  loading(t("loading"));
  let lesson;
  const tLang = S.who.teacher?.lang || "en";
  const wantLang = previewLang || S.lang;
  if (wantLang === tLang) {
    const { data } = await sb.from("wdyc_lessons").select("*").eq("id", id).single();
    lesson = data;
  } else {
    lesson = (await fn({ op: "lesson", id, lang: wantLang })).lesson;
  }
  if (!lesson) return frame({ title: "", back: true, body: `<div class="empty">${esc(t("error"))}</div>` });
  frame({ title: lesson.title, back: true, body: `
    ${previewLang ? `<div class="card small">Preview in ${esc(langName(previewLang))}. This is what students see.</div>` : ""}
    <article class="lesson">
      <h1 style="margin-top:0;font-size:24px">${esc(lesson.title)}</h1>
      ${renderBlocks(lesson.blocks || [])}
    </article>
    ${!isTeacher() ? `<button class="btn block ghost" data-a="askAbout" data-id="${id}">✍️ ${esc(t("ask_about_lesson"))}</button>` : ""}` });
  wireQuizzes();
};
function ytId(u) { const m = String(u).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m && m[1]; }
function renderBlocks(blocks) {
  return blocks.map((b, bi) => {
    switch (b.type) {
      case "text": return `<div class="blk">${md(b.md)}</div>`;
      case "callout": return `<div class="blk callout">${md(b.md)}</div>`;
      case "task": return `<div class="blk task"><strong>🛠️ ${esc(b.title || t("try_it"))}</strong>${md(b.md)}</div>`;
      case "image": return `<figure class="blk" style="margin:14px 0"><img src="${esc(b.url)}" alt="${esc(b.caption || "")}" loading="lazy">${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}</figure>`;
      case "svg": return `<figure class="blk" style="margin:14px 0">${DOMPurify.sanitize(b.svg || "", { USE_PROFILES: { svg: true, svgFilters: true } })}${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}</figure>`;
      case "video": { const y = ytId(b.url); return `<figure class="blk" style="margin:14px 0">${y ? `<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${y}" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>` : `<a href="${esc(b.url)}" target="_blank" rel="noopener">▶ ${esc(b.url)}</a>`}${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}</figure>`; }
      case "demo": return `<figure class="blk" style="margin:14px 0"><iframe class="demo" sandbox="allow-scripts allow-forms" style="height:${Number(b.height) || 360}px" srcdoc="${esc(b.html || "")}"></iframe>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}</figure>`;
      case "quiz": return `<div class="blk quiz"><h3>✅ ${esc(b.title || t("quiz"))}</h3>${(b.items || []).map((it, qi) => `
          <div class="q">${esc(it.q)}</div>
          ${(it.options || []).map((o, oi) => `<button class="opt" data-q="${bi}-${qi}" data-ok="${oi === Number(it.answer) ? 1 : 0}">${esc(o)}</button>`).join("")}
          <div class="why" id="why-${bi}-${qi}" hidden>${esc(it.explain || "")}</div>`).join("")}</div>`;
      case "sources": return `<div class="blk sources"><h3>📎 ${esc(t("sources"))}</h3><ul>${(b.items || []).map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title || s.url)}</a></li>`).join("")}</ul></div>`;
      default: return "";
    }
  }).join("");
}
function wireQuizzes() {
  document.querySelectorAll(".quiz button.opt").forEach((b) => b.onclick = () => {
    const ok = b.dataset.ok === "1";
    b.classList.add(ok ? "right" : "wrong");
    toast(ok ? t("correct") : t("try_again"));
    if (ok) { const w = document.getElementById("why-" + b.dataset.q); if (w && w.textContent.trim()) w.hidden = false; }
  });
}
A.askAbout = (el) => { S.askLesson = el.dataset.id; tab("ask"); };

// ---------- student: ask + my questions ----------
views.ask = async () => {
  if (!S.topics.length) await loadTopics().catch(() => {});
  const kind = S.askKind || "question";
  frame({ title: t("ask"), body: `
    <h2 style="margin-top:4px">${esc(t("ask_title"))}</h2>
    <p class="muted small">${esc(t("ask_intro"))} ${esc(t("privacy"))}</p>
    ${kind !== "bug" ? `<div class="card note small">🛡️ ${esc(t("child_note"))}</div>` : ""}
    <div class="seg"><button data-a="askKind" data-id="question" class="${kind === "question" ? "on" : ""}">${esc(t("kind_question"))}</button>
      <button data-a="askKind" data-id="work" class="${kind === "work" ? "on" : ""}">${esc(t("kind_work"))}</button>
      <button data-a="askKind" data-id="bug" class="${kind === "bug" ? "on" : ""}">🐞 ${esc(t("kind_bug"))}</button></div>
    <label for="q">${esc(kind === "work" ? t("your_work") : kind === "bug" ? t("your_bug") : t("your_question"))}</label>
    <textarea id="q" maxlength="7000"></textarea>
    ${kind === "bug" ? `<p class="small muted">${esc(t("bug_note"))}</p>` : ""}
    ${S.topics.length && kind !== "bug" ? `<label for="tp">${esc(t("about_topic"))}</label><select id="tp"><option value="">${esc(t("none"))}</option>${S.topics.map((tp) => `<option value="${tp.id}">${esc(topicTitle(tp))}</option>`).join("")}</select>` : ""}
    <button class="btn block" data-a="sendQ">${esc(t("send"))}</button>` });
};
A.askKind = (el) => { S.askKind = el.dataset.id; views.ask(); };
A.reportBug = () => { S.askKind = "bug"; tab("ask"); };
// Bug reports carry device details at the end in backticks (so they aren't translated). Show them as a small note.
const splitCtx = (s) => { const v = String(s ?? ""); const m = v.match(/\s*`(Device:[^`]*)`\s*$/); return m ? [v.slice(0, m.index), m[1]] : [v, null]; };
const bodyHtml = (s) => { const [b, c] = splitCtx(s); return esc(b) + (c ? `<div class="small muted" style="margin-top:6px">🛠 ${esc(c)}</div>` : ""); };
function bugContext() {
  const ua = navigator.userAgent;
  const os = /iPhone|iPad/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac OS/.test(ua) ? "Mac" : "Other";
  const br = /CriOS|Chrome/.test(ua) ? "Chrome" : /FxiOS|Firefox/.test(ua) ? "Firefox" : /Edg/.test(ua) ? "Edge" : /Safari/.test(ua) ? "Safari" : "Other";
  const app = matchMedia("(display-mode: standalone)").matches || navigator.standalone ? "home screen app" : "browser";
  const prev = (S.stack || []).map((x) => x[0]).filter(Boolean).slice(-2).join(" > ");
  return `Device: ${os}, ${br}, ${app} | Screen: ${innerWidth}x${innerHeight} | Language: ${S.lang} | Last screens: ${prev || S.view || "?"} | Time: ${new Date().toISOString().slice(0, 16)}Z`;
}
A.sendQ = async (el) => {
  let body = $("#q").value.trim(); if (!body) return $("#q").focus();
  if ((S.askKind || "question") === "bug") body += "\n\n`" + bugContext() + "`";
  el.disabled = true;
  const row = { kind: S.askKind || "question", orig_lang: S.lang, body_orig: body, topic_id: $("#tp")?.value || null, lesson_id: S.askLesson || null };
  const { data, error } = await sb.from("wdyc_posts").insert(row).select("id").single();
  el.disabled = false;
  if (error) return fail(error);
  S.askLesson = null; toast(t("sent")); S.tab = "mine"; S.stack = []; S.view = "mine"; go("post", data.id);
};
views.mine = async () => {
  loading(t("my_questions"));
  const { data, error } = await sb.from("wdyc_posts").select("*").order("created_at", { ascending: false }).limit(200);
  if (error) throw error;
  frame({ title: t("my_questions"), body: data.length ? data.map((p) => `
    <div class="card tap" data-a="openPost" data-id="${p.id}">
      <div class="row"><span class="pill ${p.status === "open" ? "open" : "ok"}">${esc(p.status === "open" ? t("waiting") : t("answered"))}</span>
      <span class="grow"></span><span class="small muted">${when(p.created_at)}</span></div>
      <p class="clamp">${esc(splitCtx(p.body_s || p.body_orig)[0])}</p>
    </div>`).join("") : `<div class="empty">${esc(t("no_questions"))}</div>` });
};
A.openPost = (el) => go("post", el.dataset.id);

// ---------- a question thread (both sides) ----------
views.post = async (id, tries = 0) => {
  if (!tries) loading("");
  const [{ data: p, error }, { data: rs }] = await Promise.all([
    sb.from("wdyc_posts").select("*").eq("id", id).single(),
    sb.from("wdyc_replies").select("*").eq("post_id", id).order("created_at"),
  ]);
  if (error) throw error;
  const teacher = isTeacher();
  const field = teacher ? "body_t" : "body_s";
  const myLang = teacher ? (S.who.teacher?.lang || "en") : S.lang;
  if (teacher && !S.members.length) await loadMembers();
  const studentName = teacher ? (S.members.find((m) => m.email === p.student_email)?.display_name || p.student_email) : "";
  const bubble = (x) => {
    const mine = x.author_email === S.who.email;
    const text = x[field];
    const who = mine ? t("you") : (teacher ? studentName : (S.who.teacher?.name || ""));
    const showOrig = x.orig_lang !== myLang && text;
    return `<div class="msg ${mine ? "me" : "them"}" id="m-${x.id}">
      ${text ? bodyHtml(text) : `<span class="muted">${esc(t("translating"))}</span>`}
      ${showOrig ? `<div class="orig">${bodyHtml(x.body_orig)} <span class="pill">${esc(langName(x.orig_lang))}</span></div>` : ""}
      <div class="meta">${esc(who)} · ${when(x.created_at)}${showOrig ? ` · <button class="link small" data-a="toggleOrig" data-id="m-${x.id}">${esc(t("show_original"))}</button>` : ""}</div></div>`;
  };
  let lessonLink = "";
  if (p.lesson_id) {
    const { data: l } = await sb.from("wdyc_lessons").select("id,title").eq("id", p.lesson_id).maybeSingle();
    if (l) lessonLink = `<p class="small">📄 <button class="link" data-a="openLesson" data-id="${l.id}">${esc(l.title)}</button></p>`;
  }
  frame({ title: teacher ? studentName : (p.kind === "work" ? t("kind_work") : p.kind === "bug" ? t("kind_bug") : t("kind_question")), back: true, body: `
    ${teacher ? `<div class="row small muted"><span class="pill ${p.status === "open" ? "open" : "ok"}">${p.status === "open" ? "Waiting for you" : "Answered"}</span>
      ${p.kind === "work" ? `<span class="pill gold">Work</span>` : p.kind === "bug" ? `<span class="pill open">🐞 Bug</span>` : ""}<span class="pill">${esc(langName(p.orig_lang))}</span><span class="grow"></span>
      ${p.status === "open" ? `<button class="btn sm ghost" data-a="markDone" data-id="${p.id}">Mark answered</button>` : ""}</div>` : ""}
    ${lessonLink}
    ${bubble(p)}${(rs || []).map(bubble).join("")}
    <label for="r">${esc(t("write_reply"))}</label>
    <textarea id="r" maxlength="8000"></textarea>
    ${teacher && p.orig_lang !== myLang ? `<p class="small muted">Write in ${esc(langName(myLang))}. ${esc(studentName)} gets it in ${esc(langName(S.members.find((m) => m.email === p.student_email)?.lang || p.orig_lang))}.</p>` : ""}
    <button class="btn block" data-a="sendReply" data-id="${p.id}">${esc(t("reply"))}</button>` });
  const pending = !p[field] || (rs || []).some((r) => !r[field]);
  if (pending && tries < 12) setTimeout(() => { if (S.view === "post" && S.arg === id) views.post(id, tries + 1).catch(() => {}); }, 2500);
};
A.toggleOrig = (el) => document.getElementById(el.dataset.id)?.classList.toggle("showorig");
A.sendReply = async (el) => {
  const body = $("#r").value.trim(); if (!body) return $("#r").focus();
  el.disabled = true;
  const lang = isTeacher() ? (S.who.teacher?.lang || "en") : S.lang;
  const { error } = await sb.from("wdyc_replies").insert({ post_id: el.dataset.id, orig_lang: lang, body_orig: body });
  el.disabled = false;
  if (error) return fail(error);
  toast(t("sent")); loadCounts(); views.post(el.dataset.id);
};
A.markDone = async (el) => {
  const { error } = await sb.from("wdyc_posts").update({ status: "answered" }).eq("id", el.dataset.id);
  if (error) return fail(error);
  loadCounts(); views.post(el.dataset.id);
};

// ---------- teacher: inbox ----------
async function loadMembers() {
  const { data, error } = await sb.from("wdyc_members").select("*").order("applied_at", { ascending: false });
  if (error) throw error;
  S.members = data;
}
views.inbox = async () => {
  loading("Questions");
  const filter = S.inboxFilter || "open";
  await loadMembers();
  let q = sb.from("wdyc_posts").select("*").order("created_at", { ascending: false }).limit(300);
  if (filter === "bug") q = q.eq("kind", "bug"); else if (filter !== "all") q = q.eq("status", filter);
  const { data, error } = await q;
  if (error) throw error;
  const nm = (e) => S.members.find((m) => m.email === e);
  frame({ title: "Questions", body: `
    <div class="seg">${[["open", "Waiting"], ["answered", "Answered"], ["bug", "🐞 Bugs"], ["all", "All"]].map(([k, l]) => `<button data-a="inboxFilter" data-id="${k}" class="${filter === k ? "on" : ""}">${l}</button>`).join("")}</div>
    ${data.length ? data.map((p) => { const s = nm(p.student_email); return `
      <div class="card tap" data-a="openPost" data-id="${p.id}">
        <div class="row"><strong class="grow">${esc(s?.display_name || p.student_email)}</strong>
          ${p.kind === "work" ? `<span class="pill gold">Work</span>` : p.kind === "bug" ? `<span class="pill open">🐞 Bug</span>` : ""}
          ${s && s.lang !== (S.who.teacher?.lang || "en") ? `<span class="pill">${esc(langName(s.lang))}</span>` : ""}
          <span class="small muted">${when(p.created_at)}</span></div>
        <p class="clamp">${esc(splitCtx(p.body_t || "Translating…")[0])}</p>
      </div>`; }).join("") : `<div class="empty">${filter === "open" ? "All caught up. No questions waiting." : "Nothing here yet."}</div>`}` });
  loadCounts();
};
A.inboxFilter = (el) => { S.inboxFilter = el.dataset.id; views.inbox(); };

// ---------- teacher: topics + lesson editor ----------
views.topics = async () => {
  loading("Topics");
  await loadTopics();
  const { data: ls } = await sb.from("wdyc_lessons").select("id,topic_id,posted");
  const n = (id) => (ls || []).filter((l) => l.topic_id === id);
  const loose = (ls || []).filter((l) => !l.topic_id).length;
  frame({ title: "Topics", body: `
    <button class="btn block" data-a="newTopic">＋ New topic</button>
    ${S.topics.map((tp) => `
      <div class="card tap row" data-a="editTopic" data-id="${tp.id}">
        <div class="icon">${esc(tp.icon)}</div>
        <div class="grow"><div class="title">${esc(tp.title)}</div>
          <div class="small muted">${n(tp.id).length} lessons · ${n(tp.id).filter((l) => l.posted).length} published${(tp.audience || []).length ? " · for " + tp.audience.map((g) => EN["g_" + g]).join(", ") : ""}</div></div>
        <span class="pill ${tp.posted ? "ok" : ""}">${tp.posted ? "Live" : "Draft"}</span>
      </div>`).join("") || `<div class="empty">No topics yet. Make your first one, like "Emotional regulation".</div>`}
    <div class="card tap row" data-a="editTopic" data-id="none"><div class="icon">🗂️</div><div class="grow"><div class="title">Lessons outside a topic</div><div class="small muted">${loose} lessons (personal lessons for one student go here)</div></div></div>
    <div class="card small muted">💡 Fast lessons: ask Claude in the GauFree project, "Make a Who Do You Control lesson on ___". It appears here as a draft for you to check and publish.</div>` });
};
A.newTopic = async () => {
  const title = prompt("Topic name (for example: Emotional regulation)"); if (!title?.trim()) return;
  const { data, error } = await sb.from("wdyc_topics").insert({ title: title.trim(), sort: S.topics.length }).select("id").single();
  if (error) return fail(error);
  go("editTopic", data.id);
};
A.editTopic = (el) => go("editTopic", el.dataset.id);
views.editTopic = async (id) => {
  loading("");
  const none = id === "none";
  const tp = none ? null : (await sb.from("wdyc_topics").select("*").eq("id", id).single()).data;
  let q = sb.from("wdyc_lessons").select("id,title,posted,minutes,student_email,source").order("sort").order("created_at");
  q = none ? q.is("topic_id", null) : q.eq("topic_id", id);
  const { data: ls } = await q;
  frame({ title: none ? "Other lessons" : tp.title, back: true, body: `
    ${none ? "" : `
    <div class="card">
      <label for="tt">Topic name</label><input id="tt" type="text" value="${esc(tp.title)}">
      <label for="ti">Icon (one emoji)</label><input id="ti" type="text" maxlength="4" value="${esc(tp.icon)}">
      <label for="ts">Short description</label><textarea id="ts" style="min-height:70px">${esc(tp.summary)}</textarea>
      <label>Who it's mainly for (shown first to them; everyone can still open it)</label>
      ${GROUPS.map((g) => `<label class="check"><input type="checkbox" name="aud" value="${g}" ${(tp.audience || []).includes(g) ? "checked" : ""}> ${esc(EN["g_" + g])}</label>`).join("")}
      <div class="btns"><button class="btn sm" data-a="saveTopic" data-id="${tp.id}">Save</button>
        <button class="btn sm ${tp.posted ? "ghost" : "ok"}" data-a="postTopic" data-id="${tp.id}" data-v="${tp.posted ? 0 : 1}">${tp.posted ? "Hide from students" : "Make live"}</button></div>
    </div>`}
    <h2>Lessons</h2>
    <button class="btn block ghost" data-a="newLesson" data-id="${id}">＋ New lesson</button>
    ${(ls || []).map((l) => `
      <div class="card tap row" data-a="openLesson" data-id="${l.id}">
        <div class="icon">${l.source === "claude" ? "✨" : "📄"}</div>
        <div class="grow"><div class="title">${esc(l.title)}</div><div class="small muted">${l.student_email ? "Only " + esc(l.student_email) : "All members"}${l.minutes ? " · " + l.minutes + " min" : ""}</div></div>
        <span class="pill ${l.posted ? "ok" : ""}">${l.posted ? "Live" : "Draft"}</span>
      </div>`).join("") || `<div class="empty">No lessons yet.</div>`}` });
};
A.saveTopic = async (el) => {
  const { error } = await sb.from("wdyc_topics").update({ title: $("#tt").value.trim(), icon: $("#ti").value.trim() || "💡", summary: $("#ts").value.trim(), audience: [...document.querySelectorAll("input[name=aud]:checked")].map((x) => x.value) }).eq("id", el.dataset.id);
  if (error) return fail(error); toast("Saved");
};
A.postTopic = async (el) => {
  const { error } = await sb.from("wdyc_topics").update({ posted: el.dataset.v === "1" }).eq("id", el.dataset.id);
  if (error) return fail(error); views.editTopic(el.dataset.id);
};
A.newLesson = async (el) => {
  const title = prompt("Lesson title"); if (!title?.trim()) return;
  const topic = el.dataset.id === "none" ? null : el.dataset.id;
  const { data, error } = await sb.from("wdyc_lessons").insert({ title: title.trim(), topic_id: topic, blocks: [{ type: "text", md: "" }] }).select("id").single();
  if (error) return fail(error);
  go("editLesson", data.id);
};

const BLOCK_TYPES = { text: "📝 Text", callout: "💡 Tip box", image: "🖼️ Picture", svg: "📐 Diagram (SVG)", video: "▶️ Video", demo: "🧪 Mini app", quiz: "✅ Quiz", task: "🛠️ Try it", sources: "📎 Sources" };
let draft = null;
views.editLesson = async (id) => {
  loading("");
  if (!S.members.length) await loadMembers();
  if (!S.topics.length) await loadTopics();
  const { data: l, error } = await sb.from("wdyc_lessons").select("*").eq("id", id).single();
  if (error) throw error;
  draft = JSON.parse(JSON.stringify(l));
  renderEditor();
};
function quizToText(items) { return (items || []).map((it) => [`Q: ${it.q}`, ...(it.options || []).map((o, i) => (i === Number(it.answer) ? "* " : "- ") + o), it.explain ? `> ${it.explain}` : ""].filter(Boolean).join("\n")).join("\n\n"); }
function textToQuiz(s) {
  return s.split(/\n\s*\n/).map((chunk) => {
    const it = { q: "", options: [], answer: 0, explain: "" };
    chunk.split("\n").forEach((line) => {
      const x = line.trim();
      if (/^q:/i.test(x)) it.q = x.slice(2).trim();
      else if (x.startsWith("*")) { it.answer = it.options.length; it.options.push(x.slice(1).trim()); }
      else if (x.startsWith("-")) it.options.push(x.slice(1).trim());
      else if (x.startsWith(">")) it.explain = x.slice(1).trim();
      else if (x && !it.q) it.q = x;
    });
    return it;
  }).filter((it) => it.q && it.options.length);
}
const srcToText = (items) => (items || []).map((s) => `${s.title} | ${s.url}`).join("\n");
const textToSrc = (s) => s.split("\n").map((l) => l.split("|").map((x) => x.trim())).filter((p) => p[0]).map((p) => (p[1] ? { title: p[0], url: p[1] } : { title: p[0], url: p[0] }));
function renderEditor() {
  const l = draft;
  const students = S.members.filter((m) => m.role === "student" && m.status === "approved");
  const field = (b, i) => {
    switch (b.type) {
      case "text": case "callout": return `<textarea data-b="${i}" data-k="md" placeholder="Write here. **bold**, lists with -, links [text](https://...)">${esc(b.md || "")}</textarea>`;
      case "task": return `<input type="text" data-b="${i}" data-k="title" placeholder="Title (optional)" value="${esc(b.title || "")}"><textarea data-b="${i}" data-k="md" placeholder="What should the student do?">${esc(b.md || "")}</textarea>`;
      case "image": return `<input type="url" data-b="${i}" data-k="url" placeholder="Picture link (https://...)" value="${esc(b.url || "")}"><input type="text" data-b="${i}" data-k="caption" placeholder="Caption" value="${esc(b.caption || "")}">`;
      case "svg": return `<textarea class="code" data-b="${i}" data-k="svg" placeholder="<svg ...>">${esc(b.svg || "")}</textarea><input type="text" data-b="${i}" data-k="caption" placeholder="Caption" value="${esc(b.caption || "")}">`;
      case "video": return `<input type="url" data-b="${i}" data-k="url" placeholder="YouTube link" value="${esc(b.url || "")}"><input type="text" data-b="${i}" data-k="caption" placeholder="Caption" value="${esc(b.caption || "")}">`;
      case "demo": return `<textarea class="code" data-b="${i}" data-k="html" placeholder="A small HTML page (it runs in a safe box)">${esc(b.html || "")}</textarea><label class="small muted">Caption</label><input type="text" data-b="${i}" data-k="caption" placeholder="Caption" value="${esc(b.caption || "")}"><label class="small muted">Box height on screen, in pixels (bigger = taller try-it box)</label><input type="text" inputmode="numeric" data-b="${i}" data-k="height" placeholder="360" value="${esc(b.height || "")}">`;
      case "quiz": return `<textarea data-b="${i}" data-k="quiztext" placeholder="Q: What does a router do?&#10;- Stores files&#10;* Sends data between devices&#10;- Prints pages&#10;> It directs traffic on your network.">${esc(quizToText(b.items))}</textarea>`;
      case "sources": return `<textarea data-b="${i}" data-k="srctext" placeholder="Title | https://link">${esc(srcToText(b.items))}</textarea>`;
    }
    return "";
  };
  frame({ title: l.title, back: true, body: `
    <div class="row"><span class="pill ${l.posted ? "ok" : ""}">${l.posted ? "Live" : "Draft"}</span>${l.source === "claude" ? `<span class="pill gold">Built by Claude, check before publishing</span>` : ""}</div>
    <label for="lt">Title</label><input id="lt" type="text" value="${esc(l.title)}">
    <div class="row"><div class="grow"><label for="ltp">Topic</label><select id="ltp"><option value="">No topic</option>${S.topics.map((tp) => `<option value="${tp.id}" ${tp.id === l.topic_id ? "selected" : ""}>${esc(tp.title)}</option>`).join("")}</select></div>
      <div style="width:90px"><label for="lm">Minutes</label><input id="lm" type="text" inputmode="numeric" value="${esc(l.minutes || "")}"></div></div>
    <label for="lfor">Who sees it</label><select id="lfor"><option value="">All members</option>${students.map((s) => `<option value="${esc(s.email)}" ${s.email === l.student_email ? "selected" : ""}>Only ${esc(s.display_name)}</option>`).join("")}</select>
    <h3>Content</h3>
    ${(l.blocks || []).map((b, i) => `<div class="blockedit"><div class="hd"><span class="grow">${BLOCK_TYPES[b.type] || b.type}</span>
      <button data-a="blkMove" data-id="${i}" data-v="-1">↑</button><button data-a="blkMove" data-id="${i}" data-v="1">↓</button><button data-a="blkDel" data-id="${i}">✕</button></div>${field(b, i)}</div>`).join("")}
    <div class="small muted">Add:</div>
    <div class="addrow">${Object.entries(BLOCK_TYPES).map(([k, v]) => `<button data-a="blkAdd" data-id="${k}">${v}</button>`).join("")}</div>
    <div class="btns">
      <button class="btn" data-a="saveLesson">Save</button>
      <button class="btn ${l.posted ? "ghost" : "ok"}" data-a="publishLesson" data-v="${l.posted ? 0 : 1}">${l.posted ? "Unpublish" : "Publish"}</button>
      <button class="btn ghost" data-a="previewLesson">Preview</button>
    </div>
    <div class="hr"></div>
    <button class="btn sm bad" data-a="deleteLesson">Delete lesson</button>` });
}
function readEditor() {
  draft.title = $("#lt").value.trim() || draft.title;
  draft.topic_id = $("#ltp").value || null;
  draft.minutes = parseInt($("#lm").value, 10) || null;
  draft.student_email = $("#lfor").value || null;
  document.querySelectorAll("[data-b]").forEach((el) => {
    const b = draft.blocks[+el.dataset.b], k = el.dataset.k;
    if (k === "quiztext") b.items = textToQuiz(el.value);
    else if (k === "srctext") b.items = textToSrc(el.value);
    else b[k] = el.value;
  });
}
A.blkAdd = (el) => { readEditor(); draft.blocks.push({ type: el.dataset.id }); renderEditor(); };
A.blkDel = (el) => { readEditor(); draft.blocks.splice(+el.dataset.id, 1); renderEditor(); };
A.blkMove = (el) => { readEditor(); const i = +el.dataset.id, j = i + +el.dataset.v; if (j < 0 || j >= draft.blocks.length) return; [draft.blocks[i], draft.blocks[j]] = [draft.blocks[j], draft.blocks[i]]; renderEditor(); };
async function saveDraft(extra = {}) {
  readEditor();
  const row = { title: draft.title, topic_id: draft.topic_id, minutes: draft.minutes, student_email: draft.student_email, blocks: draft.blocks, ...extra };
  const { data, error } = await sb.from("wdyc_lessons").update(row).eq("id", draft.id).select("*").single();
  if (error) throw error;
  draft = data;
}
A.saveLesson = async () => { try { await saveDraft(); toast("Saved"); renderEditor(); } catch (e) { fail(e); } };
A.publishLesson = async (el) => {
  try {
    const on = el.dataset.v === "1";
    await saveDraft({ posted: on });
    let topicToo = false;
    if (on && draft.topic_id) {
      const { data } = await sb.from("wdyc_topics").update({ posted: true }).eq("id", draft.topic_id).eq("posted", false).select("id");
      topicToo = !!(data && data.length);
    }
    toast(on ? (topicToo ? "Published, and its topic is now live too." : "Published. Students are alerted.") : "Unpublished");
    renderEditor();
  } catch (e) { fail(e); }
};
A.previewLesson = async () => {
  try {
    await saveDraft();
    const langs = [...new Set(S.members.filter((m) => m.role === "student" && m.status === "approved").map((m) => m.lang))];
    const pick = langs.length > 1 ? prompt("Preview in which language? " + langs.join(", "), langs[0]) : langs[0];
    S.stack.push(["editLesson", draft.id]); S.view = "lesson"; S.arg = draft.id;
    await views.lesson(draft.id, (pick || S.who.teacher?.lang || "en").trim().toLowerCase());
  } catch (e) { fail(e); }
};
A.deleteLesson = async () => {
  if (!confirm("Delete this lesson for good?")) return;
  const { error } = await sb.from("wdyc_lessons").delete().eq("id", draft.id);
  if (error) return fail(error); back();
};

// ---------- teacher: students + applications ----------
views.people = async () => {
  loading("Members");
  await loadMembers();
  const pend = S.members.filter((m) => m.status === "pending");
  const studs = S.members.filter((m) => m.role === "student" && m.status === "approved");
  const others = S.members.filter((m) => m.role === "student" && (m.status === "declined" || m.status === "removed"));
  const planPill = (m) => `<span class="pill ${m.plan === "free" ? "ok" : "gold"}">${m.plan === "free" ? "Free tester" : m.plan === "founding" ? "Founding $" + (S.who.settings?.price_founding_cad || 9) : "Standard"}</span>`;
  const limit = Number(S.who.settings?.free_limit || 3);
  const freeUsed = studs.filter((m) => m.plan === "free").length;
  const freeLeft = Math.max(0, limit - freeUsed);
  const { count: tp } = await sb.from("wdyc_testimonials").select("id", { count: "exact", head: true }).eq("status", "pending");
  frame({ title: "Members", body: `
    <div class="card small">Free testers: <strong>${freeUsed} of ${limit}</strong> used. Everyone else needs the paid membership${S.who.settings?.payments_on === "true" ? " (online payment isn't switched on yet, so paid members wait on a Membership screen)" : ""}.</div>
    <button class="btn ghost block" data-a="openReviews">⭐ Testimonials ${tp ? `<span class="pill open">${tp} new</span>` : ""}</button>
    <h2>Applications ${pend.length ? `<span class="pill open">${pend.length}</span>` : ""}</h2>
    ${pend.map((m) => `<div class="card">
        <div class="row"><strong class="grow">${esc(m.display_name)}</strong><span class="pill">${esc(langName(m.lang))}</span></div>
        <div class="small muted">${esc(m.email)} · applied ${when(m.applied_at)}</div>
        ${(m.groups || []).length ? `<div style="margin-top:6px">${groupPills(m.groups)}</div>` : ""}
        ${m.reason ? `<p>${esc(m.reason)}</p>` : ""}
        <div class="btns"><button class="btn sm ok" data-a="decide" data-id="${esc(m.email)}" data-v="founding">Approve</button>
          ${freeLeft ? `<button class="btn sm ghost" data-a="decide" data-id="${esc(m.email)}" data-v="free">Approve as free tester (${freeLeft} left)</button>` : ""}
          <button class="btn sm bad" data-a="decide" data-id="${esc(m.email)}" data-v="declined">Decline</button></div>
      </div>`).join("") || `<div class="empty">No applications waiting.</div>`}
    <h2>Members (${studs.length})</h2>
    ${studs.map((m) => `<div class="card">
        <div class="row"><strong class="grow">${esc(m.display_name)}</strong><span class="pill">${esc(langName(m.lang))}</span>${planPill(m)}</div>
        <div class="small muted">${esc(m.email)}</div>
        ${(m.groups || []).length ? `<div style="margin-top:6px">${groupPills(m.groups)}</div>` : ""}
        <div class="btns">${m.plan === "free" ? `<button class="btn sm ghost" data-a="setPlan" data-id="${esc(m.email)}" data-v="founding">Make paid</button>` : freeLeft ? `<button class="btn sm ghost" data-a="setPlan" data-id="${esc(m.email)}" data-v="free">Make free tester</button>` : ""}
          <button class="btn sm ghost" data-a="removeStudent" data-id="${esc(m.email)}">Remove</button></div>
      </div>`).join("") || `<div class="empty">No members yet.</div>`}
    ${others.length ? `<h2>Past applications</h2>${others.map((m) => `<div class="card row"><div class="grow">${esc(m.display_name)} <span class="small muted">${esc(m.email)}</span></div><span class="pill">${esc(m.status)}</span><button class="btn sm ghost" data-a="decide" data-id="${esc(m.email)}" data-v="founding">Approve</button></div>`).join("")}` : ""}
    <div class="card small muted">Share this link so people can apply: <strong>${esc(location.origin)}</strong></div>` });
  loadCounts();
};
A.decide = async (el) => {
  const v = el.dataset.v;
  const upd = v === "declined" ? { status: "declined", decided_at: new Date().toISOString() } : { status: "approved", plan: v, decided_at: new Date().toISOString() };
  const { error } = await sb.from("wdyc_members").update(upd).eq("email", el.dataset.id);
  if (error) return /free tester limit/.test(error.message) ? toast("All free tester spots are used.") : fail(error); toast(v === "declined" ? "Declined" : "Approved"); views.people();
};
A.setPlan = async (el) => { const { error } = await sb.from("wdyc_members").update({ plan: el.dataset.v }).eq("email", el.dataset.id); if (error) return /free tester limit/.test(error.message) ? toast("All free tester spots are used.") : fail(error); views.people(); };
A.removeStudent = async (el) => {
  if (!confirm("Remove this member? They lose access right away.")) return;
  const { error } = await sb.from("wdyc_members").update({ status: "removed" }).eq("email", el.dataset.id); if (error) return fail(error); views.people();
};

// ---------- testimonials ----------
A.openT = () => go("testimonial");
A.openReviews = () => go("reviews");
const tStatus = (s) => s === "approved" ? `<span class="pill ok">${esc(t("t_approved"))}</span>` : s === "hidden" ? `<span class="pill">${esc(t("t_hidden"))}</span>` : `<span class="pill gold">${esc(t("t_pending"))}</span>`;
views.testimonial = async () => {
  const { data: mine } = await sb.from("wdyc_testimonials").select("id,body_orig,status,created_at").order("created_at", { ascending: false });
  frame({ title: t("t_title"), back: true, body: `
    <div class="card">
      <p class="muted" style="margin-top:0">${esc(t("t_intro"))}</p>
      <label for="tb">${esc(t("your_t"))}</label><textarea id="tb" rows="6" maxlength="1500" placeholder="${esc(t("t_placeholder"))}"></textarea>
      <label for="tn">${esc(t("your_name"))}</label><input id="tn" type="text" value="${esc(me().display_name)}">
      <label class="row" style="gap:8px;color:var(--cream)"><input id="ts" type="checkbox" checked style="width:20px;height:20px"> ${esc(t("show_name"))}</label>
      <button class="btn block" data-a="sendT">${esc(t("send"))}</button>
    </div>
    ${(mine || []).length ? `<h2>${esc(t("your_ts"))}</h2>${mine.map((x) => `<div class="card"><p style="margin-top:0">${esc(x.body_orig)}</p>${tStatus(x.status)} <span class="small muted">${when(x.created_at)}</span></div>`).join("")}` : ""}` });
};
A.sendT = async (el) => {
  const body = $("#tb").value.trim(); if (body.length < 10) return toast(t("t_too_short"));
  el.disabled = true;
  const { error } = await sb.from("wdyc_testimonials").insert({ body_orig: body, display_name: $("#tn").value.trim() || me().display_name, show_name: $("#ts").checked, orig_lang: me().lang });
  el.disabled = false;
  if (error) return fail(error);
  toast(t("t_thanks")); views.testimonial();
};
views.reviews = async () => {
  loading("Testimonials");
  const { data, error } = await sb.from("wdyc_testimonials").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  const card = (x) => `<div class="card">
      <div class="row"><strong class="grow">${esc(x.display_name)}</strong>${tStatus(x.status)}</div>
      <div class="small muted">${esc(x.student_email)} · ${esc(langName(x.orig_lang))} · ${when(x.created_at)} · ${x.show_name ? "name OK to show" : "no name"}</div>
      <p>${esc(x.orig_lang !== "en" && x.body_en ? x.body_en : x.body_orig)}</p>
      ${x.orig_lang !== "en" ? `<details class="small muted"><summary>Original</summary>${esc(x.body_orig)}</details>` : ""}
      <div class="btns">${x.status !== "approved" ? `<button class="btn sm ok" data-a="decideT" data-id="${x.id}" data-v="approved">Show on website</button>` : ""}
        ${x.status !== "hidden" ? `<button class="btn sm ghost" data-a="decideT" data-id="${x.id}" data-v="hidden">Hide</button>` : ""}</div>
    </div>`;
  frame({ title: "Testimonials", back: true, body: `
    <p class="small muted">Approved ones show on the sign-in page and the website widget, translated for each reader. First name only, and only if the member allowed it.</p>
    ${(data || []).map(card).join("") || `<div class="empty">No testimonials yet. Members share them from their Me tab, or with the link ${esc(location.origin)}/#testimonial</div>`}` });
};
A.decideT = async (el) => {
  const { error } = await sb.from("wdyc_testimonials").update({ status: el.dataset.v, decided_at: new Date().toISOString() }).eq("id", el.dataset.id);
  if (error) return fail(error); toast(el.dataset.v === "approved" ? "Showing" : "Hidden"); views.reviews();
};

// ---------- me / settings ----------
views.me = async () => {
  const m = me();
  const pushOn = await pushState();
  frame({ title: isTeacher() ? "Settings" : t("me"), body: `
    <div class="card">
      <label for="mn">${esc(t("your_name"))}</label><input id="mn" type="text" value="${esc(m.display_name)}">
      <label for="ml">${esc(t("language"))}</label>${langSelect("ml", m.lang)}
      ${!isTeacher() ? `<p class="small muted">${esc(t("app_lang_note"))}</p><label>${esc(t("groups_label"))}</label>${groupBoxes(m.groups || [])}` : `<p class="small muted">Members' questions are translated into this language for you.</p>`}
      <button class="btn block" data-a="saveMe">${esc(t("save"))}</button>
    </div>
    <div class="card">
      <h3 style="margin-top:0">🔔 ${esc(t("alerts"))}</h3>
      ${pushOn === "unsupported" ? `<p class="small muted">${esc(t("alerts_unsupported"))}</p>` :
        pushOn ? `<p>${esc(t("alerts_on"))} ✓</p><button class="btn sm ghost" data-a="testPush">${esc(t("alerts_test"))}</button>` :
        `<button class="btn block" data-a="enablePush">${esc(t("alerts_off"))}</button>`}
    </div>
    ${!isTeacher() ? `<button class="btn ghost block" data-a="openT" style="margin-bottom:8px">⭐ ${esc(t("share_t"))}</button>` : ""}
    ${!isTeacher() ? `<button class="btn ghost block" data-a="reportBug">🐞 ${esc(t("report_bug"))}</button>` : ""}
    ${!isTeacher() ? `<div class="card small"><span class="pill ${m.plan === "free" ? "ok" : "gold"}">${esc(m.plan === "free" ? t("free_tester") : m.plan === "founding" ? t("founding_plan") : t("standard_plan"))}</span></div>` : `
    <div class="card"><h3 style="margin-top:0">Academy</h3>
      <label for="sn">Name</label><input id="sn" type="text" value="${esc(schoolName())}">
      <button class="btn sm" data-a="saveSchool">Save</button>
      <p class="small muted">Founding price: $${esc(S.who.settings?.price_founding_cad || 9)} CAD a month. Paywall: ${S.who.settings?.payments_on === "true" ? "on (only you and free testers get in until online payment is set up)" : "off (everyone approved has access)"}.</p></div>`}
    <div class="card"><h3 style="margin-top:0">🔑 ${esc(t("password"))}</h3>
      <label for="np">${esc(t("new_password"))}</label><input id="np" type="password" autocomplete="new-password" minlength="8">
      <button class="btn sm" data-a="changePw">${esc(t("save"))}</button></div>
    <p class="small muted">${esc(t("signed_in_as", { email: S.who.email }))}</p>
    <button class="btn ghost block" data-a="signOut">${esc(t("sign_out"))}</button>
    <p class="small muted" style="margin-top:16px">${esc(t("install_tip"))}</p>
    <p class="small muted">${esc(t("not_advice"))}</p>
    ${crestFooter()}` });
};
A.saveMe = async () => {
  const { data, error } = await sb.rpc("wdyc_update_me", { p_name: $("#mn").value, p_lang: $("#ml").value, p_groups: isTeacher() ? null : readGroups() });
  if (error) return fail(error);
  S.who = data; S.lang = data.member.lang; localStorage.setItem("lang", S.lang); S.topicTr = {};
  await loadStrings(S.lang); toast(t("saved")); views.me();
};
A.changePw = async (el) => {
  const password = $("#np").value; if (password.length < 8) return toast(t("pw_rule"));
  el.disabled = true; const { error } = await sb.auth.updateUser({ password }); el.disabled = false;
  if (error) return fail(error); $("#np").value = ""; toast(t("saved"));
};
A.saveSchool = async () => {
  const { error } = await sb.from("wdyc_settings").update({ value: $("#sn").value.trim() }).eq("key", "school_name");
  if (error) return fail(error); await refreshWho(); toast("Saved"); views.me();
};

// ---------- phone alerts (web push) ----------
let swReg = null;
async function pushState() {
  if (!("serviceWorker" in navigator) || !("PushManager" in window) || !swReg) return "unsupported";
  const sub = await swReg.pushManager.getSubscription();
  return !!sub && Notification.permission === "granted";
}
const b64 = (s) => { const p = "=".repeat((4 - (s.length % 4)) % 4); const r = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from([...r].map((c) => c.charCodeAt(0))); };
A.enablePush = async () => {
  try {
    const perm = await Notification.requestPermission();
    if (perm !== "granted") return toast(t("error"));
    const sub = await swReg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(CFG.vapidPublic) });
    const j = sub.toJSON();
    const { error } = await sb.from("wdyc_push").upsert({ endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, email: S.who.email });
    if (error) throw error;
    toast(t("alerts_on")); views.me();
  } catch (e) { fail(e); }
};
A.testPush = async () => { try { await fn({ op: "test" }); } catch (e) { fail(e); } };
async function unsubscribePush() {
  const sub = await swReg?.pushManager.getSubscription();
  if (sub) { await sb.from("wdyc_push").delete().eq("endpoint", sub.endpoint); await sub.unsubscribe(); }
}

// ---------- events ----------
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-a]");
  if (!el) return;
  const a = el.dataset.a;
  if (a === "tab") return tab(el.dataset.id);
  if (a === "back") return back();
  if (A[a]) { e.preventDefault(); Promise.resolve(A[a](el)).catch(fail); }
});
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && S.who?.role) loadCounts().catch(() => {}); });
sb.auth.onAuthStateChange((ev) => { if (ev === "SIGNED_OUT") { S.who = null; views.signin(); } if (ev === "PASSWORD_RECOVERY") { S.authMode = "newpw"; setTimeout(() => views.signin(), 0); } });

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").then((r) => { swReg = r; }).catch(() => {});
  navigator.serviceWorker.addEventListener("message", (e) => { if (e.data?.url) { location.href = e.data.url; location.reload(); } });
}
start().catch((e) => { console.error(e); views.signin(); });
