import { $, $$, files, email, icon, menu, sch, tr } from "./home.js";
import { scholar, views } from "../../data/royale/metrics.json";
import { bannerNames, medalNames } from "../../data/royale/profile.json";
import { openPanel } from "./panel.js";
import banner4 from "../../assets/profile-previews/banner4.webp?url";
import eduSJTU from "../../assets/profile-previews/eduSJTU.webp?url";
import mastery1 from "../../assets/profile-previews/mastery1.webp?url";
import league7 from "../../assets/profile-previews/league7.webp?url";
import crl2026 from "../../assets/profile-previews/crl2026.webp?url";

const triggers = $$("#site [data-profile]");
function labelTriggers() {
  const action = tr("Open player profile", "打开玩家档案");
  for (const trigger of triggers) {
    const name = trigger.classList.contains("cameo") ? "邹誉德" : "Yude Zou";
    trigger.setAttribute("aria-label", name + " · " + action);
    trigger.title = action;
  }
}
labelTriggers();
$("#lang").addEventListener("click", labelTriggers);
for (const trigger of triggers) trigger.addEventListener("click", openProfile);

const banners = Object.keys(bannerNames);
const medals = Object.keys(medalNames);
const defaults = ["banner4", "mastery1", "league7", "crl2026"];
const previews = { banner4, eduSJTU, mastery1, league7, crl2026 };
const storage = "royale.profile.v1";
const domain = "yudezou.github.io";
const viewCount = views.count == null ? "—" : Number(views.count).toLocaleString("en-US");
function savedStyle() {
  try {
    const keys = JSON.parse(localStorage.getItem(storage));
    if (Array.isArray(keys) && keys.length === 4 && new Set(keys).size === 4 &&
        banners.includes(keys[0]) && keys.slice(1).every(key => medals.includes(key))) return keys;
  } catch { /* Private browsers can block storage. */ }
  return [...defaults];
}

// Share in-flight and decoded images across outfit changes and dialog opens.
// A failed request must be retryable on reconnect or the next open.
const images = new Map();
function loadImage(src) {
  if (images.has(src)) return images.get(src);
  const image = new Image();
  image.fetchPriority = "low";
  image.src = src;
  const item = { image: null, failed: false };
  item.ready = image.decode().then(
    () => { item.image = image; },
    () => {
      item.failed = true;
      images.delete(src);
    }
  );
  images.set(src, item);
  return item;
}

// Artwork has uneven transparent margins. Measure each badge once to align
// its visible bottom edge, including when different badge families are mixed.
const badgeBounds = new Map();
function boundsOf(img) {
  if (badgeBounds.has(img.src)) return badgeBounds.get(img.src);
  const scratch = document.createElement("canvas");
  const w = scratch.width = img.naturalWidth;
  const h = scratch.height = img.naturalHeight;
  const ctx = scratch.getContext("2d");
  ctx.drawImage(img, 0, 0);
  const pixels = ctx.getImageData(0, 0, w, h).data;
  let left = w, top = h, right = 0, bottom = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (pixels[(y * w + x) * 4 + 3] < 128) continue;
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x + 1);
      bottom = Math.max(bottom, y + 1);
    }
  }
  const bounds = { width: right - left, height: bottom - top, center: (left + right) / 2, bottom };
  badgeBounds.set(img.src, bounds);
  return bounds;
}

