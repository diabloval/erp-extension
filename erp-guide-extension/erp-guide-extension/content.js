(() => {
  if (window.__klerpGuide) return; window.__klerpGuide = true;
  const MENUS = ["Attendance register","Academic Registration","Counselling Diary","Clubs/Activities","Infrastructure Related","Psychometric Tests","Hostel Management","Registrar Office","Ticketing Support","My Transportation","Career Choice","Fee Payments","Exam Section","Hallticket","Time Tables","My CGPA","Nodue","Library","Profile","Courses","Feedback","Quizzes","CRT"];
  const Q = {"Attendance register":"How do I check my attendance?","My CGPA":"Where can I see my CGPA?","Fee Payments":"How do I pay my fees?","Hallticket":"How do I download my hall ticket?","Academic Registration":"How do I register for courses?","Time Tables":"Where can I see my timetable?","Exam Section":"Where do I find exam details?","Library":"Where can I see library dues?","Hostel Management":"How do I apply for hostel?","Nodue":"How do I check my no due status?","Counselling Diary":"Where can I see my counselling diary?","Ticketing Support":"How do I contact ERP support?"};
  const esc = s => s.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&");
  const MRE = new RegExp("(" + [...MENUS].sort((a, b) => b.length - a.length).map(esc).join("|") + ")");
  const st = document.createElement("style");
  st.textContent = ".klerp-hl{outline:3px solid #9b1b30!important;outline-offset:2px;border-radius:6px;animation:klerp 1.1s ease-in-out infinite}@keyframes klerp{50%{box-shadow:0 0 0 8px rgba(155,27,48,.28)}}@media(prefers-reduced-motion:reduce){.klerp-hl{animation:none}}";
  document.head.appendChild(st);

  const host = document.createElement("div");
  host.style.cssText = "all:initial;position:fixed;right:20px;bottom:20px;z-index:2147483647";
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>
  *{box-sizing:border-box;font-family:system-ui,"Segoe UI",sans-serif}
  #fab{background:#12306b;color:#fff;border:0;border-radius:999px;padding:11px 18px;font-size:14px;font-weight:600;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)}
  #p{width:340px;max-height:70vh;background:#fff;color:#1c2438;border-radius:14px;box-shadow:0 10px 34px rgba(0,0,0,.3);display:flex;flex-direction:column;overflow:hidden;border:1px solid #d8deea}
  [hidden]{display:none!important}
  header{background:#12306b;color:#fff;padding:10px 12px;display:flex;align-items:center;gap:8px;font-weight:600;font-size:14px}header span{flex:1}
  header button{background:none;border:0;color:#dfe7fa;cursor:pointer;font-size:13px}
  #b{padding:12px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.5}
  .u{align-self:flex-end;background:#12306b;color:#fff;border-radius:12px 12px 3px 12px;padding:7px 11px;max-width:85%}
  .a{border:1px solid #d8deea;border-left:3px solid #9b1b30;border-radius:3px 12px 12px 3px;padding:9px 11px}
  .c{display:inline-block;background:#e4eaf7;color:#12306b;font-weight:600;border-radius:6px;padding:0 6px;border:0;font-size:13px;cursor:pointer}
  .n{color:#5a647a;font-size:12.5px;margin-top:6px}.r{display:flex;gap:6px;margin-top:8px}
  .r button,.g button{border:1px solid #d8deea;background:#fff;border-radius:7px;padding:2px 9px;font-size:12.5px;cursor:pointer}
  .g{display:flex;flex-wrap:wrap;gap:6px}.h{color:#5a647a;font-size:12.5px}
  textarea{width:100%;border:1px solid #d8deea;border-radius:8px;padding:6px;font-size:13px;margin-top:6px}
  form{display:flex;gap:6px;padding:10px;border-top:1px solid #d8deea}
  input{flex:1;border:1px solid #d8deea;border-radius:8px;padding:8px 10px;font-size:14px}input:focus{outline:2px solid #12306b}
  form button{background:#9b1b30;color:#fff;border:0;border-radius:8px;padding:0 14px;cursor:pointer;font-weight:600}
  </style>
  <button id="fab">Ask the ERP Helper</button>
  <section id="p" hidden><header><span>KL ERP Helper</span><button id="o">Settings</button><button id="x" aria-label="Close">✕</button></header>
  <div id="b"></div><form id="f"><input id="i" placeholder="Where do I find…?" autocomplete="off" aria-label="Your question"><button>Ask</button></form></section>`;
  document.documentElement.appendChild(host);
  const $ = s => root.querySelector(s), body = $("#b");
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e };
  const call = (path, bodyObj) => new Promise(res => chrome.runtime.sendMessage({ path, body: bodyObj }, r => res(r || { ok: false, error: "No response." })));

  function findEl(name) {                       // reads the page's visible text locally
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      if (n.nodeValue.trim().toLowerCase() !== name.toLowerCase()) continue;
      const e = n.parentElement; if (!e || host.contains(e) || !e.getClientRects().length) continue;
      return e.closest("a,button,li") || e;
    }
    return null;
  }
  const present = () => MENUS.filter(m => Q[m] && findEl(m));
  let hlTimer;
  function highlight(name) {
    document.querySelectorAll(".klerp-hl").forEach(x => x.classList.remove("klerp-hl"));
    const e = findEl(name); if (!e) return false;
    e.classList.add("klerp-hl"); e.scrollIntoView({ block: "center", behavior: "smooth" });
    clearTimeout(hlTimer); hlTimer = setTimeout(() => e.classList.remove("klerp-hl"), 20000);
    e.addEventListener("click", () => e.classList.remove("klerp-hl"), { once: true });
    return true;
  }
  function welcome() {
    body.innerHTML = ""; const names = present();
    body.appendChild(el("div", "h", names.length ? "I can see these menus on this page. Pick one and I’ll show you where to click." : "Ask me where to find something in the ERP."));
    if (names.length) { const g = el("div", "g"); names.forEach(m => { const b = el("button", "", m); b.onclick = () => ask(Q[m]); g.appendChild(b) }); body.appendChild(g) }
  }
  function answerEl(text, data) {
    const box = el("div", "a"), found = [];
    text.split(MRE).forEach((p, i) => { if (i % 2) { found.push(p); const c = el("button", "c", p); c.title = "Show on this page"; c.onclick = () => highlight(p); box.appendChild(c) } else if (p) box.appendChild(document.createTextNode(p)) });
    const note = el("div", "n");
    if (found.length) note.textContent = highlight(found[0]) ? "Highlighted " + found[0] + " in the menu. Click the chips to see other menus." : "I couldn’t see " + found[0] + " on this page. Open the left menu and expand its section.";
    box.appendChild(note);
    const r = el("div", "r"), up = el("button", "", "👍 Helpful"), dn = el("button", "", "👎 Not right");
    const done = m => { r.replaceChildren(el("span", "n", m)) };
    up.onclick = async () => done((await call("/feedback", { interaction_id: data.interaction_id, rating: 1 })).ok ? "Thanks, recorded." : "Couldn’t save feedback.");
    dn.onclick = () => { const ta = el("textarea"); ta.placeholder = "What should the answer have been? (optional)"; const s = el("button", "", "Send");
      s.onclick = async () => done((await call("/feedback", { interaction_id: data.interaction_id, rating: -1, correction: ta.value.trim() || null })).ok ? "Thanks, recorded." : "Couldn’t save feedback.");
      r.replaceChildren(ta, s) };
    r.append(up, dn); box.appendChild(r); return box;
  }
  async function ask(q) {
    body.appendChild(el("div", "u", q)); const wait = el("div", "n", "Looking that up…"); body.appendChild(wait); body.scrollTop = 1e9;
    const res = await call("/chat", { message: q }); wait.remove();
    body.appendChild(res.ok ? answerEl(res.data.response, res.data) : el("div", "a", res.error)); body.scrollTop = 1e9;
  }
  $("#fab").onclick = () => { $("#fab").hidden = true; $("#p").hidden = false; welcome(); $("#i").focus() };
  $("#x").onclick = () => { $("#p").hidden = true; $("#fab").hidden = false };
  $("#o").onclick = () => chrome.runtime.sendMessage({ type: "options" });
  $("#f").onsubmit = e => { e.preventDefault(); const v = $("#i").value.trim(); if (v) { $("#i").value = ""; ask(v) } };
})();
