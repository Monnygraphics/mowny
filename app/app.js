/* ===================== Mowny Presentation Generator ===================== *
 * 100% client-side. No backend, no API key. Free to host on GitHub Pages.   *
 * ----------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const THEMES = window.MOWNY_THEMES;

/* ---------- inline vector icons (stroke = currentColor, theme-aware) ---------- */
const ICONS = {
  none: "",
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  idea: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10c.6.6 1 1.5 1 2h6c0-.5.4-1.4 1-2a6 6 0 0 0-4-10z"/>',
  growth: '<polyline points="3 17 9 11 13 15 21 7"/><polyline points="15 7 21 7 21 13"/>',
  check: '<circle cx="12" cy="12" r="9"/><polyline points="8 12 11 15 16 9"/>',
  star: '<polygon points="12 3 14.5 9 21 9.5 16 14 17.5 21 12 17 6.5 21 8 14 3 9.5 9.5 9"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M19 20c0-2-1-3.6-3-4.6"/>',
  rocket: '<path d="M5 15c-1 1-2 4-2 4s3-1 4-2"/><path d="M9 15l-3-3c2-7 7-9 12-9 0 5-2 10-9 12z"/><circle cx="14.5" cy="9.5" r="1.5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  heart: '<path d="M12 21s-7-4.5-9.5-9A5 5 0 0 1 12 6a5 5 0 0 1 9.5 3c0 4.5-9.5 12-9.5 12z"/>',
  shield: '<path d="M12 3l7 3v5c0 4-3 7-7 9-4-2-7-5-7-9V6z"/>',
  money: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10"/><path d="M14.5 9.3c-.5-.8-1.5-1.3-2.7-1.3-1.6 0-2.6.8-2.6 1.9 0 2.6 5.6 1.3 5.6 4 0 1.2-1.1 2.1-2.8 2.1-1.3 0-2.4-.5-3-1.4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
  megaphone: '<path d="M3 11v2l5 1.5 3 4h2V5.5h-2L8 10z"/><path d="M16 8a4 4 0 0 1 0 8"/>',
  book: '<path d="M5 4a2 2 0 0 1 2-2h12v16H7a2 2 0 0 0-2 2z"/><path d="M19 18H7a2 2 0 0 0-2 2"/>',
  compass: '<circle cx="12" cy="12" r="9"/><polygon points="16 8 13 13 8 16 11 11"/>',
  flag: '<path d="M5 22V3"/><path d="M5 4h13l-2.5 4 2.5 4H5"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M10.8 12.2L20 3l1.5 1.5-2 2 2 2-3 1"/>',
  layers: '<polygon points="12 3 21 8 12 13 3 8"/><polyline points="3 13 12 17.5 21 13"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.5 7L3 21l2-6.5A8 8 0 1 1 21 12z"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
};
function iconSVG(key) {
  if (!key || !ICONS[key]) return "";
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[key]}</svg>`;
}
const ICON_RULES = [
  [/\b(goal|target|objective|aim|mission|focus)\b/i, "target"],
  [/\b(why|idea|insight|concept|think|learn|lesson|reason)\b/i, "idea"],
  [/\b(grow|growth|scale|increase|result|revenue|sales|trend|profit|roi)\b/i, "growth"],
  [/\b(value|benefit|advantage|done|complete|checklist|deliver)\b/i, "check"],
  [/\b(best|premium|quality|excellence|highlight|award|top)\b/i, "star"],
  [/\b(team|people|audience|customer|client|community|user|follower)\b/i, "users"],
  [/\b(launch|start|begin|fast|speed|ship|momentum|kickoff)\b/i, "rocket"],
  [/\b(process|system|setup|config|how|step|operation|workflow)\b/i, "gear"],
  [/\b(brand|love|passion|care|emotion|story)\b/i, "heart"],
  [/\b(secure|trust|safe|protect|risk|defen)\b/i, "shield"],
  [/\b(price|pricing|cost|money|budget|fund|invest|pay|monetiz)\b/i, "money"],
  [/\b(time|schedule|deadline|when|timeline|fast|hour|day)\b/i, "clock"],
  [/\b(market|promote|awareness|reach|campaign|announce|message)\b/i, "megaphone"],
  [/\b(position|direction|vision|future|strategy|plan|roadmap)\b/i, "compass"],
  [/\b(pillar|foundation|layer|stack|structure|framework)\b/i, "layers"],
  [/\b(engage|conversation|feedback|comment|talk|ask|question)\b/i, "chat"],
  [/\b(key|access|unlock|secret|solution)\b/i, "key"],
];
function autoIcon(title) {
  for (const [re, key] of ICON_RULES) if (re.test(title || "")) return key;
  return "idea";
}

/* ---------- state ---------- */
let deck = {
  title: "", subtitle: "", author: "", footer: "",
  themeId: "monnycreax",
  logo: "",              // dataURL
  slides: [],            // {type:'title'|'section'|'content', title, sub, bullets:[]}
};
let current = 0;

/* ---------- helpers ---------- */
const hex = (h) => (h || "").replace("#", "");
const esc = (s) => (s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function setStatus(msg) { $("status").textContent = msg || ""; }

/* ---------- THEME ---------- */
function applyTheme() {
  const t = THEMES[deck.themeId] || THEMES.monnycreax;
  const r = document.documentElement.style;
  r.setProperty("--bg", t.bg); r.setProperty("--surface", t.surface);
  r.setProperty("--text", t.text); r.setProperty("--muted", t.muted);
  r.setProperty("--accent", t.accent);
  r.setProperty("--head", `"${t.headFont}",serif`);
  r.setProperty("--body", `"${t.bodyFont}",serif`);
  render();
}
function buildThemeSelect() {
  $("themeSelect").innerHTML = Object.entries(THEMES)
    .map(([k, t]) => `<option value="${k}">${t.name}</option>`).join("");
  $("themeSelect").value = deck.themeId;
}

/* ===================== TEXT → SLIDES ENGINE ===================== *
 * Heuristic, markdown-aware. Works offline, no AI required.        */
function generateSlides(raw) {
  const text = (raw || "").replace(/\r/g, "").trim();
  if (!text) return [];
  const lines = text.split("\n");
  const slides = [];
  let cur = null;

  const pushPara = (para) => {
    // split a long paragraph into bullet-sized sentences
    const parts = para.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);
    return parts;
  };
  const newContent = (title) => { cur = { type: "content", title: title || "", bullets: [] }; slides.push(cur); return cur; };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) { if (cur && cur.bullets.length >= 5) cur = null; continue; }

    const h1 = line.match(/^#\s+(.*)/);
    const h2 = line.match(/^##\s+(.*)/) || line.match(/^={3,}$/);
    const bullet = line.match(/^[-*•]\s+(.*)/) || line.match(/^\d+[.)]\s+(.*)/);
    const allCapsHead = line.length < 60 && /^[A-Z0-9][A-Z0-9 ,&/'-]+$/.test(line) && line.split(" ").length <= 8;

    if (h2 && !h1) {
      slides.push({ type: "section", title: (h2[1] || line).trim(), bullets: [] }); cur = null;
    } else if (h1) {
      newContent(h1[1].trim());
    } else if (bullet) {
      if (!cur) newContent("");
      cur.bullets.push(bullet[1].trim());
    } else if (allCapsHead && (!cur || cur.bullets.length)) {
      newContent(toTitle(line));
    } else {
      // plain paragraph
      if (!cur) newContent("");
      const sentences = pushPara(line);
      for (const s of sentences) {
        if (cur.bullets.length >= 5) newContent(cur.title || "");
        cur.bullets.push(s);
      }
      // if slide has no title yet, derive one from first bullet
      if (!cur.title && cur.bullets[0]) cur.title = deriveTitle(cur.bullets[0]);
    }
  }
  // fill empty titles + auto-assign an icon to content slides
  slides.forEach((s, i) => {
    if (!s.title) s.title = s.bullets[0] ? deriveTitle(s.bullets[0]) : `Slide ${i + 1}`;
    if (s.type === "content" && !s.icon) s.icon = autoIcon(s.title + " " + (s.bullets[0] || ""));
  });
  return slides.filter(s => s.title || s.bullets.length);
}
function toTitle(s) { return s.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()); }
function deriveTitle(s) {
  const words = s.split(/\s+/).slice(0, 7).join(" ");
  return words.replace(/[.,;:]$/, "");
}

/* assemble full deck (title slide + content) */
function buildDeck(slides) {
  const out = [];
  if (deck.title || deck.subtitle) {
    out.push({ type: "title", title: deck.title || "Untitled", sub: deck.subtitle || "", bullets: [] });
  }
  return out.concat(slides);
}

/* ===================== RENDER ===================== */
// readable ink/white on top of the accent color (for section dividers)
function contrastInk(h) {
  const c = hex(h); const r = parseInt(c.substr(0, 2), 16), g = parseInt(c.substr(2, 2), 16), b = parseInt(c.substr(4, 2), 16);
  const L = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return L > 0.6 ? "#15130E" : "#FFFFFF";
}
function slideVars(t) {
  return `--s-bg:${t.bg};--s-surface:${t.surface};--s-text:${t.text};--s-muted:${t.muted};`
    + `--s-accent:${t.accent};--s-ink:${contrastInk(t.accent)};--s-head:'${t.headFont}',serif;--s-body:'${t.bodyFont}',serif;`;
}
function pad2(n) { return String(n).padStart(2, "0"); }
// rasterize an icon to a PNG data URL for PPTX (PowerPoint can't take raw SVG paths)
function iconPng(key, colorHex, px) {
  return new Promise((res) => {
    if (!key || !ICONS[key] || key === "none") return res(null);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${px}" height="${px}" fill="none" stroke="${colorHex}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[key]}</svg>`;
    const img = new Image();
    img.onload = () => { const c = document.createElement("canvas"); c.width = px; c.height = px; c.getContext("2d").drawImage(img, 0, 0, px, px); res(c.toDataURL("image/png")); };
    img.onerror = () => res(null);
    img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svg)));
  });
}
function slideHTML(s, idx, total) {
  const t = THEMES[deck.themeId];
  const logo = deck.logo ? `<img class="s-logo" src="${deck.logo}" alt="">` : "";
  const eyebrow = deck.title ? esc(deck.title) : "Presentation";
  let body = "", wm = "", foot = "";
  if (s.type === "title") {
    body = `<div class="s-eyebrow">${esc(deck.author || "Presentation")}</div>
      <h1 class="s-title">${esc(s.title)}</h1>
      ${s.sub ? `<div class="s-sub">${esc(s.sub)}</div>` : ""}`;
  } else if (s.type === "section") {
    body = `<div class="s-eyebrow">Section</div><h1 class="s-title">${esc(s.title)}</h1>`;
  } else {
    const lis = (s.bullets || []).map(b => `<li>${esc(b)}</li>`).join("");
    const chip = (s.icon && s.icon !== "none" && !deck.logo) ? `<div class="s-iconchip">${iconSVG(s.icon)}</div>` : "";
    body = `${chip}<div class="s-eyebrow">${eyebrow}</div><h2 class="s-title">${esc(s.title)}</h2><div class="s-underline"></div><ul>${lis}</ul>`;
    wm = `<div class="s-watermark">${pad2(idx + 1)}</div>`;
    foot = `<div class="s-foot"><span>${esc(deck.footer || deck.author || "")}</span><span class="s-num">${pad2(idx + 1)} / ${pad2(total)}</span></div>`;
  }
  const cls = s.type === "title" ? "title-slide" : s.type === "section" ? "section-slide" : "content-slide";
  return `<div class="slide ${cls}" style="${slideVars(t)}"><div class="s-accent"></div>${wm}${logo}${body}${foot}</div>`;
}

