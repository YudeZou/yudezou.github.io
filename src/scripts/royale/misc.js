import { $, files, zh, burst } from "./home.js";
import { enableEmotes } from "./emotes.js";
import interests from "../../data/royale/interests.json";
const stickerArt = [
  `<path d="M16 52V39a32 32 0 0 1 64 0v13H69V38a21 21 0 1 0-42 0v14z" fill="#ffc43a"/>
 <path d="M24 25Q35 4 59 13" stroke="#fff6a0" fill="none" stroke-width="4"/>
 <g transform="rotate(-7 24 60)"><rect x="7" y="42" width="24" height="35" rx="10" fill="#ffad12"/><rect x="22" y="39" width="15" height="41" rx="7" fill="#35436d"/><path d="M13 55v7" stroke="#fff4a4"/></g>
 <g transform="rotate(7 72 60)"><rect x="65" y="42" width="24" height="35" rx="10" fill="#ffad12"/><rect x="59" y="39" width="15" height="41" rx="7" fill="#35436d"/><path d="M82 55v7" stroke="#fff4a4"/></g>
 <path d="M49 50V33l10-2v5l-6 1v13a6 5 0 1 1-4-4" stroke-width="1.6" fill="#f5606c"/>`,
  `<path d="M26 74c-17 4-20 14-7 14 14 0 13-11 30-4s25 1 28-4" fill="none"/>
 <path d="M45 36 70 57 29 82 17 72Z" fill="#f76465"/>
 <path d="m20 70 11 10m-3-16 12 10" fill="none" stroke-width="3"/><path d="m33 63 15-11" stroke="#ffc9a6" stroke-width="4"/>
 <circle cx="63" cy="32" r="24" fill="#abcce3"/><path d="M47 17q-9 12 0 24t23 12" stroke="#e9fbff" fill="none" stroke-width="6"/>
 <path d="m39 27 34 26 9-12-34-26Z" fill="#f2f7fe" stroke-width="3"/>
 <path d="M12 20h11m5-13 3 8M88 68l-6-5" stroke="#ed556b"/>`,
  `<path d="M40 25h17Q76 16 83 41l7 27c3 17-13 22-22 10L58 66H38L28 78C19 90 3 85 6 68l7-27q7-25 27-16Z" fill="#8457d9"/>
 <path d="M40 19h17Q75 10 82 35l6 25c3 17-10 20-19 10L59 59H37L27 70C18 80 5 77 8 60l6-25Q21 10 40 19Z" fill="#cfa3ff"/>
 <path d="M18 39q3-18 15-16h28" stroke="#f9d9ff" stroke-width="4" fill="none"/>
 <path d="M27 32h7v7h7v7h-7v7h-7v-7h-7v-7h7z" fill="#393565" stroke-width="2"/>
 <circle cx="61" cy="45" r="5.4" fill="#ffe346" stroke-width="3"/><circle cx="72" cy="34" r="5.4" fill="#f06980" stroke-width="3"/>`,
  `<circle cx="48" cy="48" r="39" fill="#ff9345"/><path d="M74 19a39 39 0 0 1-53 57Q73 82 74 19Z" fill="#e55c36" stroke="none"/>
 <path d="M24 18q21 9 8 66m35-69Q47 60 80 70M10 42l76 13M51 10q-6 46-1 76" fill="none"/>
 <path d="M16 36q2-8 8-11M38 18l6-2" stroke="#ffd37c" stroke-width="4" fill="none"/>`,
].map(
  (art) =>
    `<svg aria-hidden="true" viewBox="0 0 96 96" class="mi-art" stroke="#192447" stroke-linejoin="round" stroke-linecap="round" stroke-width="4.5">${art}</svg>`
);

