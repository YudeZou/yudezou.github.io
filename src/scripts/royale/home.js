import { createIllustrations } from "./illustrations.js";
import files from "../../data/royale/assets.json";
const $ = (q) => document.querySelector(q),
  $$ = (q) => [...document.querySelectorAll(q)],
  root = document.documentElement;
for (const [name, key, weight] of [
  ["Lilita", "lilita", "400"],
  ["Nunito", "nunito", "200 1000"],
  ["Changa", "changa", "400"],
]) {
  const face = new FontFace(name, "url(" + files[key] + ")", { weight });
  document.fonts.add(face);
  face.load().catch(() => { /* Keep the system font when offline. */ });
}
const icon = (id) => '<svg class="ico" aria-hidden="true"><use href="#sym-' + id + '"/></svg>';
$$("[data-icon]").forEach((el) => (el.outerHTML = icon(el.dataset.icon)));

const sch = "https://scholar.google.com/citations?user=9x4sJm8AAAAJ",
  email = "xdzouyd@163.com";
const ext = (link, label, cls = "inline") =>
  '<a rel="noopener" target="_blank" href="' + link + '" class="' + cls + '">' + label + "</a>";
const sjtu = "https://en.sjtu.edu.cn/",
  lab = "https://www.shlab.org.cn/";
let zh = false,
  index = 0,
  timeout = 0,
  prevFocus;
