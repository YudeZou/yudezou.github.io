import { icon, tr } from "./home.js";

export function openPanel(kind, title, body) {
  const dialog = document.createElement("dialog");
  dialog.className = "royal-panel " + kind;
  dialog.setAttribute("aria-labelledby", kind + "-title");
  dialog.innerHTML = `<div class="panel-bar">
    <h2 id="${kind}-title">${title}</h2>
    <button type="button" autofocus aria-label="${tr("Close", "关闭")}">${icon("close")}</button>
  </div>${body}`;
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close();
  };
  dialog.onclose = () => dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
  return dialog;
}