function render() {
  const all = buildDeck(deck.slides);
  const stage = $("stage");
  if (!all.length) {
    stage.innerHTML = `<div class="empty-hint">Your slides will appear here.<br/>Add content and hit <b>Generate slides</b>.</div>`;
    $("slideCount").textContent = "0 / 0";
    $("thumbs").innerHTML = ""; $("editTitle").value = ""; $("editBullets").value = "";
    return;
  }
  current = Math.max(0, Math.min(current, all.length - 1));
  stage.innerHTML = slideHTML(all[current], current, all.length);
  $("slideCount").textContent = `${current + 1} / ${all.length}`;

  // thumbs
  $("thumbs").innerHTML = all.map((s, i) =>
    `<div class="thumb ${i === current ? "active" : ""}" data-i="${i}"><div class="mini">${slideHTML(s, i, all.length)}</div></div>`
  ).join("");
  $("thumbs").querySelectorAll(".thumb").forEach(el =>
    el.onclick = () => { current = +el.dataset.i; render(); });

  // editor reflects current (map stage index → deck.slides index)
  syncEditor(all);
}
function offset() { return (deck.title || deck.subtitle) ? 1 : 0; }
function currentDeckSlide() {
  const i = current - offset();
  return (i >= 0) ? deck.slides[i] : null;
}
function syncEditor(all) {
  const s = currentDeckSlide();
  const sel = $("iconSelect");
  if (!s) { // title slide selected
    $("editTitle").value = deck.title; $("editBullets").value = deck.subtitle || "";
    sel.value = "none"; sel.disabled = true;
    return;
  }
  $("editTitle").value = s.title || "";
  $("editBullets").value = (s.bullets || []).join("\n");
  sel.disabled = (s.type !== "content");
  sel.value = (s.type === "content") ? (s.icon || "none") : "none";
}
function buildIconSelect() {
  $("iconSelect").innerHTML = Object.keys(ICONS)
    .map(k => `<option value="${k}">${k === "none" ? "no icon" : "◆ " + k}</option>`).join("");
}

