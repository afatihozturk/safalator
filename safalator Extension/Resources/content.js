// ── Helpers ────────────────────────────────────────────────────

function langFlag(code) {
  const flags = {
    tr: "🇹🇷", en: "🇺🇸", es: "🇪🇸", de: "🇩🇪", fr: "🇫🇷",
    ja: "🇯🇵", zh: "🇨🇳", ar: "🇸🇦", it: "🇮🇹", pt: "🇵🇹",
    ru: "🇷🇺", ko: "🇰🇷", nl: "🇳🇱", pl: "🇵🇱", sv: "🇸🇪",
    da: "🇩🇰", fi: "🇫🇮", no: "🇳🇴", hu: "🇭🇺", cs: "🇨🇿",
    ro: "🇷🇴", uk: "🇺🇦", el: "🇬🇷", he: "🇮🇱", fa: "🇮🇷",
    hi: "🇮🇳", id: "🇮🇩", th: "🇹🇭", vi: "🇻🇳"
  };
  return flags[code] || "🌐";
}

// ── Translation popup ──────────────────────────────────────────

function removeExistingPopup() {
  const existing = document.getElementById("st-translation-popup");
  if (existing) existing.remove();
}

function makeDraggable(popup) {
  let isDragging = false, startX, startY, originLeft, originTop;

  popup.addEventListener("mousedown", (e) => {
    if (e.target.id === "st-close-btn" || e.target.id === "st-copy-btn") return;
    isDragging = true;

    const rect = popup.getBoundingClientRect();
    popup.style.transform = "none";
    popup.style.left = rect.left + "px";
    popup.style.top  = rect.top  + "px";

    startX     = e.clientX;
    startY     = e.clientY;
    originLeft = rect.left;
    originTop  = rect.top;
    e.preventDefault();
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    let newLeft = originLeft + (e.clientX - startX);
    let newTop  = originTop  + (e.clientY - startY);
    newLeft = Math.max(0, Math.min(window.innerWidth  - popup.offsetWidth,  newLeft));
    newTop  = Math.max(0, Math.min(window.innerHeight - popup.offsetHeight, newTop));
    popup.style.left = newLeft + "px";
    popup.style.top  = newTop  + "px";
  });

  document.addEventListener("mouseup", () => { isDragging = false; });
}

function showPopup(original, translated, sourceLang, targetLang, anchorRect) {
  removeExistingPopup();

  let top, left;
  if (anchorRect) {
    top  = anchorRect.bottom + 8;
    left = anchorRect.left + anchorRect.width / 2;
  } else {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const r = sel.getRangeAt(0).getBoundingClientRect();
      top  = r.bottom + 8;
      left = r.left + r.width / 2;
    } else {
      top  = 80;
      left = window.innerWidth / 2;
    }
  }

  const sourceFlag = langFlag(sourceLang || "en");
  const targetFlag = langFlag(targetLang || "tr");

  const popup = document.createElement("div");
  popup.id = "st-translation-popup";
  popup.style.cssText = `
    position: fixed;
    top: ${top}px;
    left: ${left}px;
    transform: translateX(-50%);
    z-index: 999999;
    background: #fff;
    border: 1px solid #e0e0e0;
    border-radius: 10px;
    padding: 0;
    max-width: 300px;
    min-width: 180px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    font-family: -apple-system, sans-serif;
    font-size: 14px;
    user-select: none;
    cursor: move;
  `;

  popup.innerHTML = `
    <div id="st-drag-handle" style="
      display:flex; align-items:center; justify-content:space-between;
      padding: 10px 14px 8px;
      cursor: move;
      border-bottom: 1px solid #f0f0f0;
    ">
      <span style="font-size:15px;">${sourceFlag} → ${targetFlag}</span>
      <button id="st-close-btn" style="
        background:none; border:none; cursor:pointer;
        font-size:15px; color:#aaa; padding:0; line-height:1;
      ">&#x2715;</button>
    </div>
    <div style="padding: 10px 14px 12px;">
      <div style="font-weight:600; color:#1a1a2e; line-height:1.4;">${translated}</div>
      <div style="color:#bbb; font-size:12px; margin-top:7px; font-style:italic;">${original}</div>
      <button id="st-copy-btn" style="
        margin-top:8px; padding:3px 10px; font-size:11px;
        background:#f5f5f5; border:1px solid #ddd;
        border-radius:5px; cursor:pointer; color:#555;
      ">Copy</button>
    </div>
  `;

  document.body.appendChild(popup);

  requestAnimationFrame(() => {
    const r = popup.getBoundingClientRect();
    if (r.right > window.innerWidth - 10)
      popup.style.left = (window.innerWidth - 10 - r.width / 2) + "px";
    if (r.left < 10)
      popup.style.left = (10 + r.width / 2) + "px";
    if (r.bottom > window.innerHeight - 10)
      popup.style.top = (top - r.height - 16) + "px";
  });

  makeDraggable(popup);

  document.getElementById("st-close-btn").addEventListener("click", () => popup.remove());

  document.getElementById("st-copy-btn").addEventListener("click", () => {
    navigator.clipboard.writeText(translated);
    document.getElementById("st-copy-btn").textContent = "Copied!";
  });

  setTimeout(() => {
    document.addEventListener("click", function onOutside(e) {
      if (!popup.contains(e.target)) {
        popup.remove();
        document.removeEventListener("click", onOutside);
      }
    });
  }, 0);
}

