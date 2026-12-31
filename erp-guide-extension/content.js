(() => {
  if (window.__klerpGuide) return; window.__klerpGuide = true;
  const MENUS = ["Attendance register","Academic Registration","Counselling Diary","Clubs/Activities","Infrastructure Related","Psychometric Tests","Hostel Management","Registrar Office","Ticketing Support","My Transportation","Career Choice","Fee Payments","Exam Section","Hallticket","Time Tables","My CGPA","Nodue","Library","Profile","Courses","Feedback","Quizzes","CRT"];
  const Q = {"Attendance register":"How do I check my attendance?","My CGPA":"Where can I see my CGPA?","Fee Payments":"How do I pay my fees?","Hallticket":"How do I download my hall ticket?","Academic Registration":"How do I register for courses?","Time Tables":"Where can I see my timetable?","Exam Section":"Where do I find exam details?","Library":"Where can I see library dues?","Hostel Management":"How do I apply for hostel?","Nodue":"How do I check my no due status?","Counselling Diary":"Where can I see my counselling diary?","Ticketing Support":"How do I contact ERP support?"};
  const GLOSS = {
    "cgpa":"Cumulative Grade Point Average: your average grade points across all completed semesters.",
    "sgpa":"Semester Grade Point Average: your grade points for a single semester.",
    "gpa":"Grade Point Average: a weighted average of your grades.",
    "credits":"The weight of a course. Courses with more credits count more toward your GPA.",
    "backlog":"A course you did not clear and must write again. Some institutions call this an arrear.",
    "arrear":"A course you did not clear and must write again.",
    "semester":"A half-year academic term. Many pages let you filter by semester.",
    "attendance":"The share of classes you attended. Departments usually set a minimum for exam eligibility.",
    "condonation":"A request to excuse low attendance, usually with a valid reason.",
    "hall ticket":"The admit card you need to enter an exam hall.",
    "no due":"A clearance showing you have no pending fees, library dues or similar items.",
    "internal":"Marks given by your department during the semester, such as tests and assignments.",
    "revaluation":"A request to re-check an answer paper after results.",
    "elective":"A course you choose from a list rather than one that is compulsory.",
    "transaction":"The reference number of a payment. Keep it if a payment looks missing.",
    "mentor":"A faculty member assigned to guide you during your studies."
  };
  const RELATED = {
    "Attendance register":["What if my attendance is low?","Where can I see my timetable?"],
    "Fee Payments":["Where can I get my fee receipt?","My payment was deducted but not updated"],
    "My CGPA":["How do I view my results?","Where do I find exam details?"],
    "Hallticket":["Where do I find exam details?","How do I register for a backlog exam?"],
    "Academic Registration":["Where can I see my registered courses?","How do I drop a course?"],
    "Exam Section":["How do I download my hall ticket?","Where can I see my CGPA?"],
    "Nodue":["Where can I see library dues?","How do I pay my fees?"],
    "Ticketing Support":["The page shows an error","I can't log in"]
  };
  const stepsFor = m => ["Log in to the ERP and look at the left menu.", "Click " + m + ". It is highlighted on this page.", "If the menu item has an arrow, expand it and choose the option you need.", "Check any tabs or filters at the top of the page, such as the semester, before reading the details.", "Press “Explain this page” in this panel to see what each section and button is for.", "If the page does not load or something looks wrong, raise a ticket in Ticketing Support with a screenshot."];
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
  .l{margin-top:6px;font-size:13.5px}.l b{font-weight:600}ol{margin:6px 0 0;padding-left:20px;font-size:13.5px}ol li{margin-bottom:3px}
  .t{background:none;border:0;color:#12306b;text-decoration:underline;cursor:pointer;font-size:12.5px;padding:0;margin-top:6px}
  .ex{padding:6px 10px 0;border-top:1px solid #d8deea}.ex button{background:#e4eaf7;color:#12306b;border:0;border-radius:7px;padding:4px 10px;font-size:12.5px;font-weight:600;cursor:pointer}
  form{display:flex;gap:6px;padding:10px;border-top:1px solid #d8deea}
  input{flex:1;border:1px solid #d8deea;border-radius:8px;padding:8px 10px;font-size:14px}input:focus{outline:2px solid #12306b}
  form button{background:#9b1b30;color:#fff;border:0;border-radius:8px;padding:0 14px;cursor:pointer;font-weight:600}
  </style>
  <button id="fab">Ask the ERP Helper</button>
  <section id="p" hidden><header><span>KL ERP Helper</span><button id="o">Settings</button><button id="x" aria-label="Close">✕</button></header>
  <div id="b"></div><div class="ex"><button id="ex">Explain this page</button></div><form id="f"><input id="i" placeholder="Where do I find…?" autocomplete="off" aria-label="Your question"><button>Ask</button></form></section>`;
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
  const vis = e => e.getClientRects().length && !host.contains(e);
  const uniq = (a, n) => [...new Set(a.map(t => t.replace(/\s+/g, " ").trim()).filter(t => t && t.length < 70))].slice(0, n);
  function readPage() {                           // headings, labels and buttons only, never values
    const q = sel => [...document.querySelectorAll(sel)].filter(vis).map(e => e.textContent || e.value || "");
    return { title: uniq(q("h1,h2,h3"), 1)[0] || document.title, sections: uniq(q("h2,h3,h4,.card-title,legend"), 8),
      tabs: uniq(q("[role=tab],.nav-tabs a,.nav-pills a"), 8), cols: uniq(q("th"), 12), fields: uniq(q("label"), 10),
      buttons: uniq(q("button,input[type=submit],input[type=button],a.btn,.btn"), 10).filter(b => !/^(×|x|close)$/i.test(b)) };
  }
  const line = (b, t) => { const d = el("div", "l"); d.append(el("b", "", b + " "), document.createTextNode(t)); return d };
  function explainEl() {
    const p = readPage(), box = el("div", "a");
    box.appendChild(line("This page:", p.title));
    [["Sections:", p.sections], ["Tabs:", p.tabs], ["Table columns:", p.cols], ["Fields to fill in:", p.fields], ["Buttons:", p.buttons]]
      .forEach(([k, v]) => { if (v.length) box.appendChild(line(k, v.join(", "))) });
    const text = [p.title, ...p.sections, ...p.tabs, ...p.cols, ...p.fields, ...p.buttons].join(" ").toLowerCase();
    const terms = Object.keys(GLOSS).filter(k => new RegExp("\\b" + k.replace(" ", "\\s?"), "i").test(text)).slice(0, 5);
    if (terms.length) { box.appendChild(el("div", "l", "Terms on this page:")); terms.forEach(k => box.appendChild(line(k[0].toUpperCase() + k.slice(1) + ":", GLOSS[k]))) }
    if (!p.sections.length && !p.cols.length && !p.buttons.length) box.appendChild(el("div", "l", "I couldn’t find much on this page yet. Open a menu item first, then press Explain this page again."));
    box.appendChild(el("div", "n", "Read locally in your browser. I never read your marks, attendance values or personal details, and nothing from this page is sent anywhere."));
    return box;
  }
  let hlTimer;
  function highlight(name) {
    document.querySelectorAll(".klerp-hl").forEach(x => x.classList.remove("klerp-hl"));
    const e = findEl(name); if (!e) return false;
    e.classList.add("klerp-hl"); e.scrollIntoView({ block: "center", behavior: "smooth" });
    clearTimeout(hlTimer); hlTimer = setTimeout(() => e.classList.remove("klerp-hl"), 20000);
    e.addEventListener("click", () => { e.classList.remove("klerp-hl"); setTimeout(() => { body.appendChild(el("div", "n", "You’re on a new page now. Here’s what it offers:")); body.appendChild(explainEl()); body.scrollTop = 1e9 }, 1800) }, { once: true });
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
    if (found.length) {
      const tg = el("button", "t", "Show step-by-step"), ol = el("ol"); ol.hidden = true;
      stepsFor(found[0]).forEach(x => ol.appendChild(el("li", "", x)));
      tg.onclick = () => { ol.hidden = !ol.hidden; tg.textContent = ol.hidden ? "Show step-by-step" : "Hide steps" };
      box.append(tg, ol);
      const rel = RELATED[found[0]];
      if (rel) { box.appendChild(el("div", "n", "You might also ask:")); const g = el("div", "g"); rel.forEach(x => { const b = el("button", "", x); b.onclick = () => ask(x); g.appendChild(b) }); box.appendChild(g) }
    }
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
  $("#ex").onclick = () => { body.appendChild(el("div", "u", "Explain this page")); body.appendChild(explainEl()); body.scrollTop = 1e9 };
  $("#x").onclick = () => { $("#p").hidden = true; $("#fab").hidden = false };
  $("#o").onclick = () => chrome.runtime.sendMessage({ type: "options" });
  $("#f").onsubmit = e => { e.preventDefault(); const v = $("#i").value.trim(); if (v) { $("#i").value = ""; ask(v) } };
})();