/* ===================== EDITING ===================== */
function commitEditor() {
  const s = currentDeckSlide();
  if (!s) { // editing title slide
    deck.title = $("editTitle").value; deck.subtitle = $("editBullets").value.split("\n")[0] || "";
    $("deckTitle").value = deck.title; $("deckSubtitle").value = deck.subtitle; render(); return;
  }
  s.title = $("editTitle").value;
  s.bullets = $("editBullets").value.split("\n").map(x => x.trim()).filter(Boolean);
  render();
}

/* ===================== INPUT PARSING ===================== */
async function parseFile(file) {
  const name = file.name.toLowerCase();
  setStatus("Reading " + file.name + " …");
  try {
    if (name.endsWith(".pdf")) return await readPDF(file);
    if (name.endsWith(".docx")) {
      const buf = await file.arrayBuffer();
      const r = await window.mammoth.extractRawText({ arrayBuffer: buf });
      return r.value;
    }
    return await file.text(); // txt / md
  } catch (e) { setStatus("Could not read file: " + e.message); return ""; }
}
async function readPDF(file) {
  const buf = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
  let out = "";
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    out += tc.items.map(it => it.str).join(" ") + "\n\n";
  }
  return out;
}

/* ===================== VOICE DICTATION ===================== */
let recog = null, recording = false;
function setupVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { $("btnVoice").style.display = "none"; return; }
  recog = new SR(); recog.continuous = true; recog.interimResults = true; recog.lang = "en-US";
  let base = "";
  recog.onresult = (e) => {
    let interim = "", final = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const r = e.results[i];
      if (r.isFinal) final += r[0].transcript; else interim += r[0].transcript;
    }
    if (final) base += final;
    $("contentInput").value = base + interim;
  };
  recog.onend = () => { recording = false; $("btnVoice").classList.remove("recording"); $("btnVoice").textContent = "🎤 Dictate"; };
  $("btnVoice").onclick = () => {
    if (recording) { recog.stop(); return; }
    base = $("contentInput").value ? $("contentInput").value + " " : "";
    recog.start(); recording = true;
    $("btnVoice").classList.add("recording"); $("btnVoice").textContent = "■ Stop";
    setStatus("Listening… speak now.");
  };
}