// The screen and the PNG share one 2× canvas.
function drawCard(canvas, [banner, seal, ...badges]) {
  const ctx = canvas.getContext("2d");
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.imageSmoothingQuality = "high";
  ctx.lineJoin = "round";
  const navy = "#081e40";
  const fade = (top, bottom, ...colors) => {
    const gradient = ctx.createLinearGradient(0, top, 0, bottom);
    colors.forEach((color, i) => gradient.addColorStop(i / (colors.length - 1), color));
    return gradient;
  };
  const paint = (fill, stroke, width = 0) => {
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.lineWidth = width;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  };
  const box = (x, y, w, h, r, ...colors) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    paint(...colors);
  };
  const disc = (x, y, radius, ...colors) => {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    paint(...colors);
  };
  function text(label, x, y, size, max, options = {}) {
    const chinese = /[\u4e00-\u9fff]/.test(label);
    ctx.font = (chinese ? "800 " : options.body ? "1000 " : "") + size + "px " +
      (options.body ? "Nunito" : "Lilita") + ", sans-serif";
    ctx.textAlign = options.left ? "left" : "center";
    if (!options.body) {
      ctx.lineWidth = chinese ? 2 : Math.max(4, size * .105);
      ctx.strokeStyle = "#05152e";
      ctx.strokeText(label, x, y + size * .08, max);
      ctx.strokeText(label, x, y, max);
    }
    ctx.fillStyle = options.color || "white";
    ctx.fillText(label, x, y, max);
  }

  // Raised blue tiles behind the battle banner.
  box(0, 0, 800, 788, 0, fade(0, 788, "#175ca5", "#257eca", "#0b316a"));
  const light = ctx.createRadialGradient(734, 310, 5, 734, 310, 699);
  light.addColorStop(0, "#72c7ffbf");
  light.addColorStop(1, "#081c5d44");
  box(0, 0, 800, 788, 0, light);
  ctx.save();
  ctx.translate(400, 410);
  ctx.rotate(Math.PI / 4);
  for (let y = -630; y <= 630; y += 126) {
    for (let x = -630; x <= 630; x += 126) {
      box(x, y, 126, 126, 11, fade(y, y + 126, "#ffffff08", "#01115621"), "#02184357", 3);
      box(x + 3, y + 3, 119, 119, 9, "#0000", "#95ccff19", 2);
    }
  }
  ctx.restore();
  ctx.save();
  ctx.shadowColor = "#041e54ae";
  ctx.shadowBlur = 13;
  ctx.shadowOffsetY = 8;
  if (banner) {
    const height = 795 * banner.height / banner.width;
    ctx.drawImage(banner, 0, (308 - height) / 2, 795, height);
  }
  badges.forEach((img, i) => {
    if (!img) return;
    const bounds = boundsOf(img);
    const limit = i === 1 ? 116 : 99;
    const scale = Math.min(limit / bounds.width, (limit + 6) / bounds.height);
    ctx.drawImage(img, 84 + i * 116 - bounds.center * scale, 306 - bounds.bottom * scale,
      img.naturalWidth * scale, img.naturalHeight * scale);
  });
  ctx.restore();

  text("Yude Zou", 53, 401, 76, 500, { left: true });
  text(domain, 55, 451, 34, 500, { body: true, left: true, color: "#ffed9a" });
  function star(cx, cy, radius, ...colors) {
    ctx.beginPath();
    for (let n = 0; n < 24; n++) {
      const r = n % 2 ? radius * .84 : radius;
      const a = Math.PI * n / 12;
      ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
    }
    ctx.closePath();
    paint(...colors);
  }
  star(676, 389, 62, "#0a254d", "#0a254d", 7);
  star(676, 384, 61, fade(323, 445, "#b3fffe", "#22b6ec", "#0754b0"), "#092950", 4);
  star(676, 383, 52, fade(329, 436, "#36b9f8", "#1268ce"), "#6beaff", 3);
  text(scholar.hIndex, 676, 403, 60, 84);
  text("h-index", 676, 473, 27, 142);

  box(42, 490, 716, 111, 22, "#031834ad", "#70bbeb", 4);
  box(47, 494, 706, 51, 16, "#67b1ec36");
  if (seal) {
    disc(103, 545, 43, "#fff", navy, 4);
    ctx.drawImage(seal, 62, 504, 82, 82);
  }
  text(tr("Shanghai Jiao Tong University", "上海交通大学"), 171, 538, 35, 550, {left:true});
  text(tr("PhD Candidate", "博士候选人"), 171, 580, 29, 550,
    { left:true, color:"#c2eaff", body:true });
  box(48, 627, 704, 6, 3, "#071e46");
  box(48, 624, 704, 5, 3, "#80e3ff");

  function stat(x, label, value) {
    box(x, 652, 347, 112, 16, "#031932b5", "#10294b", 3);
    box(x + 4, 656, 339, 42, 13, "#4b92c54a");
    text(label, x + 173, 687, 28, 295, { color: "#bbf1ff" });
    text(value, x + 173, 745, 42, 285);
  }
  stat(43, tr("Views", "访问量"), viewCount);
  stat(410, tr("Citations", "总引用"), scholar.citations.toLocaleString("en-US"));
}

function setupEditor(panel, keys, redraw) {
  const editor = panel.querySelector(".profile-editor");
  const toggle = panel.querySelector(".customize");
  const slots = [tr("Banner", "战旗"), tr("Left", "左徽章"), tr("Middle", "中徽章"), tr("Right", "右徽章")];
  const slotButtons = [...editor.querySelectorAll(".style-slots button")];
  const grid = editor.querySelector(".style-grid");
  let slot = 0;
  function mark() {
    slotButtons.forEach((button, i) => {
      button.setAttribute("aria-pressed", i === slot);
      button.innerHTML = `<img src="${previews[keys[i]] || files[keys[i]]}" alt="">${slots[i]}`;
    });
    for (const button of grid.children) {
      const where = keys.indexOf(button.dataset.key);
      button.setAttribute("aria-pressed", where === slot);
      button.classList.toggle("equipped", where !== -1);
      const name = tr(...(bannerNames[button.dataset.key] || medalNames[button.dataset.key]));
      button.setAttribute("aria-label", where === -1 ? name : name + " · " + slots[where]);
    }
  }
  function choose(i) {
    if (!grid.children.length || (slot === 0) !== (i === 0)) {
      grid.classList.toggle("banners", i === 0);
      grid.innerHTML = (i === 0 ? banners : medals).map(key =>
        `<button type="button" data-key="${key}"><img loading="lazy" fetchpriority="low" src="${previews[key] || files[key]}" alt=""></button>`
      ).join("");
      grid.scrollTop = 0;
    }
    slot = i;
    mark();
  }
  function change() {
    mark();
    redraw();
    try {
      if (keys.every((key, i) => key === defaults[i])) localStorage.removeItem(storage);
      else localStorage.setItem(storage, JSON.stringify(keys));
    } catch { /* Session only. */ }
  }
  toggle.onclick = () => {
    const open = editor.hidden;
    editor.hidden = !open;
    toggle.setAttribute("aria-expanded", open);
    panel.classList.toggle("customizing", open);
    panel.scrollTop = 0;
    if (open) {
      choose(slot);
      slotButtons[slot].focus({ preventScroll: true });
    }
  };
  slotButtons.forEach((button, i) => { button.onclick = () => choose(i); });
  grid.onclick = event => {
    const key = event.target.closest("[data-key]")?.dataset.key;
    if (!key || key === keys[slot]) return;
    const previous = keys.indexOf(key);
    if (previous !== -1) keys[previous] = keys[slot];
    keys[slot] = key;
    change();
  };
  editor.querySelector(".reset-style").onclick = () => {
    keys.splice(0, 4, ...defaults);
    change();
  };
  editor.querySelector(".finish-style").onclick = () => {
    toggle.click();
    toggle.focus();
  };
}

