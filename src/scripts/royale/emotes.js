// Transparent, silent WebP animations from https://deckai.app/wiki/emotes.
// Durations include the leading transparent frames of Night Witch Guitar.
const clips = [
  { src: "/royale/emotes/emotechronos62.webp", delay: 540, duration: 2160 },
  { src: "/royale/emotes/emote3.webp", delay: 0, duration: 2417 },
  { src: "/royale/emotes/emotechronos49.webp", delay: 0, duration: 2150 },
  { src: "/royale/emotes/emotechronos2.webp", delay: 0, duration: 2200 },
];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

function load(clip) {
  if (!clip.pending) {
    clip.pending = fetch(clip.src, { priority: "low" })
      .then((r) => {
        if (!r.ok) throw Error(r.statusText);
        return r.blob();
      })
      .catch(() => {
        clip.pending = null;
        return null;
      });
  }
  return clip.pending;
}

export function enableEmotes(host) {
  let observer;
  let active;

  function stop() {
    if (!active) return;
    const { button, url, start, end } = active;
    active = null;
    clearTimeout(start);
    clearTimeout(end);
    button.classList.remove("playing");
    button.querySelector(".mi-bubble").replaceChildren();
    if (url) URL.revokeObjectURL(url);
  }

  async function play(button) {
    if (active?.button === button) return;
    stop();
    const clip = clips[button.dataset.emote];
    const request = { button };
    active = request;
    const data = await load(clip);
    if (active !== request) return;
    if (!data) return stop();

    // A fresh URL restarts a one-shot WebP even on rapid re-entry.
    const image = new Image();
    image.alt = "";
    image.draggable = false;
    request.url = URL.createObjectURL(data);
    image.onload = () => {
      if (active !== request) return;
      request.start = setTimeout(() => button.classList.add("playing"), clip.delay);
      request.end = setTimeout(stop, clip.duration);
    };
    image.onerror = () => {
      if (active === request) stop();
    };
    button.querySelector(".mi-bubble").append(image);
    image.src = request.url;
  }

  for (const card of host.querySelectorAll(".mi-card")) {
    const button = card.querySelector("[data-emote]");
    card.onpointerenter = (e) => {
      if (e.pointerType === "mouse" && !reduced.matches) play(button);
    };
    card.onpointerleave = (e) => {
      if (e.pointerType === "mouse" && active?.button === button) stop();
    };
    button.onclick = () => play(button);
    button.onblur = () => {
      if (active?.button === button && !card.matches(":hover")) stop();
    };
  }

  if (!reduced.matches && !navigator.connection?.saveData && "IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        clips.forEach(load);
      },
      { rootMargin: "420px" }
    );
    observer.observe(host);
  }
  return () => {
    observer?.disconnect();
    stop();
  };
}
