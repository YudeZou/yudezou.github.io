import { $, $$, files, fixedHeight, reduced, zh, menu } from "./home.js";
import updates from "../../data/royale/news.json";

const marks = {
  up: '<path d="m6 15 6-6 6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  book: '<path d="M3 4h5c2 0 4 1 4 3 0-2 2-3 4-3h5v15h-5c-2 0-4 1-4 2 0-1-2-2-4-2H3Z"/><path d="M12 7v14"/>',
  grad: '<path d="m1 9 11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6M22 10v7"/>',
  cup: '<path d="M6 3h12v4c0 10-12 10-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v5m-5 1h10"/>',
  medal: '<circle cx="12" cy="9" r="6"/><path d="m8 14-2 8 6-3 6 3-2-8"/>',
  game: '<path d="M3 10Q4 4 9 6q3 1 6 0 5-2 6 4l1 7q0 4-4 1l-3-3H9l-3 3q-4 3-4-1Z"/><path d="M6 11h4M8 9v4m7-1h.3m2.7-2h.3"/>',
};
const glyph = (k) => `<svg viewBox="0 0 24 24" class="rn-icon" aria-hidden="true">${marks[k]}</svg>`;
const installNews = (host, variant, opts) => {
  const { cn, files, open } = opts;
  const tr = (en, zh) => (cn ? zh : en);
  const id = "rn-" + variant;
  const art = (key) => `<img loading="lazy" fetchpriority="low" src="${files[key]}" draggable="false" alt="">`;
  const titles = {
    A: tr("Royal <em>News</em>", "皇家<em>公告栏</em>"),
    B: tr("News", "动态"),
    C: tr("King’s <em>News</em>", "国王<em>来信</em>"),
  };
  const years = [...new Set(updates.map((n) => n.date.split(".")[0]))];
  const rows = updates
    .map((n, i) => {
      const [year, month] = n.date.split(".");
      const when = `<time datetime="${year}-${month}">${n.date}</time>`;
      const link = `<a href="#${
        document.querySelector('.publication[data-id="' + n.paper + '"]')?.id || "paper-" + n.paper
      }" data-paper="${n.paper}">${n.name}</a>`;
      const body = tr(n.en, n.zh).replace("{paper}", link);
      const stamp =
        variant === "C" ? `<span class="rn-stamp" data-symbol="${n.mark}">${glyph(n.mark)}</span>` : "";
      return `<li class="rn-item" data-year="${year}">${stamp}${when}<div class="rn-story">${body}</div></li>`;
    })
    .join("");
  const arrows = `<div class="rn-arrows">${["up", "down"]
    .map(
      (k, i) =>
        `<button type="button" data-direction="${i ? 1 : -1}" aria-label="${
          i ? tr("Next update", "下一条动态") : tr("Previous update", "上一条动态")
        }" aria-controls="${id}-list">${glyph(k)}</button>`
    )
    .join("")}</div>`;
  const yearsBar = `<div class="rn-years" role="group" aria-label="${tr("Jump to year", "跳到年份")}">${years
    .map((year) => `<button type="button" aria-controls="${id}-list" data-jump="${year}">${year}</button>`)
    .join("")}</div>`;
  const heading = `<div class="rn-heading"><div class="rn-art">${art(
    { A: "scroll", B: "tvRoyale", C: "kings" }[variant]
  )}</div><h2 id="${id}-title">${titles[variant]}</h2>${
    variant === "B" ? yearsBar : variant === "A" ? arrows : ""
  }</div>`;
  const stories = `<div class="rn-pane">
 <ol id="${id}-list" class="rn-list" role="list" tabindex="0" aria-label="${tr(
    "News, " + updates.length + " updates",
    updates.length + " 条近况"
  )}">${rows}</ol>
 <div class="rn-track" aria-hidden="true"><div class="rn-thumb"></div></div>
 </div>`;
  const saved = host.querySelector(".rn-list");
  const previous =
    opts.at ?? (saved ? saved.scrollTop / Math.max(1, saved.scrollHeight - saved.clientHeight) : 0);
  host.rnDestroy?.();
  host.dataset.news = variant;
  host.setAttribute("aria-labelledby", id + "-title");
  host.innerHTML = `<div class="rn-surface"><div class="rn-wrap">${heading}${stories}</div></div>`;
  const list = host.querySelector(".rn-list");
  const track = host.querySelector(".rn-track");
  const thumb = host.querySelector(".rn-thumb");
  const items = [...list.children];
  const left = host.querySelector('[data-direction="-1"]'),
    right = host.querySelector('[data-direction="1"]');
  const stops = [...host.querySelectorAll("[data-jump]")];
  const moving = () => !matchMedia("(prefers-reduced-motion:reduce)").matches;
  const topOf = (item) => item.offsetTop - items[0].offsetTop;
  const go = (el) => list.scrollTo({ top: topOf(el), behavior: moving() ? "smooth" : "instant" });
  const update = () => {
    const total = list.scrollHeight - list.clientHeight;
    const pos = Math.min(Math.max(list.scrollTop, 0), Math.max(0, total));
    track.hidden = total <= 1;
    const max = track.clientHeight;
    const size = Math.min(max, Math.max(26, (max * list.clientHeight) / Math.max(1, list.scrollHeight)));
    thumb.style.height = size + "px";
    thumb.style.transform = "translateY(" + ((max - size) * pos) / Math.max(1, total) + "px)";
    if (left) {
      left.disabled = pos <= 1;
      right.disabled = pos >= total - 1;
    }
    if (stops.length) {
      const cur = pos >= total - 1 ? items.at(-1) : items.filter((item) => topOf(item) <= pos + 6).at(-1);
      for (const b of stops) b.setAttribute("aria-pressed", b.dataset.jump === cur?.dataset.year);
    }
  };
  list.addEventListener("scroll", update, { passive: true });
  // Pass vertical wheel input back to the page at either end of the list.
  list.addEventListener(
    "wheel",
    (e) => {
      if (!e.cancelable || e.ctrlKey || e.metaKey || e.shiftKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY))
        return;
      const bottom = list.scrollHeight - list.clientHeight;
      const reached = e.deltaY > 0 ? list.scrollTop >= bottom - 0.5 : list.scrollTop <= 0.5;
      const pageEnd = document.documentElement.scrollHeight - innerHeight;
      if (!reached || (e.deltaY > 0 ? scrollY >= pageEnd : scrollY <= 0)) return;
      const unit =
        e.deltaMode === 1
          ? parseFloat(getComputedStyle(list).lineHeight)
          : e.deltaMode === 2
          ? innerHeight
          : 1;
      e.preventDefault();
      window.scrollBy({ top: e.deltaY * unit, behavior: "instant" });
    },
    { passive: false }
  );
  list.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[data-paper]");
    if (!a) return;
    e.preventDefault();
    open(Number(a.dataset.paper));
  });
  for (const b of stops) b.onclick = () => go(items.find((item) => item.dataset.year === b.dataset.jump));
  if (left) {
    left.onclick = () => go(items.filter((item) => topOf(item) < list.scrollTop - 2).at(-1) || items[0]);
    right.onclick = () => go(items.find((item) => topOf(item) > list.scrollTop + 2) || items.at(-1));
  }
  let grab = 0;
  const drag = (e) => {
    const range = track.clientHeight - thumb.offsetHeight;
    if (range <= 0) return;
    list.scrollTop =
      ((e.clientY - track.getBoundingClientRect().top - grab) * (list.scrollHeight - list.clientHeight)) /
      range;
  };
  track.onpointerdown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const r = thumb.getBoundingClientRect();
    grab = e.clientY >= r.top && e.clientY <= r.bottom ? e.clientY - r.top : r.height / 2;
    track.setPointerCapture(e.pointerId);
    drag(e);
  };
  track.onpointermove = (e) => {
    if (track.hasPointerCapture(e.pointerId)) drag(e);
  };
  // Fit whole entries when the font, language or column width changes.
  const fit = () => {
    if (!host.clientWidth) return;
    const gallery = !!host.closest(".choice");
    const count =
      host.clientWidth > 620 ||
      (gallery && host.clientWidth >= 337 && innerHeight >= 744 && innerWidth >= 701)
        ? 3
        : 2;
    const last = items[count - 1];
    const height = Math.ceil(topOf(last) + last.getBoundingClientRect().height) + (variant === "C" ? 5 : 0);
    if (height > 10 && list.style.height !== height + "px") list.style.height = height + "px";
    update();
  };
  fit();
  list.scrollTop = previous * (list.scrollHeight - list.clientHeight);
  const ro = new ResizeObserver(fit);
  ro.observe(host);
  items.slice(0, 3).forEach((el) => ro.observe(el));
  window.addEventListener("resize", fit);
  host.rnDestroy = () => {
    ro.disconnect();
    window.removeEventListener("resize", fit);
  };
  update();
  return { list, update };
};

(() => {
  const host = $("#news");
  let timer, control;
  function goPaper(i, instant = false) {
    const el = $('.publication[data-id="' + i + '"]');
    if (!el) return;
    const heading = el.querySelector(".paperTitle");
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    $$(".news-hit").forEach((row) => row.classList.remove("news-hit"));
    const rect = el.getBoundingClientRect(),
      top = fixedHeight(),
      offset = top + Math.max(14, (innerHeight - top - rect.height) * 0.44);
    scrollTo({
      top: Math.round(scrollY + rect.top - offset),
      behavior: instant || reduced() ? "instant" : "smooth",
    });
    el.classList.add("news-hit");
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove("news-hit"), 2300);
  }
  function renderNews(at) {
    control = installNews(host, host.dataset.news, { cn: zh, files, open: goPaper, at });
  }
  const intro = () =>
    Math.floor(
      Math.min(innerHeight * 0.14, Math.max(0, innerHeight - host.offsetHeight - fixedHeight() - 24))
    );
  function showNews(smooth = false) {
    scrollTo({
      top: host.offsetTop - fixedHeight() - intro(),
      behavior: smooth && !reduced() ? "smooth" : "instant",
    });
  }
  $("#toNews").addEventListener("click", () => {
    menu(false);
    window.deck.go("news", true);
  });
  $("#lang").addEventListener("click", () => renderNews());
  renderNews();
  window.royalNews = {
    show(key, at) {
      if (key !== host.dataset.news) {
        host.dataset.news = key;
        renderNews(at ?? 0);
      } else if (Number.isFinite(at))
        control.list.scrollTop = at * (control.list.scrollHeight - control.list.clientHeight);
      control.update();
      showNews();
    },
    jump: goPaper,
    showNews,
    get at() {
      const el = control.list;
      return el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight);
    },
  };
  if (window === parent)
    document.fonts.ready.then(() => {
      if (location.hash === "#news") window.deck.go("news");
    });
})();