/* ===================== SHARE LINK ===================== */
function encodeDeck() {
  const json = JSON.stringify(deck);
  return btoa(unescape(encodeURIComponent(json)));
}
function decodeDeck(b64) {
  try { return JSON.parse(decodeURIComponent(escape(atob(b64)))); } catch { return null; }
}
function shareLink() {
  const url = location.origin + location.pathname + "#d=" + encodeDeck();
  navigator.clipboard.writeText(url).then(
    () => setStatus("Share link copied to clipboard ✓  (anyone with the link sees this exact deck)"),
    () => prompt("Copy your share link:", url)
  );
}
function loadFromHash() {
  const m = location.hash.match(/#d=(.+)/);
  if (!m) return false;
  const d = decodeDeck(m[1]);
  if (!d || !d.slides) return false;
  deck = Object.assign(deck, d);
  $("deckTitle").value = deck.title || ""; $("deckSubtitle").value = deck.subtitle || "";
  $("deckAuthor").value = deck.author || ""; $("deckFooter").value = deck.footer || "";
  buildThemeSelect();
  setStatus("Loaded shared presentation. Edit or export freely.");
  return true;
}

/* ===================== EXPORT: PPTX ===================== */
async function exportPPTX() {
  const t = THEMES[deck.themeId];
  const all = buildDeck(deck.slides);
  if (!all.length) { setStatus("Add content first."); return; }
  setStatus("Building PPTX…");
  const pptx = new PptxGenJS();
  pptx.defineLayout({ name: "MOWNY", width: 13.333, height: 7.5 });
  pptx.layout = "MOWNY";
  const W = 13.333, H = 7.5;

  const ink = hex(contrastInk(t.accent));
  for (let i = 0; i < all.length; i++) {
    const s = all[i];
    const slide = pptx.addSlide();

    if (s.type === "section") {
      // dramatic full-accent divider
      slide.background = { color: hex(t.accent) };
      slide.addText("SECTION", { x: 1, y: 2.7, w: 11, h: 0.5, color: ink, fontFace: t.pptBody, fontSize: 15, charSpacing: 4, bold: true });
      slide.addShape(pptx.ShapeType.rect, { x: 1, y: 3.25, w: 0.9, h: 0.05, fill: { color: ink } });
      slide.addText(s.title, { x: 1, y: 3.45, w: 11.3, h: 2, color: ink, fontFace: t.pptHead, fontSize: 44, bold: true });
      continue;
    }

    slide.background = { color: hex(t.bg) };
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.14, h: H, fill: { color: hex(t.accent) } });
    if (deck.logo) { try { slide.addImage({ data: deck.logo, x: W - 2.1, y: 0.35, w: 1.6, h: 0.7, sizing: { type: "contain", w: 1.6, h: 0.7 } }); } catch (e) {} }

    if (s.type === "title") {
      slide.addText((deck.author || "PRESENTATION").toUpperCase(),
        { x: 1, y: 2.2, w: 11, h: 0.5, color: hex(t.accent), fontFace: t.pptBody, fontSize: 15, charSpacing: 4, bold: true });
      slide.addText(s.title, { x: 1, y: 2.7, w: 11.3, h: 2.2, color: hex(t.text), fontFace: t.pptHead, fontSize: 50, bold: true });
      if (s.sub) slide.addText(s.sub, { x: 1, y: 4.9, w: 11.3, h: 1, color: hex(t.muted), fontFace: t.pptBody, fontSize: 22 });
    } else {
      slide.addText((deck.title || "Presentation").toUpperCase(),
        { x: 0.95, y: 0.6, w: 11.5, h: 0.4, color: hex(t.accent), fontFace: t.pptBody, fontSize: 12, charSpacing: 3, bold: true });
      slide.addText(s.title, { x: 0.9, y: 1.0, w: 11.5, h: 1.1, color: hex(t.text), fontFace: t.pptHead, fontSize: 32, bold: true });
      slide.addShape(pptx.ShapeType.rect, { x: 0.95, y: 2.0, w: 1.0, h: 0.06, fill: { color: hex(t.accent) } });
      const items = (s.bullets || []).map(b => ({ text: b, options: { bullet: { code: "2022", indent: 20 }, color: hex(t.text), fontFace: t.pptBody, fontSize: 20, paraSpaceAfter: 12 } }));
      if (items.length) slide.addText(items, { x: 1.1, y: 2.45, w: 11.2, h: 4.3, valign: "top", lineSpacingMultiple: 1.18 });
      // themed vector icon chip (top-right), unless a logo occupies that spot
      if (s.icon && s.icon !== "none" && !deck.logo) {
        const png = await iconPng(s.icon, "#" + hex(t.accent), 128);
        if (png) {
          slide.addShape(pptx.ShapeType.roundRect, { x: W - 1.85, y: 0.5, w: 1.05, h: 1.05, rectRadius: 0.16, fill: { color: hex(t.bg) }, line: { color: hex(t.accent), width: 1.75 } });
          slide.addImage({ data: png, x: W - 1.55, y: 0.8, w: 0.45, h: 0.45 });
        }
      }
    }
    if (s.type !== "title") {
      slide.addText(deck.footer || deck.author || "", { x: 0.9, y: H - 0.55, w: 8, h: 0.3, color: hex(t.muted), fontFace: t.pptBody, fontSize: 10 });
      slide.addText(`${pad2(i + 1)} / ${pad2(all.length)}`, { x: W - 3.0, y: H - 0.55, w: 2.1, h: 0.3, align: "right", color: hex(t.accent), fontFace: t.pptBody, fontSize: 10, bold: true });
    }
  }
  const fname = (deck.title || "presentation").replace(/[^\w\- ]+/g, "").trim() || "presentation";
  pptx.writeFile({ fileName: fname + ".pptx" }).then(() => setStatus("PPTX downloaded ✓"));
}