const tr = (en, cn) => (zh ? cn : en);
const roles = [
  { key: "pekka", name: ["P.E.K.K.A", "皮卡超人"], speech: ["Butterflies!", "蝴蝶！"] },
  { key: "mega", name: ["Mega Knight", "超级骑士"], speech: ["Make way!", "让一让！"] },
  {
    key: "balloon",
    name: ["Balloon", "气球炸弹兵"],
    speech: ["Look up!", "看上面！"],
    alt: [
      "Blue Hero Balloon with a diving skeleton and a falling bomb",
      "蓝色英雄气球、俯冲的骷髅和落下的炸弹",
    ],
  },
  { key: "kings", name: ["The Kings", "国王"], speech: ["High five!", "击个掌！"] },
  {
    key: "mini",
    name: ["Mini P.E.K.K.A", "迷你皮卡"],
    speech: ["Pancakes!", "松饼！"],
    alt: ["Mini P.E.K.K.A with a pancake on its helmet", "头顶松饼的迷你皮卡"],
  },
];
$(".dots").innerHTML = "<b></b>".repeat(roles.length);
const brandEl = $("#site .brand");
let peekEnd = 0;
function peek() {
  clearTimeout(peekEnd);
  brandEl.classList.add("peek");
  peekEnd = setTimeout(() => brandEl.classList.remove("peek"), 1350);
}
brandEl.addEventListener("pointerenter", peek);
brandEl.addEventListener("pointerdown", peek);
brandEl.addEventListener("pointerleave", (e) => {
  if (e.pointerType === "mouse") brandEl.classList.remove("peek");
});
function mailWave() {
  const status = $("#copyStatus");
  if (!status) return;
  const wave = document.createElement("i");
  wave.className = "buddy";
  wave.setAttribute("aria-hidden", "true");
  wave.innerHTML = brandEl.querySelector(".buddy").innerHTML;
  status.prepend(wave);
}
function copyText() {
  const school = ext(sjtu, tr("Shanghai Jiao Tong University", "上海交通大学")),
    institute = ext(lab, tr("Shanghai AI Laboratory", "上海人工智能实验室"));
  return {
    about: tr("About", "关于我"),
    news: tr("News", "动态"),
    projects: tr("Projects", "项目"),
    education: tr("Education", "教育经历"),
    honors: tr("Honors", "荣誉"),
    misc: tr("Misc.", "兴趣爱好"),
    research: tr("Research", "研究"),
    lang: tr("中文", "EN"),
    say: tr("Say hi", "联系我"),
    papers: tr("My research", "我的研究"),
    affil: tr(
      "I’m a PhD student at " + school + " and " + institute + ".",
      "我在" + school + "攻读博士学位，<wbr>由" + institute + "联合培养。"
    ),
    bio: tr(
      "I’m advised by " +
        ext("https://jhc.sjtu.edu.cn/~gjzheng/index.html", "Guanjie Zheng") +
        " and work with the " +
        ext("https://internrobotics.shlab.org.cn/", "Intern Robotics") +
        " team. I received my bachelor’s degree from Shenzhen University.",
      "我的导师是 " +
        ext("https://jhc.sjtu.edu.cn/~gjzheng/index.html", "Guanjie Zheng") +
        "。我在 " +
        ext("https://internrobotics.shlab.org.cn/", "Intern Robotics") +
        " 团队开展研究，本科毕业于深圳大学。"
    ),
  };
}
function translate() {
  const words = copyText();
  $$("[data-i]").forEach((n) => (n.innerHTML = words[n.dataset.i]));
  root.lang = tr("en", "zh-CN");
  $("#speech").hidden = true;
  $(".talk").setAttribute("aria-label", words.say);
  $("#prev").setAttribute("aria-label", tr("Previous illustration", "上一张插画"));
  $("#next").setAttribute("aria-label", tr("Next illustration", "下一张插画"));
  $(".stage").setAttribute("aria-label", tr("Illustrations", "角色插画"));
  captionRole();
  syncSky();
  $(".close").setAttribute("aria-label", tr("Close", "关闭"));
}
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let seed = 5214;
function rand() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
function burst(x, y, count = 21, scale = 1) {
  if (reduced()) return;
  const shades = ["#fff0a9", "#ffc32f", "#39ceff", "#f96060", "#fff", "#7bffdb"];
  for (let i = 0; i < count; i++) {
    const e = document.createElement("div"),
      t = rand() * Math.PI * 2,
      d = (42 + rand() * 113) * scale;
    e.className = "burst";
    e.style.cssText =
      "width:" + (4 + rand() * 6) + "px;height:" + (7 + rand() * 10) + "px;background:" + shades[i % 6];
    document.body.append(e);
    const to = (a, b, r) => "translate(" + (x + a) + "px," + (y + b) + "px) rotate(" + r + "deg)";
    e.animate(
      [
        { transform: to(0, 0, 0), opacity: 1 },
        { transform: to(Math.cos(t) * d, Math.sin(t) * d - 45, rand() * 300), opacity: 0.98, offset: 0.5 },
        { transform: to(Math.cos(t) * d * 1.29, Math.sin(t) * d + 110 * scale, rand() * 660), opacity: 0 },
      ],
      { duration: 535 + rand() * 410, easing: "cubic-bezier(.16,.65,.36,1)" }
    ).onfinish = () => e.remove();
  }
}
function captionRole() {
  const role = roles[index],
    name = tr(...role.name);
  $("#figure img").alt = tr(...(role.alt || role.name));
  $("#figure").setAttribute("aria-label", name);
  $(".current strong").textContent = name;
}
function showRole(next, image, dir) {
  const figure = $("#figure");
  const changed = figure.dataset.key !== roles[next].key;
  index = next;
  figure.dataset.key = roles[next].key;
  $("#figure img").replaceWith(image);
  captionRole();
  if (!changed) return;
  $$(".dots b").forEach((n, i) => n.classList.toggle("live", i === index));
  $("#speech").hidden = true;
  if (dir) {
    const rect = figure.getBoundingClientRect();
    burst(rect.left + rect.width * 0.73, rect.top + rect.height * 0.35, 7);
  }
}
function menu(show) {
  $("#nav").classList.toggle("open", show);
  $("#menuBtn").setAttribute("aria-expanded", show);
  $("#menuBtn").innerHTML = icon(show ? "close" : "menu");
}
function show(type) {
  if (type === "papers") {
    menu(false);
    window.deck.go("research", true);
    return;
  }
  const md = $("#modal"),
    close = $(".close");
  let title = "",
    body = "";
  if (type === "email") {
    title = tr("Say hi", "联系我");
    body =
      '<div class="email">' +
      email +
      '</div><a href="mailto:' +
      email +
      '" class="pop-btn">' +
      icon("email") +
      tr("Write email", "写邮件") +
      '</a><button class="pop-btn light" id="copy">' +
      icon("copy") +
      tr("Copy address", "复制邮箱") +
      '</button><div role="status" id="copyStatus"></div>';
  }
  $("#title").textContent = title;
  $("#modalbody").innerHTML = body;
  if (!md.open) {
    prevFocus =
      document.activeElement.closest("#nav") && matchMedia("(max-width:860px)").matches
        ? $("#menuBtn")
        : document.activeElement;
    md.showModal();
  }
  md.scrollTop = 0;
  close.focus({ preventScroll: true });
}
$("#lang").onclick = () => {
  zh = !zh;
  translate();
};
$("#menuBtn").onclick = () => menu(!$("#nav").classList.contains("open"));
$("#prev").onclick = () => changeRole(-1);
$("#next").onclick = () => changeRole(1);
let drag = 0,
  swiped = false;
