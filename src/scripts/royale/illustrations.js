import mega from "../../assets/role-previews/mega.webp?url";
import balloon from "../../assets/role-previews/balloon.webp?url";
import kings from "../../assets/role-previews/kings.webp?url";
import mini from "../../assets/role-previews/mini.webp?url";

// The first preview is already in the HTML, so it can paint before the script loads.
const pekka = document.querySelector("#figure img").src;
const previews = { pekka, mega, balloon, kings, mini };

function load(src, priority) {
  const image = new Image();
  image.fetchPriority = priority;
  image.decoding = "async";
  image.src = src;
  const item = { image, loaded: false };
  item.ready = image.decode().then(
    () => {
      item.loaded = true;
      return image;
    },
    () => null
  );
  return item;
}

export function createIllustrations(roles, files, start, onShow) {
  const small = roles.map(({ key }) => load(previews[key], "auto"));
  const large = new Map();
  const wrap = (n) => (n + roles.length) % roles.length;
  let target = start;
  let version = 0;

  function full(i) {
    if (!large.has(i)) {
      const resource = load(files[roles[i].key], i === start ? "high" : "auto");
      large.set(i, resource);
      resource.ready.then((image) => {
        if (!image && large.get(i) === resource) large.delete(i);
      });
    }
    return large.get(i);
  }

  return async function changeRole(step) {
    const ticket = ++version;
    target = wrap(target + step);
    const next = target;
    // The bundled previews handle instant switching without prefetching large
    // neighboring illustrations while the publications are loading.
    const original = full(next);
    const neighbors = [wrap(next - 1), wrap(next + 1)];
    for (const i of large.keys()) {
      if (i !== next && !neighbors.includes(i)) large.delete(i);
    }
    // A slower response from a previous click must never replace the latest selection.
    let shown = false;
    if (!original.loaded) {
      const preview = await small[next].ready;
      if (ticket !== version) return;
      if (preview && !original.loaded) {
        onShow(next, preview, step);
        shown = true;
      }
    }
    const image = await original.ready;
    if (ticket !== version) return;
    if (image) onShow(next, image, shown ? 0 : step);
  };
}