function mountMisc(host, key, { cn, files, state }) {
  const t = (en, zh) => (cn ? zh : en);
  const m = {
    track: state?.track ?? 0,
    celebrated: state?.celebrated ?? false,
    stars: [...(state?.stars ?? [])],
    order: [...(state?.order ?? [0, 1, 2, 3])],
  };
  host.dataset.mode = key;
  host.lang = t("en", "zh-CN");
  host.setAttribute("aria-labelledby", host.id + "-title");
  const label = t("Misc.", "兴趣爱好");
  const svg = (path, cls = "") =>
    `<svg class="mi-svg ${cls}" aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>`;
  const out = svg("M5 19 19 5M6 5h13v13", "mi-out");
  const arrow = svg("m9 5 7 7-7 7");
  const star = svg("m12 1.7 3.2 6.5 7.2 1-5.3 5.2 1.3 7.1-6.4-3.3-6.4 3.3 1.3-7.1-5.3-5.2 7.2-1z", "mi-star");
  const symbols = [
    "M3 14v-2a9 9 0 0 1 18 0v2M7 12v8H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zM17 12v8h2a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2z",
    "M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1m-7 8v3m-4 0h8",
    "M9 6.3h6q4.6-.8 5.6 4l1.2 6.4Q21 21 17.6 18L15 15H9l-2.6 3Q3 21 2.2 16.7l1.2-6.4q1-4.8 5.6-4zM6 11h4M8 9v4m7-1.1h.1m2.5-2.1h.1",
    "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0zM5.3 5.3l13.4 13.4m0-13.4L5.3 18.7M12 2.5a9.5 9.5 0 0 0 9.5 9.5m-19 0a9.5 9.5 0 0 1 9.5 9.5",
  ];
  const bars = `<span aria-hidden="true" class="mi-bars"><i></i><i></i><i></i><i></i><i></i></span>`;
  const title = `<h2 id="${host.id}-title">${label}</h2>`;
  const name = (i) => t(key === "C" ? interests[i].short : interests[i].title, interests[i].zh);
  const listing = (i) =>
    `<ul class="mi-items">${interests[i].items
      .map(({ en, zh, url }) => {
        const text = t(en.replace("Icarus", "<em>Icarus</em>"), zh);
        return `<li>${
          url
            ? `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}${out}</a>`
            : `<span>${text}</span>`
        }</li>`;
      })
      .join("")}</ul>`;
  const pic = (src, cls = "") => `<img loading="lazy" fetchpriority="low" src="${files[src]}" class="${cls}" draggable="false" alt="">`;
  const track = (i) => `<article class="mi-track" data-theme="${i}">
   <h3><button class="mi-select" aria-pressed="${i === m.track}" data-track="${i}"><span class="mi-no">0${
    i + 1
  }</span>${name(i)}${bars}</button></h3>
   ${listing(i)}</article>`;
  const vinyl = () => `<div class="mi-head">${bars}${title}${bars}</div>
 <div class="mi-mixer">
  <div class="mi-player" data-theme="${m.track}">
   <i class="mi-pulse" aria-hidden="true"></i>
   <button class="mi-side mi-prev" aria-label="${t(
     "Previous interest",
     "上一类兴趣"
   )}" data-by="-1">${arrow}</button>
   <button class="mi-record" data-by="1" aria-label="${t(
     "Spin the record to the next interest",
     "转动唱片，切换到下一类兴趣"
   )}">
    <span class="mi-vinyl"><i></i></span>
    <span class="mi-label">${svg(symbols[m.track])}</span>
   </button>
   <svg class="mi-arm" viewBox="0 0 106 225" aria-hidden="true">
    <path d="M81 24v97q0 15-13 25l-46 36" fill="none" stroke="#101020" stroke-width="16"/>
    <path d="M81 24v97q0 15-13 25l-46 36" fill="none" stroke="#ce7a29" stroke-width="12"/>
    <path d="M79 24v97q0 13-13 22l-46 36" fill="none" stroke="#ffdd86" stroke-width="8"/>
    <path d="M77 24v97q0 13-13 21l-46 35" fill="none" stroke="#fff6bf" stroke-width="2"/>
    <g stroke="#23142e" stroke-width="3"><circle cx="81" cy="25" r="23" fill="#bd7129"/><circle cx="81" cy="22" r="21" fill="#ffdf83"/><circle cx="81" cy="22" r="10" fill="#5d435d"/>
    <g transform="rotate(-38 27 180)"><rect x="3" y="169" width="49" height="25" rx="5" fill="#a4561d"/><rect x="3" y="164" width="49" height="24" rx="5" fill="#ffcb52"/><path d="M7 172h32" stroke="#fff0a5"/></g></g>
   </svg>
   <button class="mi-side mi-next" aria-label="${t(
     "Next interest",
     "下一类兴趣"
   )}" data-by="1">${arrow}</button>
   <span class="mi-legend" aria-live="polite"><b>01</b> ${name(m.track)}</span>
  </div>
  <div class="mi-playlist">${interests.map((_, i) => track(i)).join("")}</div>
 </div>`;
  const stamp = (i) => `<button class="mi-sticker" data-stamp="${i}" aria-label="${
    t("I like this too · ", "我也喜欢 · ") + name(i)
  }" title="${t("I like this too", "我也喜欢")}" aria-pressed="${m.stars.includes(i)}">
    ${stickerArt[i]}${star}
   </button>`;
  const journal = () => `<div class="mi-book">
  <span class="mi-loops" aria-hidden="true">${"<i></i>".repeat(8)}</span>
  <div class="mi-cap">${title}${pic("raccoon", "mi-seal")}<i class="mi-tape"></i></div>
  <div class="mi-notes">${interests
    .map(
      (_, i) => `<article class="mi-note" data-theme="${i}">
   ${stamp(i)}
   <div class="mi-writing"><h3><span>${name(i)}</span></h3>${listing(i)}</div>
  </article>`
    )
    .join("")}</div>
 </div>`;
  const card = (i) => `<article class="mi-card" data-theme="${i}">
  <div class="mi-cap-art">
   <button class="mi-emote" type="button" data-emote="${i}" aria-label="${t("Play emote · ", "播放表情 · ") + name(i)}">
    ${pic("mood" + i, "mi-mood")}
    <span class="mi-mood mi-animation" aria-hidden="true"><span class="mi-bubble"></span></span>
   </button>
   ${stamp(i)}
  </div>
  <div class="mi-face"><h3>${name(i)}</h3>${listing(i)}</div>
 </article>`;
  const deckView = () => `<div class="mi-deck-head"><h2 id="${host.id}-title">${pic(
    "p_cards",
    "title-icon deck-icon"
  )}${label}</h2>
 <button class="mi-shuffle" title="${t("Shuffle cards", "洗牌")}" aria-label="${t("Shuffle cards", "洗牌")}">
 ${svg("M3 5h2c6 0 8 14 14 14h2m-4-4 4 4-4 3M3 19h2q2.4 0 4-3M15 8q1.8-3 4-3h2m-4-3 4 3-4 4")}
 </button></div>
 <div class="mi-hand">${m.order.map(card).join("")}</div>`;
  host.innerHTML = `<div class="mi-stage"><div class="mi-content">${
    key === "A" ? vinyl() : key === "B" ? journal() : deckView()
  }</div></div>`;
  const q = (s) => host.querySelector(s),
    all = (s) => [...host.querySelectorAll(s)];
  const motion = () => !matchMedia("(prefers-reduced-motion:reduce)").matches;
  function cue(i, spin = true) {
    m.track = i;
    q(".mi-player").dataset.theme = i;
    q(".mi-legend").innerHTML = `<b>0${i + 1}</b> ${name(i)}`;
    q(".mi-label").innerHTML = svg(symbols[i]);
    all(".mi-select").forEach((b, j) => b.setAttribute("aria-pressed", i === j));
    if (spin && motion()) {
      q(".mi-vinyl").animate([{ transform: "rotate(-190deg)" }, { transform: "rotate(0deg)" }], {
        duration: 640,
        easing: "ease-out",
      });
      q(".mi-arm").animate(
        [
          { transform: "rotate(0)" },
          { transform: "rotate(-12deg)", offset: 0.35 },
          { transform: "rotate(0)" },
        ],
        { duration: 420, easing: "ease-out" }
      );
      q(".mi-label").animate(
        [{ transform: "scale(.67)" }, { transform: "scale(1.11)" }, { transform: "none" }],
        { duration: 350 }
      );
    }
  }
  if (key === "A") cue(m.track, false);
  const shuffle = () => {
    const hand = q(".mi-hand"),
      cards = all(".mi-card");
    const old = new Map(cards.map((el) => [el, el.getBoundingClientRect()]));
    const next = [...m.order];
    for (let j = next.length - 1; j > 0; j--) {
      const i = Math.floor(Math.random() * j);
      [next[j], next[i]] = [next[i], next[j]];
    }
    m.order = next;
    m.order.forEach((i) => hand.append(cards.find((c) => Number(c.dataset.theme) === i)));
    if (motion())
      for (const c of cards) {
        const rect = c.getBoundingClientRect(),
          r = old.get(c);
        c.getAnimations().forEach((a) => a.cancel());
        c.animate(
          [
            { transform: `translate(${r.x - rect.x}px,${r.y - rect.y}px)` },
            { transform: "scale(.88) rotate(-4deg)", offset: 0.72 },
            { transform: "none" },
          ],
          { duration: 470, easing: "cubic-bezier(.2,.65,.33,1)" }
        );
      }
  };
  function collect(btn, i) {
    const cap = btn.closest(".mi-cap-art");
    cap.querySelector(".stamp-reaction")?.remove();
    if (!m.stars.includes(i)) return;
    const bubble = document.createElement("span");
    bubble.className = "stamp-reaction";
    bubble.setAttribute("aria-hidden", "true");
    bubble.innerHTML = pic("mood" + i, "stamp-face");
    cap.append(bubble);
    setTimeout(() => bubble.remove(), 1400);
    if (m.celebrated || m.stars.length !== interests.length) return;
    m.celebrated = true;
    host.dispatchEvent(new Event("stamps-complete"));
    const reward = document.createElement("div");
    reward.className = "stamp-reward";
    reward.setAttribute("role", "status");
    reward.innerHTML = pic("blueCrown", "stamp-crown") + t("All four stamps!", "集齐四枚印章！") + star;
    document.body.append(reward);
    const rect = reward.getBoundingClientRect();
    burst(rect.left, rect.bottom, 20);
    burst(rect.right, rect.bottom, 20);
    setTimeout(() => reward.remove(), 2900);
  }
  host.onclick = (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.hasAttribute("data-by")) cue((m.track + Number(btn.dataset.by) + 4) % 4);
    if (btn.hasAttribute("data-track")) cue(Number(btn.dataset.track));
    if (btn.hasAttribute("data-stamp")) {
      const i = Number(btn.dataset.stamp);
      m.stars = m.stars.includes(i) ? m.stars.filter((n) => n !== i) : [...m.stars, i];
      btn.setAttribute("aria-pressed", m.stars.includes(i));
      if (key === "C") collect(btn, i);
    }
    if (btn.matches(".mi-shuffle")) shuffle();
  };
  host.onkeydown = (e) => {
    if (key !== "A" || !e.target.closest("button") || e.ctrlKey || e.altKey || e.metaKey) return;
    const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (!by) return;
    e.preventDefault();
    cue((m.track + by + 4) % 4);
    if (e.target.matches(".mi-select")) all(".mi-select")[m.track].focus({ preventScroll: true });
  };
  return m;
}

(() => {
  const host = $("#misc"),
    models = {};
  let clearEmotes;
  function show(key) {
    clearEmotes?.();
    models[key] = mountMisc(host, key, { cn: zh, files, state: models[key] });
    clearEmotes = key === "C" ? enableEmotes(host) : null;
    window.deck.refresh();
  }
  function jump(smooth = false) {
    window.deck.go("misc", smooth);
  }
  show(host.dataset.mode);
  $("#toMisc").addEventListener("click", () => jump(true));
  $("#lang").addEventListener("click", () => show(host.dataset.mode));
  window.royalMisc = {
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
  if (window === parent && location.hash === "#misc") document.fonts.ready.then(() => jump());
})();
