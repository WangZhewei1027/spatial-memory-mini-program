import { colors } from "../../miniprogram/utils/forest-state";
import { createStage } from "./stage";
import { presets } from "./presets";

const palette = ["amber","jade","rose","sky","violet"];
const shapes = ["oval","point","lobed"];
const leafPaths = {
  point: "M12 25Q0 14 12 2Q24 14 12 25",
  oval: "M12 25C2 20 3 3 12 3C21 3 22 20 12 25",
  lobed: "M12 25L1 16L7 15L3 7L9 10L12 1L15 10L21 7L17 15L23 16Z",
};
const stamps = new Map();
const messages = presets.map(([code,content],i) => {
  if (!stamps.has(code)) stamps.set(code, { code, color: palette[i % palette.length], shape: shapes[i % shapes.length] });
  // Same unscoped, plain-text leaf weight as the activity service.
  const size = Math.min(5, Math.ceil(Math.sqrt(Array.from(content).length / 12)));
  return { content, author:stamps.get(code), size };
});

const stage = createStage();
const slider = document.querySelector("#count"), play = document.querySelector("#play");
const list = document.querySelector("#notes"), growth = document.querySelector("#growth");
const number = document.querySelector("#number");
const all = document.querySelector("#all"), dialog = document.querySelector("dialog");
slider.max = String(messages.length);
const entries = messages.map(({content,author}) => {
  const row = document.createElement("li");
  row.style.setProperty("--ink",colors[author.color]);
  row.innerHTML = `<div class="author"><svg viewBox="0 0 26 32" aria-hidden="true"><g transform="rotate(28 12 16)">
    <path d="${leafPaths[author.shape]}" fill="var(--ink)"/>
    <path d="M12 29V8M12 17l4-4M12 20l-4-4" fill="none" stroke="#234937" stroke-width="1.15" stroke-linecap="round"/></g></svg>
    <span></span></div><p></p>`;
  row.querySelector("span").textContent = author.code;
  row.querySelector("p").textContent = content;
  return row;
});

let count = 0;
function display(next) {
  count = next;
  // In this preview each message advances the growth slider by one step.
  const fraction = count / messages.length;
  const flowering = count >= 16;
  const phase = !count ? "初种" : count >= 75 ? "枝繁叶茂" : flowering ? "开花" : "抽枝";
  growth.textContent = phase;
  slider.value = number.textContent = String(count);
  slider.style.setProperty("--v", fraction * 100 + "%");
  slider.setAttribute("aria-valuetext", count + " 条留言，" + phase);
  all.disabled = count === 0;
  stage.show(fraction, flowering, messages.slice(0,count).reverse());
}

all.addEventListener("click", () => {
  if (timer) { paused = true; playback(false); }
  const rows = entries.slice(0,count).reverse().map((entry,i) => {
    const copy = entry.cloneNode(true);
    const index = document.createElement("small");
    index.textContent = count - i;
    copy.querySelector(".author").append(index);
    return copy;
  });
  list.replaceChildren(...rows);
  dialog.showModal();
  dialog.scrollTop = 0;
});
document.querySelector("#close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const {left,right,top,bottom} = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
});

let timer = 0;
function playback(running) {
  clearInterval(timer);
  timer = 0;
  play.setAttribute("aria-pressed",String(running));
  play.title = running ? "暂停生长" : "自动播放生长过程";
  play.setAttribute("aria-label",play.title);
  if (!running) return;
  timer = setInterval(() => {
    const next = Number(slider.value) + 1;
    display(next);
    if (next === messages.length) playback(false);
  },800);
}
let paused = false;
play.addEventListener("click", () => {
  if (timer) { paused = true; playback(false); return; }
  if (!paused || Number(slider.value) === messages.length) display(0);
  playback(true);
});
slider.addEventListener("input", () => {
  playback(false);
  paused = true;
  display(Number(slider.value));
});
document.querySelector("#reset").addEventListener("click",stage.reset);
document.addEventListener("visibilitychange",() => {
  if (document.hidden && timer) { playback(false); paused = true; }
});
display(Number(slider.value));
