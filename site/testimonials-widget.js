// Off-Script testimonials widget. Paste on any website:
//   <div id="offscript-testimonials"></div>
//   <script src="https://offscript-academy.netlify.app/testimonials-widget.js" defer></script>
// Options on the div: data-lang="es" (default: the visitor's browser language),
// data-title="What students say", data-max="6", data-theme="light" or "dark".
(() => {
  const FN = "https://rnoqlidaadhnzlympope.supabase.co/functions/v1/school-hook";
  const KEY = "sb_publishable_yVFcVJtatWI2X4iABk-oLA_j1wjNpnl";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  async function render(host) {
    const lang = (host.dataset.lang || navigator.language || "en").slice(0, 2).toLowerCase();
    const max = +host.dataset.max || 6;
    const dark = host.dataset.theme === "dark";
    let j;
    try {
      const r = await fetch(FN, { method: "POST", headers: { "Content-Type": "application/json", apikey: KEY }, body: JSON.stringify({ op: "testimonials", lang }) });
      j = await r.json();
    } catch (_) { return; }
    const list = (j.testimonials || []).slice(0, max);
    if (!list.length) return;
    const root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
    const fg = dark ? "#f5e8d0" : "#1d2333", sub = dark ? "rgba(245,232,208,.65)" : "#5b6275", bg = dark ? "#161f38" : "#fff", line = dark ? "rgba(245,232,208,.12)" : "#e6dfd2";
    root.innerHTML = `<style>
      :host{display:block}
      .w{font:16px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:${fg}}
      h3{margin:0 0 12px;font-size:20px}
      .g{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}
      figure{margin:0;background:${bg};border:1px solid ${line};border-radius:14px;padding:16px}
      blockquote{margin:0 0 8px}
      figcaption,details,.more{font-size:13px;color:${sub}}
      a{color:#c85a22;font-weight:600}
      .more{margin-top:12px}
    </style><div class="w"><h3>${esc(host.dataset.title || "What students say")}</h3><div class="g">${list.map((x) => `<figure>
      <blockquote>“${esc(x.text)}”</blockquote>
      ${x.original ? `<details><summary>Original</summary>${esc(x.original)}</details>` : ""}
      <figcaption>${x.name ? esc(x.name) + " · " : ""}${esc(j.school)} student</figcaption></figure>`).join("")}</div>
      <p class="more"><a href="${esc(j.url)}" target="_blank" rel="noopener">Learn with ${esc(j.school)} →</a></p></div>`;
  }
  const go = () => document.querySelectorAll("#offscript-testimonials,[data-offscript-testimonials]").forEach(render);
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", go) : go();
})();
