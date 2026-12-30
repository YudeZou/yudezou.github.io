import { $, files, zh } from "./home.js";
import awardRecords from "../../data/royale/honors.json";

function mountTreasury(host, { cn, files, state }) {
  const t = (en, zh) => (cn ? zh : en);
  const m = { selected: state?.selected ?? 0 };
  const art = (id, cls = "") => `<img class="h-art ${cls}" loading="lazy" fetchpriority="low" src="${files[id]}" alt="" draggable="false">`;
  const chest =
    () => `<span class="h-light-layer behind"><span class="h-beams"></span><span class="h-halo"></span></span>
  <span class="h-floating">${art(
    awardRecords[m.selected].image
  )}<span class="h-sparks"><i></i><i></i><i></i><i></i><i></i><i></i></span></span>
  ${art("hrClosed", "h-lid")}${art(
      "hrOpen",
      "h-open"
    )}<span class="h-light-layer"><span class="gold-light"><i style="--x:-5.5em;--t:-2.2s;--h:7.6em"></i><i style="--x:-8.2em;--t:-0.9s;--h:7.1em"></i><i style="--x:-3.3em;--t:-1.7s;--h:9.8em"></i><i style="--x:5.8em;--t:-1.5s;--h:13.5em"></i><i style="--x:-7.2em;--t:-0.3s;--h:11.7em"></i><i style="--x:-7.2em;--t:-1.1s;--h:10.6em"></i><i style="--x:1.8em;--t:-2.3s;--h:13.1em"></i><i style="--x:-6.6em;--t:-4s;--h:12.8em"></i><i style="--x:-5em;--t:-2.5s;--h:10.5em"></i><i style="--x:2em;--t:-3.1s;--h:14.1em"></i><i style="--x:-5.1em;--t:-0.5s;--h:7.2em"></i><i style="--x:4.9em;--t:-2.4s;--h:12.8em"></i><i style="--x:-6.4em;--t:-2.7s;--h:11.5em"></i><i style="--x:-4.6em;--t:-1.7s;--h:14.8em"></i></span><i class="h-glow"></i></span>`;
  host.lang = t("en", "zh-CN");
  host.dataset.mode = "C";
  host.innerHTML = `<div class="h-surface"><div class="h-inner">
  <div class="h-heading"><i></i><h2 id="${host.id}-title">${art("p_trophy", "title-icon prize-icon")}${t(
    "Honors",
    "荣誉"
  )}</h2><i></i></div>
  <div class="h-loot">
   <div class="h-chest" aria-hidden="true">${chest()}</div>
   <div class="h-list" role="group" aria-label="${t("Select an award", "选择奖项")}">
   ${awardRecords
     .map(
       (a, i) => `<button data-choose="${i}" type="button" class="h-pick h-record" aria-pressed="${
         m.selected === i
       }">
     <span class="h-badge">${art(a.image)}</span>
     <span class="h-label"><time datetime="${a.year}">${a.year}</time><strong class="h-name">${t(
         a.name,
         a.cn
       )}</strong></span>
     <span class="h-handle"><svg aria-hidden="true" viewBox="0 0 24 24" class="h-ico"><path d="M9 5l7 7-7 7"/><path d="M5 12l5 5 9-10"/></svg></span>
    </button>`
     )
     .join("")}
   </div>
  </div></div></div>`;
  const picks = [...host.querySelectorAll(".h-pick")];
  function select(i, focus = false) {
    m.selected = i;
    host.querySelector(".h-chest").innerHTML = chest();
    picks.forEach((b, j) => b.setAttribute("aria-pressed", j === i));
    if (focus) picks[i].focus({ preventScroll: true });
  }
  host.onclick = (e) => {
    const item = e.target.closest("[data-choose]");
    if (item) select(Number(item.dataset.choose));
  };
  host.onkeydown = (e) => {
    const item = e.target.closest(".h-pick");
    if (!item || e.ctrlKey || e.altKey || e.metaKey) return;
    const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (!by) return;
    e.preventDefault();
    select((picks.indexOf(item) + by + picks.length) % picks.length, true);
  };
  return m;
}

(() => {
  const host = $("#honors"),
    models = {};
  function show(key) {
    models[key] = mountTreasury(host, { cn: zh, files, state: models[key] });
    window.deck.refresh();
  }
  function jump(smooth = false) {
    window.deck.go("honors", smooth);
  }
  show(host.dataset.mode);
  $("#toHonors").addEventListener("click", () => jump(true));
  $("#lang").addEventListener("click", () => show(host.dataset.mode));
  window.royalHonors = {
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
  if (window === parent && location.hash === "#honors") {
    document.fonts.ready.then(() => jump());
  }
})();