// ── Selection mini menu ────────────────────────────────────────

function removeSelectionMenu() {
  const existing = document.getElementById("st-selection-menu");
  if (existing) existing.remove();
}

async function translateAndShow(text, anchorRect) {
  const { targetLang = "tr" } = await browser.storage.local.get("targetLang");
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
    const response = await fetch(url);
    const data = await response.json();
    const translated = data[0].map(chunk => chunk[0]).join("");
    const sourceLang = data[2] || "en";
    showPopup(text, translated || "Translation error", sourceLang, targetLang, anchorRect);
  } catch {
    showPopup(text, "Error: Could not reach API", "en", targetLang, anchorRect);
  }
}

document.addEventListener("mouseup", async (e) => {
  if (e.target.closest("#st-selection-menu")) return;
  removeSelectionMenu();

  const { enabled } = await browser.storage.local.get("enabled");
  if (enabled === false) return;

  const selection = window.getSelection();
  const text = selection?.toString().trim();
  if (!text) return;

  const range = selection.getRangeAt(0);
  const rect  = range.getBoundingClientRect();

  const menu = document.createElement("div");
  menu.id = "st-selection-menu";
  menu.style.cssText = `
    position: fixed;
    top: ${rect.bottom + 8}px;
    left: ${rect.left + rect.width / 2}px;
    transform: translateX(-50%);
    z-index: 999998;
    display: flex;
    gap: 1px;
    background: #333;
    border-radius: 6px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    font-family: -apple-system, sans-serif;
    font-size: 12px;
  `;

  const btnStyle = "padding:6px 12px;background:#333;color:#fff;border:none;cursor:pointer;white-space:nowrap;";
  menu.innerHTML = `
    <button id="st-sel-copy" style="${btnStyle}">Copy</button>
    <div style="width:1px;background:#555;"></div>
    <button id="st-sel-translate" style="${btnStyle}">Translate</button>
  `;
  document.body.appendChild(menu);

  const frozenRect = { top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right, width: rect.width, height: rect.height };

  document.getElementById("st-sel-copy").addEventListener("click", (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    removeSelectionMenu();
  });

  document.getElementById("st-sel-translate").addEventListener("click", (e) => {
    e.stopPropagation();
    removeSelectionMenu();
    window.getSelection().removeAllRanges();
    translateAndShow(text, frozenRect);
  });
});

document.addEventListener("mousedown", (e) => {
  if (!e.target.closest("#st-selection-menu")) removeSelectionMenu();
});