$("#figure").onpointerdown = (e) => {
  if (!e.isPrimary) return;
  swiped = false;
  drag = e.clientX;
  e.currentTarget.setPointerCapture(e.pointerId);
};
$("#figure").onpointerup = (e) => {
  if (!e.isPrimary) return;
  const d = e.clientX - drag;
  swiped = Math.abs(d) > 38;
  if (swiped) changeRole(d < 0 ? 1 : -1);
};
$("#figure").onclick = (e) => {
  if (swiped && e.detail > 0) return;
  const b = $("#speech"),
    r = $("#figure").getBoundingClientRect();
  b.hidden = false;
  b.textContent = tr(...roles[index].speech);
  clearTimeout(timeout);
  timeout = setTimeout(() => (b.hidden = true), 1850);
  burst(r.left + r.width * 0.68, r.top + r.height * 0.23, 13);
};
const headerEl = $("#site > header");
function fixedHeight() {
  return parseFloat(getComputedStyle($("#readingLine")).top) + $("#readingLine").offsetHeight;
}
function syncSky() {
  const dark = root.classList.contains("dark");
  const label = tr("Night mode", "夜间模式");
  const action = dark
    ? tr("Switch to day mode", "切换到日间模式")
    : tr("Switch to night mode", "切换到夜间模式");
  const tip = action + tr(" · Beijing time 07:00 / 19:00", " · 北京时间 07:00 / 19:00 自动切换");
  const top = $(".skyBtn");
  top.setAttribute("aria-label", label);
  top.setAttribute("aria-pressed", String(dark));
  top.title = tip;
  if (top.dataset.dark !== String(dark)) {
    top.dataset.dark = String(dark);
    top.innerHTML = icon(dark ? "sun" : "moon");
  }
  const local = $(".e-theme");
  if (local) {
    local.setAttribute("aria-checked", String(dark));
    local.setAttribute("aria-label", label);
    local.title = tip;
  }
  const foot = $("#after [data-action=theme]");
  if (foot) {
    foot.title = action;
    foot.setAttribute("aria-label", action);
  }
}
window.addEventListener("royal-theme", syncSky);
$(".skyBtn").onclick = window.beijingClock.toggle;
const sectionLinks = $$("#nav [data-i]").map((button) => [
  button,
  $(button.dataset.i === "about" ? "#site" : "#" + button.dataset.i),
]);
let currentLink = null;
function markSection(height) {
  const docked = scrollY > 16;
  headerEl.classList.toggle("docked", docked);
  const cutoff = height + Math.min(135, innerHeight * 0.22);
  const hit = sectionLinks.filter(([, s]) => s.getBoundingClientRect().top <= cutoff).at(-1);
  const active =
    scrollY + innerHeight + 2 >= document.documentElement.scrollHeight ? sectionLinks.at(-1)[0] : hit?.[0];
  if (active === currentLink) return;
  currentLink?.removeAttribute("aria-current");
  active?.setAttribute("aria-current", "location");
  currentLink = active;
}
$(".close").onclick = () => $("#modal").close();
$("#modal").onclose = () => {
  if (prevFocus?.isConnected && prevFocus.getClientRects().length) prevFocus.focus({ preventScroll: true });
};
document.addEventListener("click", async (e) => {
  const el = e.target.closest("button,a");
  if (!e.composedPath().includes($("#menuBtn")) && $("#nav").classList.contains("open")) menu(false);
  if (el?.dataset.open) show(el.dataset.open);
  if (e.target === $("#modal")) $("#modal").close();
  if (el?.id === "copy") {
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents($(".email"));
      let sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      try {
        ok = document.execCommand("copy");
      } catch {}
      if (ok) sel.removeAllRanges();
    }
    if ($("#copyStatus"))
      $("#copyStatus").textContent = ok
        ? tr("Copied!", "已复制！")
        : tr("Select the address above to copy it.", "请选择上方邮箱地址复制。");
    if (ok) mailWave();
  }
});
window.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || $("dialog[open]") || window.insideResearch?.()) return;
  if (e.key === "Escape") menu(false);
  if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
    e.preventDefault();
    changeRole(e.key === "ArrowRight" ? 1 : -1);
  }
});
const stage = $(".stage");
window.addEventListener(
  "pointermove",
  (e) => {
    if (e.pointerType !== "mouse" || reduced()) return;
    stage.style.setProperty("--vx", (e.clientX / innerWidth - 0.5) * 16 + "px");
    stage.style.setProperty("--vy", (e.clientY / innerHeight - 0.5) * 12 + "px");
  },
  { passive: true }
);
$(".glints").innerHTML = icon("spark").repeat(4);
index = Math.max(
  0,
  roles.findIndex((role) => role.key === location.hash.slice(1))
);
const changeRole = createIllustrations(roles, files, index, showRole);
translate();
changeRole(0);

export { $, $$, files, icon, tr, sch, email, burst, reduced, zh, root, fixedHeight, markSection, syncSky, menu };
