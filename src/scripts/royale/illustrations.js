import pekka from "../../assets/role-previews/pekka.webp?url";
import mega from "../../assets/role-previews/mega.webp?url";
import balloon from "../../assets/role-previews/balloon.webp?url";
import kings from "../../assets/role-previews/kings.webp?url";
import mini from "../../assets/role-previews/mini.webp?url";

// Keep the small local frames available even when the full-size images are slow or missing.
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

  function full(i, priority) {
    if (!large.has(i)) {
      const resource = load(files[roles[i].key], priority);
      large.set(i, resource);
      resource.ready.then((image) => {
        if (!image && large.get(i) === resource) large.delete(i);
      });
    }
    const resource = large.get(i);
    if (priority === "high") resource.image.fetchPriority = priority;
    return resource;
  }

  return async function changeRole(step) {
    const ticket = ++version;
    target = wrap(target + step);
    const next = target;
    const original = full(next, "high");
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
    if (!navigator.connection?.saveData && !document.hidden) {
      for (const i of neighbors) full(i, "low");
    }
  };
}
