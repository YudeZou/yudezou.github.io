import {
  $,
  $$,
  files,
  icon,
  tr,
  email,
  reduced,
  zh,
  root,
  fixedHeight,
  markSection,
  syncSky,
} from "./home.js";
import projects from "../../data/royale/publications.json";
(() => {
  const section = $("#research"),
    view = $("#viewer");

  const rawIcons = {
    paper: '<path d="M6 2h8l5 5v15H5V2h1Zm8 0v6h5M9 12h6m-6 4h5"/>',
    code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-3-13-4 16"/>',
    world: '<circle cx="12" cy="12" r="9.4"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
    bib: '<path d="M5 11h5v8H3v-6q0-6 6-8M16 11h5v8h-7v-6q0-6 6-8" fill="currentColor" stroke-width="1.5"/>',
    expand: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"/>',
    zoom: '<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5M7 10h6m-3-3v6"/>',
    star: '<path fill="currentColor" stroke="none" d="m12 1 3.5 7L23 9l-5.5 5.3 1.3 7.7-6.8-3.6L5.2 22l1.3-7.7L1 9l7.5-1Z"/>',
    up: '<path d="M12 21V3M5 10l7-7 7 7"/>',
    tick: '<path d="m4 12 5 5L20 6" stroke-width="3.5"/>',
    run: '<circle cx="15" cy="4.2" r="2" fill="currentColor" stroke="none"/><path d="m5 12 3-4 4-1 4 5h4M3 18h5l5-8m-2 4 4 2 2 6"/>',
    arm: '<path d="M3 21h13M5 21v-3h9v3m-6-3 1-7m3 7 1-8m-3-4 6-2 2 4-5 2M19 6l2 1m-2 5-1-2 2-2 2 1"/><circle cx="10" cy="8.5" r="2.7"/>',
    brain:
      '<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m7 15 3.5-7.4m6.5 7.4-3.5-7.4M8 18h8"/>',
    cup: '<path d="M7 4H2v2q0 6 6 6m9-8h5v2q0 6-6 6M7 21h10m-5-6v6M6 3h12c0 8-2 12-6 12S6 11 6 3Z"/>',
    crown: '<path d="M3 6l5 4 4-7 4 7 5-4-2 12H5ZM6 21h12"/>',
  };
  const ico = (k) =>
    rawIcons[k] ? `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${rawIcons[k]}</svg>` : icon(k);
  const art = (key, c = "") => `<img alt="" class="${c}" draggable="false" loading="lazy" fetchpriority="low" src="${files[key]}">`;
  const out = (url, name, cls = "") =>
    `<a href="${url}" target="_blank" rel="noopener" class="${cls}">${name}</a>`;

  const bibtex = (i) => projects[i].bib;
  function byline(p) {
    const line = p.author
      .split(/(, and |, | and )/)
      .map((part, index) => {
        if (index % 2) return part;
        const name = part.replace(/[*†‡]/g, ""),
          mark = part.slice(name.length);
        return `<span${name === "Yude Zou" ? ' class="me"' : ""}>${name}${
          mark ? "<sup>" + mark + "</sup>" : ""
        }</span>`;
      })
      .join("")
      .replace(/<\/span>,/g, ",</span>");
    return `<p class="byline">${line}</p>`;
  }
  function buttons(p, i) {
    const link = out(p.pdf, ico("paper") + "PDF", "paper");
    const code = p.code ? out(p.code, ico("code") + tr("Code", "代码"), "code") : "";
    let resource = out(p.href, ico("world") + tr("Project", "项目页"), "project");
    if (p.href === p.abstract || p.useAbstract)
      resource = out(p.abstract, ico("world") + "alphaXiv", "abstract");
    if (p.name === "PICA-WAM")
      resource = out(
        "https://huggingface.co/xdzouyd/PICA-WAM",
        ico("world") + tr("Model", "模型"),
        "project"
      );
    return `<div class="buttons">${link}${code}${resource}<button data-action="cite" data-index="${i}" title="${tr(
      "Copy BibTeX",
      "复制 BibTeX"
    )}">${ico(
      "bib"
    )}BibTeX<span class="citation-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 13l5 5L20 6"/></svg>${tr(
      "COPIED",
      "已复制"
    )}</span></div>`;
  }
  function figure(p, i) {
    const label = p.name + " " + tr("overview", "概览图");
    return `<div class="visual">
  <div class="frame" data-image="${i}">
   <button class="zoombtn" data-action="photo" aria-label="${tr(
     "Enlarge",
     "放大"
   )} ${label}" data-index="${i}"><img class="teaser" loading="${i === 0 ? 'eager' : 'lazy'}" fetchpriority="high" alt="${label}" src="${
      files["teaser" + i]
    }" width="${p.width}" height="${p.height}" draggable="false"></button>
   <button class="scalePic" data-action="photo" data-index="${i}" aria-label="${tr("Full image", "原图")} · ${
      p.name
    }">${ico("expand")}</button>
  </div>
 </div>`;
  }
  function entry(p, i) {
    const linkedTitle = out(p.href, p.title.replace(p.name, `<strong>${p.name}</strong>`));
    const [main, early] = p.badges;
    const venueClass = main.startsWith("arXiv ") ? "conf preprint" : "conf";
    const labels =
      `<span class="${venueClass}">${main.replace(" Highlight", "")}</span>` +
      (main.includes("Highlight") ? `<span class="goldtag">${ico("star")}Highlight</span>` : "") +
      (early ? out("https://arxiv.org/pdf/2409.02920", ico("cup") + early, "early") : "");
    return `<article id="${paperKey(p)}" class="publication step p${i}${
      i % 2 ? " even" : ""
    }" aria-labelledby="paper-${i}" data-id="${i}">
  ${figure(p, i)}
  <div class="node" aria-hidden="true">${art("league" + i, "league")}</div>
  <div class="paperCopy">
   <div class="labels">${labels}${shareButton(p, i)}</div>
   <h3 class="paperTitle" id="paper-${i}">${linkedTitle}</h3>
   ${byline(p)}
   ${buttons(p, i)}
  </div>
 </article>`;
  }
  function topLine() {
    return `<div class="pubHeading road"><span></span>${art("blueCrown", "crownArt")}<h2 id="topTitle">${tr(
      "Research",
      "研究"
    )}</h2><span></span></div>`;
  }
  function content() {
    return `<div class="path"><div id="rail" aria-hidden="true"><div></div></div>${projects
      .map(entry)
      .join("")}</div>`;
  }
  const policy = "https://supercell.com/en/fan-content-policy/";
  function ftIcon(k) {
    const shape = {
      lang: '<path d="M2 5h12M8 2v3M5 8q2 6 7 8m0-11q-2 8-10 13m10 3 5-12 5 12m-8-4h6"/>',
      moon: '<path d="M20.9 14a9.1 9.1 0 0 1-11-11A9.1 9.1 0 1 0 21 14Z"/><path d="M17 3v5m-2.5-2.5h5"/>',
      sun: '<circle cx="12" cy="12" r="4.3"/><path d="M12 2v2m7 1-1.4 1.4M20 12h2m-3 7-1.4-1.4M12 20v2M5 19l1.4-1.4M4 12H2m3-7 1.4 1.4"/>',
      up: '<path stroke-width="2.6" d="M12 20V4M4.5 11.5 12 4l7.5 7.5"/>',
      mail: '<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 8 6.5q1 .7 2 0L21 6"/>',
      out: '<path d="M5 19 19 5M5 5h14v14"/>',
      spark:
        '<path d="M12 0C10 8 9 10 0 12c9 2 10 3 12 12 2-9 3-10 12-12C15 10 14 8 12 0Z" fill="currentColor" stroke="none"/>',
    };
    if (k === "git")
      return '<svg class="ft-ico" width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.42-1.305.762-1.605-2.665-.3-5.467-1.332-5.467-5.93 0-1.31.465-2.38 1.235-3.22-.123-.303-.535-1.524.117-3.176 0 0 1.01-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.29-1.23 3.29-1.23.657 1.653.243 2.874.12 3.176.77.84 1.234 1.91 1.234 3.22 0 4.61-2.807 5.625-5.48 5.92.42.36.81 1.104.81 2.22 0 1.605-.015 2.895-.015 3.285 0 .315.21.69.825.57C20.565 22.092 24 17.596 24 12.297c0-6.627-5.373-12-12-12"/></svg>';
    return `<svg viewBox="0 0 24 24" class="ft-ico" aria-hidden="true">${shape[k]}</svg>`;
  }
  function ftSky() {
    const castle = `<path d="M0 180v-31h16v-11h9v6h8v-6h8v6h8v-6h8v-33h-4V89h7v7h7v-7h7v7h7v-7h7v16h-4v28h18V81h-5V64h9v8h7v-8h9v8h7v-8h9v17h-5v52h18v-31h-4V86h7v7h7v-7h7v7h7v-7h7v16h-4v38h14v-6h7v6h7v-6h7v6h7v-6h7v16h14v30Z"/><path d="M116 75V17h3v4c12 4 22-2 39 2l-8 8 7 9c-18-6-26 3-38-1v36Z"/>`;
    return `<div class="ft-sky" aria-hidden="true">
  <i class="ft-sun"></i>
  <svg class="ft-cloud ft-high" viewBox="0 0 1440 210" preserveAspectRatio="none"><path d="M0 45Q47 25 83 61Q145 50 164 94Q205 71 237 110Q308 88 337 127Q396 100 455 144L706 155Q752 106 809 122Q820 80 891 85Q911 45 965 63Q1020 -3 1082 42Q1140 23 1150 65Q1219 26 1250 91Q1270 51 1327 65Q1351 0 1440 13V210H0Z"/></svg>
  <svg class="ft-castle" viewBox="0 0 250 180">${castle}</svg>
  <svg class="ft-cloud ft-mid" viewBox="0 0 1440 210" preserveAspectRatio="none"><path d="M0 55Q65 30 104 85Q142 71 177 104Q200 106 216 133Q269 107 299 146Q328 99 397 132Q422 90 467 123Q488 114 506 141Q569 104 613 157Q673 138 721 159Q742 119 807 127Q872 62 943 111Q980 66 1042 88Q1086 62 1126 110Q1162 81 1198 112Q1214 77 1255 91Q1284 22 1358 49Q1401 10 1440 18V210H0Z"/></svg>
  <svg class="ft-cloud ft-low" viewBox="0 0 1440 150" preserveAspectRatio="none"><path d="M0 43Q40 20 92 56Q125 50 149 77Q188 48 243 81Q287 60 315 88Q360 52 405 86Q438 81 459 99Q506 73 551 86Q588 40 641 56Q705 5 794 61Q833 47 887 82Q924 41 982 65Q1030 45 1062 76Q1112 27 1164 58Q1223 -6 1295 39Q1313 18 1356 30Q1405 0 1440 19V150H0Z"/></svg>
 </div>`;
  }
  function ftMarkup(kind, { cn, night, images }) {
    const t = (en, zh) => (cn ? zh : en),
      ico = ftIcon;
    const label = t("Back to top", "回到顶部"),
      year = new Date().getFullYear();
    const img = (k, cls) => `<img alt="" draggable="false" class="${cls}" loading="lazy" fetchpriority="low" src="${images[k]}">`;
    const home = `<button class="ft-home" data-action="home" aria-label="${label}" title="${label}">${ico(
      "up"
    )}<span>${label}</span></button>`;
    const github = `<a class="ft-git" href="https://github.com/YudeZou" target="_blank" rel="noopener noreferrer">${ico(
      "git"
    )}GitHub</a>`;
    const contact = (caption) =>
      `<button class="ft-email" data-open="email" title="${email}">${ico("mail")}${caption}</button>`;
    const who = `<small class="ft-by">© ${year} Yude Zou</small>`;
    const controls = `<div class="ft-tools">
  <button data-action="credits">${t("Credits", "素材与来源")}</button>
  <i></i><button data-action="language">${ico("lang")}${t("中文", "EN")}</button>
  <button data-action="theme" aria-label="${t("Switch theme", "切换主题")}" title="${t(
      "Switch theme",
      "切换主题"
    )}">${ico(night ? "sun" : "moon")}</button>
 </div>`;
    const notice = `<p class="ft-policy">${t(
      "Unofficial preview. Not endorsed by Supercell.",
      "非官方预览，未经 Supercell 背书。"
    )} <a href="${policy}" target="_blank" rel="noopener noreferrer">${t(
      "Fan Content Policy",
      "粉丝内容政策"
    )}</a></p>`;
    const last = `<div class="ft-fine">${who}${controls}${notice}</div>`;
    const a = () => `<div class="ft-frame">
   <div class="ft-main">
    <div class="ft-sign">${img("raccoon", "ft-seal")}<strong>${t("Yude Zou", "邹誉德")}</strong></div>
    <div class="ft-links">${contact(email)}${github}</div>${home}
   </div>
   ${last}
  </div>`;
    const b = () => `<div class="ft-frame">
  <div class="ft-main">
   <button class="ft-victory" data-action="celebrate" title="${t("Celebrate", "撒花")}" aria-label="${t(
      "Good game! Celebrate",
      "打得不错！点击撒花"
    )}">
    <span aria-hidden="true" class="ft-orbit">${ico("spark").repeat(4)}</span>
    <span class="ft-crowns">${img("blueCrown", "ft-crown").repeat(3)}</span>
    <span class="ft-flag"><i></i><strong>${t("Good game!", "打得不错！")}</strong><i></i></span>
   </button>
   <div class="ft-links">${contact(t("Say hi", "联系我"))}${github}${home}</div>
  </div>${last}
 </div>`;
    const c = () => `${ftSky()}<div class="ft-frame">
  <div class="ft-main">
   <div class="ft-letter"><strong>${t("Stay in touch", "保持联系")}<em>!</em></strong>
    <div class="ft-links">${contact(email)}${github}</div>
   </div>
   <svg class="ft-trail" aria-hidden="true" viewBox="0 0 400 134" fill="none"><path d="M6 109C100 142 211 29 176 18C135 6 136 135 256 96Q336 69 389 15" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="5 10"/></svg>
   <button class="ft-flight" data-action="home" aria-label="${label}" title="${label}">
    ${img("balloon", "ft-balloon")}
    <span>${ico("up")}${label}</span>
   </button>
  </div>${last}
 </div>`;
    return `<footer id="footer" class="ft" lang="${t(
      "en",
      "zh-CN"
    )}" data-variant="${kind}"><div class="ft-scene">${{ A: a, B: b, C: c }[kind]()}</div></footer>`;
  }
  let crowned = false,
    crownWatch = null,
    crownTimer;
  function lightCrowns(button) {
    const el = button?.querySelector(".ft-crowns");
    if (
      !el ||
      el.classList.contains("lighting") ||
      button.closest(".ft-scene").querySelector(".ft-particles")
    )
      return;
    crowned = true;
    crownWatch?.disconnect();
    clearTimeout(crownTimer);
    el.classList.remove("pending");
    if (reduced()) {
      ftCheer(button);
      return;
    }
    el.classList.add("lighting");
    crownTimer = setTimeout(() => {
      if (!button.isConnected) return;
      ftCheer(button);
      crownTimer = setTimeout(() => el.classList.remove("lighting"), 976);
    }, 1008);
  }
  function watchCrowns() {
    crownWatch?.disconnect();
    const victory = $(".ft-victory"),
      crowns = victory?.querySelector(".ft-crowns");
    if (!crowns) return;
    crowns.classList.remove("pending");
    if (crowned || !("IntersectionObserver" in window) || reduced()) return;
    crowns.classList.add("pending");
    crownWatch = new IntersectionObserver(
      (entries) => {
        if (!crowned && victory.isConnected && entries.some((e) => e.intersectionRatio >= 0.74)) {
          lightCrowns(victory);
        }
      },
      { threshold: [0.74] }
    );
    crownWatch.observe(victory);
  }
  matchMedia("(prefers-reduced-motion:reduce)").addEventListener("change", watchCrowns);
  // Replay the crowns when the collector reaches the footer, without scrolling away from Misc.
  $("#misc").addEventListener("stamps-complete", () => {
    crowned = false;
    watchCrowns();
  });
  function ftCheer(button) {
    const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const scene = button.closest(".ft-scene");
    if (scene.querySelector(".ft-particles")) return;
    const el = document.createElement("span");
    el.className = "ft-particles";
    el.setAttribute("aria-hidden", "true");
    scene.append(el);
    if (reduced) {
      el.classList.add("ft-glow");
      setTimeout(() => el.remove(), 600);
      return;
    }
    const colors = ["#fff5b1", "#ffc12b", "#fff", "#63ecff", "#ff7e85"];
    for (let i = 0; i < 48; i++) {
      const s = document.createElement("i");
      el.append(s);
      const x = (i % 2 ? 1 : -1) * (1 + Math.random() * 18),
        y = 1.6 + Math.random() * 4.5;
      s.style.backgroundColor = colors[i % 5];
      s.animate(
        [
          { transform: "translate(0,0)", opacity: 0 },
          { offset: 0.2, opacity: 1 },
          { offset: 0.46, transform: `translate(${x * 0.72}em,${-y}em) rotate(192deg)`, opacity: 1 },
          { transform: `translate(${x}em,${y * 1.85}em) rotate(440deg)`, opacity: 0 },
        ],
        { duration: 1152 + Math.random() * 640, delay: i * 3.2, easing: "ease-out", fill: "both" }
      );
    }
    setTimeout(() => el.remove(), 2080);
  }

  function bottom() {
    return ftMarkup($("#after").dataset.key, {
      cn: zh,
      night: root.classList.contains("dark"),
      images: files,
    });
  }
  function footJump(smooth = false) {
    const y = document.documentElement.scrollHeight;
    window.scrollTo({ top: y, behavior: smooth && !reduced() ? "smooth" : "instant" });
    schedule();
  }
  window.royalFooter = {
    jump: footJump,
    open(key) {
      if (!"ABC".split("").includes(key)) return;
      const el = $("#after");
      el.dataset.key = key;
      el.innerHTML = bottom();
      updateMode();
      footJump();
    },
  };
  if (window === parent && location.hash === "#footer") {
    window.addEventListener(
      "load",
      async () => {
        await document.fonts.ready;
        requestAnimationFrame(() => footJump());
      },
      { once: true }
    );
  }

  function credits() {
    const kit = "https://fankit.supercell.com/d/BmehSDJrZNff/game-assets-1?q=";
    return `<div class="sourcebody">
 <p>${tr("Publication list and figures from", "论文列表和图片来自")} ${out(
      "https://yudezou.github.io/#publications",
      "Yude Zou"
    )}.</p>
 <ul>${projects.map((p) => `<li>${out(p.href, p.name)} · ${out(p.pdf, "arXiv PDF")}</li>`).join("")}</ul>
 <p>${out("https://www.alphaxiv.org/abs/2504.13059", "RoboTwin · Fig. 1")} · ${out(
      "https://github.com/RoboTwin-Platform/RoboTwin/tree/RoboTwin-1.0",
      "RoboTwin 1.0"
    )}</p>
 <p>InfBaGel, Agent2World, Text2World · ${out(
   "https://creativecommons.org/licenses/by-sa/4.0/",
   "CC BY-SA 4.0"
 )}</p>
 <p>${out(
   "https://github.com/smlbiobot/cr-ui/blob/85854633524d82b0477b862793b05901f6edea9c/ui_out.trim/ui_sprite_1080.png",
   "TV Royale · smlbiobot/cr-ui"
 )}</p><p>Education · ${out("https://www.szu.edu.cn/xxgk/sdbs.htm", "Shenzhen University")} · ${out(
      "https://vi.sjtu.edu.cn/index.php/articles/bulletin/13",
      "Shanghai Jiao Tong University"
    )}</p><p>${out(
      "https://github.com/smlbiobot/cr-ui/blob/85854633524d82b0477b862793b05901f6edea9c/ui_out.trim/ui_sprite_0247.png",
      "Trophy · smlbiobot/cr-ui"
    )}</p><p>Honors · ${out("https://yudezou.github.io/#honors", "Yude Zou")} · smlbiobot/cr-ui · ${out(
      "https://github.com/smlbiobot/cr-ui/blob/85854633524d82b0477b862793b05901f6edea9c/ui_out.trim/ui_sprite_1101.png",
      "Crown"
    )} · ${out(
      "https://github.com/smlbiobot/cr-ui/blob/85854633524d82b0477b862793b05901f6edea9c/ui_out.trim/ui_sprite_1382.png",
      "Star"
    )} · ${out(kit + "chest", "Giant Chest · Supercell Fan Kit")}</p><p>Projects · ${out(
      "https://yudezou.github.io/#projects",
      "Yude Zou"
    )} · ${out("https://mp.weixin.qq.com/s/W5pMIOqsG8DTEdR6mYTlRQ", "Kaiwu AI")} · ${out(
      "https://mp.weixin.qq.com/s/t8Z0j3rk0tmrz0ERPjmtUw",
      "Materia Medica Drugstore"
    )} · smlbiobot/cr-ui · ${out(
      "https://github.com/smlbiobot/cr-ui/blob/85854633524d82b0477b862793b05901f6edea9c/ui_out.trim/ui_sprite_0596.png",
      "cards"
    )} · ${out(
      "https://github.com/smlbiobot/cr-ui/blob/85854633524d82b0477b862793b05901f6edea9c/ui_out.trim/ui_sprite_0332.png",
      "swords"
    )} · ${out(
      "https://github.com/smlbiobot/cr-ui/blob/85854633524d82b0477b862793b05901f6edea9c/ui_out.trim/ui_sprite_0526.png",
      "trophy"
    )}</p><p>Misc. · ${out("https://yudezou.github.io/#misc", "Yude Zou")} · Supercell Fan Kit · ${out(
      kit + "guitar",
      "Night Witch"
    )} · ${out(kit + "laugh", "King")} · ${out(kit + "pixel", "Pixel King")} · ${out(
      kit + "emote%20basketball",
      "Bowler"
    )} · ${out("https://deckai.app/wiki/emotes", tr("Emote animations · DeckAI", "表情动图 · DeckAI"))}</p><p>Supercell Fan Kit · ${out(kit + "scroll", "Task Scroll")} · ${out(
      kit + "balloon",
      "Balloon"
    )} · ${out(kit + "crown", "Blue Crown 1")} · ${out(
      kit + "league",
      "League 01–07 &amp; KingLeague 5"
    )} · ${out("https://store.supercell.com/clashroyale", "Supercell Store")}</p>
 <p>Player Profile · ${out("https://scholar.google.com/citations?user=9x4sJm8AAAAJ", "Google Scholar")} · ${out(
   "https://github.com/smlbiobot/cr-ui/blob/85854633524d82b0477b862793b05901f6edea9c/ui_out.trim/ui_sprite_0225.png",
   "Elixir · smlbiobot/cr-ui"
 )}</p>
 <p>Supercell Fan Kit · ${out(kit + "badge", "Profile badges")} · ${out(kit + "badge_years_played", "Years Played")} · ${out(
   kit + "battle%20banner", "Battle banners"
 )}</p>
 <p>${tr("The scrolling progress line is drawn with CSS.", "滚动进度线使用 CSS 绘制。")}</p>
 </div>`;
  }

  const area = section;
  const divider = $("#readingLine");
  let notifyTimer,
    priorFocus,
    opened = null,
    scheduled = false;
  const fraction = (v) => Math.min(1, Math.max(0, v));
  window.insideResearch = () =>
    $("section#news").getBoundingClientRect().top < innerHeight * 0.55 ||
    !!document.activeElement.closest("#news");
  function progress() {
    scheduled = false;
    const inset = fixedHeight();
    markSection(inset);
    const range = root.scrollHeight - innerHeight;
    const reading = range > 0 && scrollY >= range - 1 ? 1 : fraction(scrollY / Math.max(range, 1));
    divider.firstElementChild.style.transform = "scaleX(" + reading + ")";
    const elixir = String(Math.floor(reading * 10));
    if (divider.getAttribute("aria-valuenow") !== elixir) {
      divider.setAttribute("aria-valuenow", elixir);
      divider.querySelector("b").textContent = elixir;
    }
    const nodes = $$(".node"),
      path = $(".path").getBoundingClientRect();
    const centres = nodes.map((b) => {
      const r = b.getBoundingClientRect();
      return r.top + r.height * 0.5;
    });
    const y0 = centres[0],
      y1 = centres.at(-1),
      rail = $("#rail");
    const y = reading >= 0.999 ? Math.max(y1, innerHeight * 0.72) : innerHeight * 0.72;
    rail.style.top = y0 - path.top + "px";
    rail.style.height = y1 - y0 + "px";
    rail.firstChild.style.transform = "scaleY(" + fraction((y - y0) / (y1 - y0 || 1)) + ")";
    nodes.forEach((el, i) => el.classList.toggle("earned", centres[i] <= y + 12));
  }
  function schedule() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(progress);
    }
  }
  function render() {
    section.innerHTML = `<div class="pubwrap">${topLine()}${content()}</div>`;
    divider.setAttribute("aria-label", tr("Reading progress", "阅读进度"));
    $("#after").innerHTML = bottom();
    updateMode();
    watchCrowns();
    schedule();
  }
  function updateMode() {
    const b = $('#after [data-action="theme"]');
    if (b) b.innerHTML = ftIcon(root.classList.contains("dark") ? "sun" : "moon");
    syncSky();
  }
  function toast(t) {
    const b = $("#success");
    b.textContent = t;
    b.classList.add("shown");
    clearTimeout(notifyTimer);
    notifyTimer = setTimeout(() => b.classList.remove("shown"), 1800);
  }
  const paperKey = (p) =>
    "paper-" +
    p.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  function paperURL(p) {
    const u = new URL(location.href);
    u.search = "";
    u.hash = paperKey(p);
    return u.href;
  }
  function shareButton(p, i) {
    const label = tr("Copy link to ", "复制论文直链 · ") + p.name;
    return `<button type="button" class="copy-anchor" data-action="share" data-index="${i}" title="${label}" aria-label="${label}">
 <svg class="ico chain" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13.7a4.5 4.5 0 0 0 6.4 0l3.8-3.8a4.5 4.5 0 1 0-6.4-6.4l-2.1 2.1M14 10.3a4.5 4.5 0 0 0-6.4 0l-3.8 3.8a4.5 4.5 0 1 0 6.4 6.4l2.1-2.1"/></svg>${ico(
   "tick"
 ).replace('class="ico"', 'class="ico checked"')}</button>`;
  }
  async function writePaperText(value, button) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      const area = document.createElement("textarea");
      area.value = value;
      area.readOnly = true;
      area.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;opacity:.001;font-size:16px";
      document.body.append(area);
      try {
        area.select();
        area.setSelectionRange(0, value.length);
        return !!document.execCommand("copy");
      } catch {
        return false;
      } finally {
        area.remove();
        if (button.isConnected) button.focus({ preventScroll: true });
      }
    }
  }
  const feedbackTimers = new WeakMap();
  async function copyPaper(i, button, link = false) {
    const paper = projects[i];
    const text = link ? paperURL(paper) : bibtex(i);
    const ok = await writePaperText(text, button);
    if (!button.isConnected) return;
    clearTimeout(feedbackTimers.get(button));
    button.classList.remove("saved");
    if (!ok) {
      popup(link ? "share" : "cite", i);
      return;
    }
    if (link) toast(paper.name + " · " + tr("Link copied", "已复制论文直链"));
    else {
      const status = $("#citationStatus");
      status.textContent = paper.name + " · " + tr("BibTeX copied", "已复制 BibTeX");
    }
    void button.offsetWidth;
    button.classList.add("saved");
    feedbackTimers.set(
      button,
      setTimeout(() => {
        button.classList.remove("saved");
        if (!link && $("#citationStatus").textContent.startsWith(paper.name + " · "))
          $("#citationStatus").textContent = "";
      }, 1750)
    );
  }
  function followPaperHash() {
    const id = location.hash.slice(1);
    if (!id.startsWith("paper-")) return;
    const i = projects.findIndex((p, n) => paperKey(p) === id || "paper-" + n === id);
    if (i < 0) return;
    requestAnimationFrame(() => {
      if (location.hash.slice(1) === id) window.royalNews?.jump(i, true);
    });
  }
  window.addEventListener("hashchange", followPaperHash);
  window.addEventListener("load", () => document.fonts.ready.then(followPaperHash), { once: true });
  const robs = [
    ["Overview", "项目总览"],
    ["Figure 1", "论文首图"],
    ["Sim to real", "仿真与真机"],
  ];
  function popup(kind, i = 0, tab = 0) {
    if (!view.open) priorFocus = document.activeElement;
    const name = kind === "credits" ? tr("Credits", "素材与来源") : projects[i].name;
    const set = kind === "photo" && projects[i]?.name === "RoboTwin" ? robs : [];
    const content =
      kind === "credits"
        ? credits()
        : kind === "share"
        ? `<textarea readonly class="bibtext" aria-label="${tr("Copy link", "复制直链")}"></textarea>`
        : kind === "cite"
        ? `<textarea readonly class="bibtext" aria-label="BibTeX">${bibtex(i)}</textarea>`
        : `<button class="fullfig" data-action="magnify" aria-label="${tr(
            "Toggle zoom",
            "切换放大"
          )}"><img alt="${name}" fetchpriority="high" src="${
            files[tab === 0 ? "teaser" + i : tab === 1 ? "scheme" : "sim"]
          }"></button>`;
    opened = { kind, i, tab };
    view.dataset.kind = kind;
    view.innerHTML = `<div class="window"><div class="bar"><strong>${name}</strong><button data-action="exit" aria-label="${tr(
      "Close",
      "关闭"
    )}">${ico("close")}</button></div>
 ${
   set.length
     ? `<div class="viewTabs">${set
         .map(
           (p, j) =>
             `<button data-index="${j}" data-action="change" aria-pressed="${j === tab}">${tr(...p)}</button>`
         )
         .join("")}</div>`
     : ""
 }
 <div class="mediaBox">${content}</div></div>`;
    if (!view.open) view.showModal();
    view.setAttribute("aria-label", name);
    if (kind === "share") {
      const box = $(".bibtext");
      box.value = paperURL(projects[i]);
      box.select();
    }
    if (kind === "cite") $(".bibtext").select();
  }
  function go(to = "research", smooth = false) {
    let t =
      to === "home"
        ? $("#site")
        : to === "news"
        ? $("#news")
        : to === "projects"
        ? $("#projects")
        : to === "education"
        ? $("#education")
        : to === "honors"
        ? $("#honors")
        : to === "misc"
        ? $("#misc")
        : section;
    if (typeof to === "number") {
      t = $('.publication[data-id="' + to + '"]');
    }
    const y =
      to === "home"
        ? 0
        : Math.round(
            t.getBoundingClientRect().top + scrollY - fixedHeight() - (typeof to === "number" ? 24 : 0)
          );
    window.scrollTo({ top: y, behavior: smooth && !reduced() ? "smooth" : "instant" });
    if (
      to === "research" ||
      to === "news" ||
      to === "projects" ||
      to === "education" ||
      to === "honors" ||
      to === "misc"
    )
      t.focus({ preventScroll: true });
    if (to === "home") $("#site .primary").focus({ preventScroll: true });
    schedule();
  }
  function zoomIn(el, e) {
    const img = el.querySelector("img"),
      r = img.getBoundingClientRect(),
      box = el.parentElement;
    const x = e.detail ? (e.clientX - r.left) / r.width : 0.5,
      y = e.detail ? (e.clientY - r.top) / r.height : 0.5;
    if (el.classList.toggle("large")) {
      box.scrollLeft = x * img.offsetWidth - box.clientWidth / 2;
      box.scrollTop = y * img.offsetHeight - box.clientHeight / 2;
    } else box.scrollLeft = box.scrollTop = 0;
  }
  function clickAction(e) {
    const el = e.target.closest("button[data-action]");
    if (!el) return;
    const n = Number(el.dataset.index || 0);
    switch (el.dataset.action) {
      case "cite":
        copyPaper(n, el);
        break;
      case "share":
        copyPaper(n, el, true);
        break;
      case "photo":
        popup("photo", n);
        break;
      case "credits":
        popup("credits");
        break;
      case "exit":
        view.close();
        break;
      case "magnify":
        zoomIn(el, e);
        break;
      case "change":
        popup(opened.kind, opened.i, n);
        $(".viewTabs [aria-pressed=true]").focus({ preventScroll: true });
        break;
      case "jump":
        go(n, true);
        break;
      case "home":
        go("home", true);
        break;
      case "celebrate":
        lightCrowns(el);
        break;
      case "language":
        $("#lang").click();
        break;
      case "theme":
        $(".skyBtn").click();
        break;
    }
  }
  area.addEventListener("click", clickAction);
  $("#after").addEventListener("click", clickAction);
  view.addEventListener("click", (e) => {
    if (e.target === view) view.close();
    else clickAction(e);
  });
  view.addEventListener("close", () => {
    if (view.open) return;
    view.replaceChildren();
    opened = null;
    if (document.activeElement === document.body) priorFocus?.focus({ preventScroll: true });
    schedule();
  });
  document.addEventListener("keydown", (e) => {
    if (!opened || e.altKey || e.ctrlKey || e.metaKey || !$(".viewTabs")) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      popup(opened.kind, opened.i, (opened.tab + (e.key === "ArrowRight" ? 1 : 2)) % 3);
    }
  });
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("royal-theme", updateMode);
  document.querySelector("#lang").addEventListener("click", () => {
    const foot = $("#after");
    const y = foot.getBoundingClientRect().top,
      focus = foot.contains(document.activeElement) ? document.activeElement.dataset.action : null;
    const keep = y < innerHeight - 2 && document.documentElement.scrollHeight - innerHeight - scrollY < 3;
    render();
    if (keep)
      requestAnimationFrame(() => {
        window.royalFooter.jump();
        if (focus) foot.querySelector('[data-action="' + focus + '"]')?.focus({ preventScroll: true });
      });
  });
  window.deck = {
    go,
    refresh: schedule,
    language: (on) => {
      if (zh !== on) $("#lang").click();
    },
    theme: (on) => {
      if (root.classList.contains("dark") !== on) $(".skyBtn").click();
    },
    gotoPaper: (i) => go(i, true),
  };
  render();
  const observer = new ResizeObserver(schedule);
  observer.observe(area);
  observer.observe($("#site"));
  observer.observe($("#news"));
  observer.observe($("#projects"));
  observer.observe($("#education"));
  observer.observe($("#honors"));
  observer.observe($("#misc"));
  document.fonts.ready.then(() => {
    if (["#research", "#publications"].includes(location.hash)) go("research");
    else schedule();
  });
})();