function openProfile() {
  menu(false);
  const keys = savedStyle();
  const profile = `Yude Zou · ${domain} · Shanghai Jiao Tong University · PhD Candidate · Google Scholar · ${scholar.citations} ${tr("citations", "次引用")} · h-index ${scholar.hIndex} · ${tr("Views", "访问量")} ${viewCount}`;
  const panel = openPanel("visiting-card", tr("Player Profile", "玩家档案"), `
    <div class="profile-layout">
      <div class="visiting-content">
        <div class="profile-preview">
          <canvas width="1600" height="1576" role="img" aria-label="${profile}"></canvas>
          <a class="profile-home" href="https://${domain}/" target="_blank" rel="noopener" aria-label="${domain}"></a>
        </div>
        <div class="visiting-links">
          <a href="${$(".actions .github").href}" target="_blank" rel="noopener">${$(".actions .github svg").outerHTML}GitHub</a>
          <a href="${sch}" target="_blank" rel="noopener">${icon("cap")}Scholar</a>
          <a href="mailto:${email}">${icon("email")}${tr("Email", "邮箱")}</a>
        </div>
        <div class="profile-actions">
          <button type="button" class="customize" aria-expanded="false" aria-controls="profile-editor">
            <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 22V3m0 1q4-3 8 0t8 0v10q-4 3-8 0t-8 0"/></svg>
            ${tr("Customize", "装扮")}
          </button>
          <button type="button" class="save-card" disabled>
            <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v13m-6-6 6 6 6-6M3 15v6h18v-6"/></svg>
            ${tr("Save as PNG", "保存为 PNG")}
          </button>
        </div>
        <p class="profile-error" role="alert" hidden>${tr("Artwork unavailable. Try another selection.", "图片加载失败，请试试其他装扮。")}</p>
      </div>
      <section id="profile-editor" class="profile-editor" aria-label="${tr("Banners and badges", "战旗和徽章")}" hidden>
        <div class="style-slots" role="group" aria-label="${tr("Choose a slot", "选择装扮位置")}">
          ${keys.map(() => '<button type="button"></button>').join("")}
        </div>
        <div class="style-grid"></div>
        <div class="style-footer">
          <button type="button" class="reset-style">${tr("Reset", "重置")}</button>
          <button type="button" class="finish-style">${tr("Done", "完成")}</button>
        </div>
      </section>
    </div>`);
  const canvas = panel.querySelector("canvas");
  const save = panel.querySelector(".save-card");
  const warning = panel.querySelector(".profile-error");
  let layers, frame, saving = false, complete = false;
  // Encode only on request. Opening the profile or trying on badges needs just a redraw.
  save.onclick = () => {
    saving = true;
    save.disabled = true;
    warning.hidden = true;
    canvas.toBlob(blob => {
      saving = false;
      save.disabled = !complete;
      if (!blob) { warning.hidden = false; return; }
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "Yude-Zou.png";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    });
  };
  // Paint only the current selection, even if an older request finishes later.
  // A slow image or font never blocks the text or any of the other layers.
  function schedulePaint() {
    if (!panel.open || frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      if (!panel.open) return;
      const art = layers.map(({ full, preview }) => full.image || preview?.image);
      drawCard(canvas, art);
      complete = art.every(Boolean);
      save.disabled = saving || !complete;
      warning.hidden = !layers.some(({ full }, i) => full.failed && !art[i]);
    });
  }
  function redraw() {
    complete = false;
    save.disabled = true;
    warning.hidden = true;
    layers = [keys[0], "eduSJTU", ...keys.slice(1)].map(key => {
      const preview = previews[key] && loadImage(previews[key]);
      const full = loadImage(files[key]);
      if (preview && !preview.image) preview.ready.then(schedulePaint);
      if (!full.image) full.ready.then(schedulePaint);
      return { full, preview };
    });
    schedulePaint();
  }
  document.fonts.ready.then(schedulePaint);
  window.addEventListener("online", redraw);
  panel.addEventListener("close", () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("online", redraw);
  });
  setupEditor(panel, keys, redraw);
  redraw();
}