/* ===================== EXPORT: PDF ===================== */
async function exportPDF() {
  const all = buildDeck(deck.slides);
  if (!all.length) { setStatus("Add content first."); return; }
  setStatus("Rendering PDF… (this can take a few seconds)");
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [1280, 720] });
  const root = $("exportRoot");

  for (let i = 0; i < all.length; i++) {
    root.innerHTML = slideHTML(all[i], i, all.length);
    const node = root.firstChild;
    node.style.width = "1280px"; node.style.height = "720px";
    await new Promise(r => setTimeout(r, 60)); // let fonts/layout settle
    const canvas = await html2canvas(node, { scale: 2, backgroundColor: null, logging: false });
    const img = canvas.toDataURL("image/jpeg", 0.92);
    if (i > 0) pdf.addPage([1280, 720], "landscape");
    pdf.addImage(img, "JPEG", 0, 0, 1280, 720);
    setStatus(`Rendering PDF… ${i + 1}/${all.length}`);
  }
  root.innerHTML = "";
  const fname = (deck.title || "presentation").replace(/[^\w\- ]+/g, "").trim() || "presentation";
  pdf.save(fname + ".pdf");
  setStatus("PDF downloaded ✓");
}

/* ===================== WIRING ===================== */
function regenerate() {
  deck.title = $("deckTitle").value; deck.subtitle = $("deckSubtitle").value;
  deck.author = $("deckAuthor").value; deck.footer = $("deckFooter").value;
  deck.slides = generateSlides($("contentInput").value);
  current = 0;
  if (!deck.slides.length) { setStatus("Add some content to generate slides."); }
  else setStatus(`Generated ${buildDeck(deck.slides).length} slides. Edit any slide on the right, then export.`);
  render();
}

