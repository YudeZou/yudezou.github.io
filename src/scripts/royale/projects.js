import { $, files, zh } from "./home.js";
import workRecords from "../../data/royale/projects.json";

function mountProjects(host, key, { cn, files }) {
  const t = (en, zh) => (cn ? zh : en);
  const locales = [
    {
      title: "腾讯开悟 AI：多智能体强化学习游戏 AI",
      date: "2023 年 12 月",
      role: "项目负责人",
      description: "在腾讯开悟 AI 全国公开赛中，半决赛排名 <b>4/172</b>，决赛排名 <b>5/8</b>。",
    },
    {
      title: "本草药铺：2.5D 角色扮演游戏",
      date: "2023 年 8 月",
      role: "主设计师兼程序员",
      description:
        "获中国大学生计算机设计大赛（4C）<b>优秀作品</b>及<b>全国一等奖</b>，并获全国高校数字艺术设计大赛（NCDA）<b>全国三等奖</b>。",
    },
  ];
  const drawings = {
    out: "M5 19 19 5M6 5h13v13",
    close: "M5 5l14 14M19 5 5 19",
    user: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-1a6 5 0 0 1 6-5h4a6 5 0 0 1 6 5v1",
    group:
      "M13 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM2 21v-1a6 5 0 0 1 6-5h3a6 5 0 0 1 6 5v1M17 5a3.5 3.5 0 0 1 0 6.5m1 3.8q4 .8 4 5.7",
    calendar: "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 10h18M8 2v5m8-5v5",
  };
  const ico = (k) =>
    `<svg class="pr-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${drawings[k]}"/></svg>`;
  const art = (k, cls) => `<img loading="lazy" fetchpriority="low" src="${files[k]}" class="${cls}" alt="" draggable="false">`;
  const heading = `<header class="pr-header">${art(
    { D: "p_cards", E: "p_swords", F: "eduScroll" }[key],
    "pr-emblem"
  )}<h2 id="${host.id}-heading">${t("Projects", "项目")}</h2><i></i></header>`;
  const entries = workRecords.map((record, i) => {
    const e = cn ? locales[i] : record;
    const team = t(record.size + "-person team", record.size + " 人团队");
    const pos = e.title.indexOf(t(":", "：")) + 1;
    const title = `<h3><a href="${
      record.href
    }" target="_blank" rel="noopener noreferrer"><span>${e.title.slice(0, pos)}</span>${e.title.slice(
      pos
    )}${ico("out")}</a></h3>`;
    const date = `<time datetime="${i ? "2023-08" : "2023-12"}">${ico("calendar")}${e.date}</time>`;
    const meta = `<div class="pr-meta">${key === "D" ? date : ""}<span>${ico("user")}${
      e.role
    }</span><span>${ico("group")}${team}</span></div>`;
    const desc = `<p class="pr-description">${e.description.replaceAll("&", "&amp;")}</p>`;
    const alt = i
      ? t("The complete six-panel overview of Materia Medica Drugstore", "本草药铺六幅游戏画面合图")
      : t("Kaiwu AI model architecture and game lineup", "开悟 AI 模型架构和游戏阵容");
    const image = `<button type="button" class="pr-picture" data-figure="${i}" aria-label="${t(
      "View full image",
      "查看完整原图"
    )} · ${e.title}"><img class="pr-original" loading="lazy" src="${
      files["project" + i]
    }" alt="${alt}" width="${i ? 748 : 1610}" height="${i ? 620 : 572}" draggable="false"></button>`;
    const headingDate =
      key === "D" ? "" : `<div class="pr-date">${key === "F" ? art("p_trophy", "pr-pin") : ""}${date}</div>`;
    const content = `<div class="pr-text">${headingDate}${title}${meta}${desc}</div>`;
    return `<article class="pr-project pr-${i}" data-index="${i}">${
      key === "F" ? content + image : image + content
    }</article>`;
  });
  const gallery =
    key === "E"
      ? `<div class="pr-left">${heading}${entries[0]}</div>${entries[1]}`
      : heading + `<div class="pr-list">${entries.join("")}</div>`;
  host.lang = t("en", "zh-CN");
  host.dataset.mode = key;
  host.setAttribute("aria-labelledby", host.id + "-heading");
  host.innerHTML = `<div class="pr-surface"><div class="pr-inner">${gallery}</div></div>`;
  host.onclick = (event) => {
    const button = event.target.closest(".pr-picture");
    if (!button) return;
    const img = button.querySelector("img"),
      modal = document.createElement("dialog");
    modal.className = "pr-viewer";
    modal.setAttribute("aria-label", img.alt);
    modal.innerHTML = `<button type="button" autofocus aria-label="${t("Close", "关闭")}">${ico(
      "close"
    )}</button>`;
    modal.append(img.cloneNode());
    document.body.append(modal);
    modal.onclick = (ev) => {
      if (ev.target === modal || ev.target.closest("button")) modal.close();
    };
    modal.onclose = () => {
      modal.remove();
      if (button.isConnected) button.focus({ preventScroll: true });
    };
    modal.showModal();
  };
  return {};
}

(() => {
  const host = $("#projects"),
    models = {};
  function show(key) {
    models[key] = mountProjects(host, key, { cn: zh, files, state: models[key] });
    window.deck.refresh();
  }
  function jump(smooth = false) {
    window.deck.go("projects", smooth);
  }
  show(host.dataset.mode);
  $("#toProjects").addEventListener("click", () => jump(true));
  $("#lang").addEventListener("click", () => show(host.dataset.mode));
  window.royalProjects = {
    open(key, state) {
      if (state) models[key] = state;
      show(key);
      jump();
    },
    get state() {
      return models[host.dataset.mode];
    },
    jump,
  };
  if (window === parent && location.hash === "#projects") {
    document.fonts.ready.then(() => jump());
  }
})();