function init() {
  buildThemeSelect();
  buildIconSelect();
  applyTheme();
  setupVoice();

  $("iconSelect").onchange = (e) => {
    const s = currentDeckSlide();
    if (s && s.type === "content") { s.icon = e.target.value; render(); }
  };

  $("btnGenerate").onclick = regenerate;
  $("themeSelect").onchange = (e) => { deck.themeId = e.target.value; applyTheme(); };
  ["deckTitle", "deckSubtitle", "deckAuthor", "deckFooter"].forEach(id =>
    $(id).addEventListener("input", () => {
      deck.title = $("deckTitle").value; deck.subtitle = $("deckSubtitle").value;
      deck.author = $("deckAuthor").value; deck.footer = $("deckFooter").value; render();
    }));

  $("prevSlide").onclick = () => { current--; render(); };
  $("nextSlide").onclick = () => { current++; render(); };
  $("editTitle").addEventListener("input", commitEditor);
  $("editBullets").addEventListener("input", commitEditor);
  $("addBullet").onclick = () => { $("editBullets").value += (($("editBullets").value && !$("editBullets").value.endsWith("\n")) ? "\n" : "") + "New point"; commitEditor(); };
  $("delSlide").onclick = () => {
    const s = currentDeckSlide();
    if (!s) { setStatus("The title slide is built from the fields on the left."); return; }
    const i = current - offset(); deck.slides.splice(i, 1); current = Math.max(0, current - 1); render();
  };

  $("fileInput").onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    const txt = await parseFile(f);
    if (txt) {
      $("contentInput").value = txt;
      if (!$("deckTitle").value) $("deckTitle").value = f.name.replace(/\.[^.]+$/, "");
      setStatus("Loaded " + f.name + " — review, then Generate slides.");
    }
  };
  $("logoInput").onchange = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const rd = new FileReader(); rd.onload = () => { deck.logo = rd.result; render(); setStatus("Logo added."); };
    rd.readAsDataURL(f);
  };

  $("btnPptx").onclick = exportPPTX;
  $("btnPdf").onclick = exportPDF;
  $("btnShare").onclick = shareLink;

  // load shared deck if present
  if (loadFromHash()) { current = 0; render(); }
}
document.addEventListener("DOMContentLoaded", init);
