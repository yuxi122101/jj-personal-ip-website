"use strict";

const select = (selector, parent = document) => parent.querySelector(selector);
const all = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
const twoDigits = number => String(number).padStart(2, "0");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

// Keep normal vertical scrolling and pinch-to-zoom available around both galleries.
function bindControls(container, step) {
  select(".prev", container).addEventListener("click", () => step(-1));
  select(".next", container).addEventListener("click", () => step(1));
  container.addEventListener("keydown", event => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    }
  });
  let start;
  container.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  container.addEventListener("touchcancel", () => { start = null; });
  container.addEventListener("touchend", event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  }, { passive: true });
}

const hero = select("#home");
const covers = all(".cover", hero);
let activeCover = 0;

function showCover(index) {
  activeCover = (index + covers.length) % covers.length;
  covers.forEach((cover, i) => {
    cover.classList.toggle("current", i === activeCover);
    cover.inert = i !== activeCover;
  });
  const current = covers[activeCover];
  select(".counter b", hero).textContent = twoDigits(activeCover + 1);
  select(".counter i", hero).style.setProperty("--pos", activeCover * 100 + "%");
  select(".sr", hero).textContent = (activeCover + 1) + " / " + covers.length + " " +
    select("h1,h2", current).textContent + "，" + select(".mission", current).textContent;
}
bindControls(hero, delta => showCover(activeCover + delta));
all('a[href="#home"]').forEach(link => link.addEventListener("click", () => showCover(0)));

const menu = select("#menu");
const viewer = select("#viewer");
const player = select("#player");
select(".menu-button").addEventListener("click", () => menu.showModal());
all("#menu a").forEach(link => link.addEventListener("click", () => menu.close()));
for (const panel of [menu, viewer, player]) {
  select(".dismiss", panel).addEventListener("click", () => panel.close());
  panel.addEventListener("click", event => {
    if (event.target !== panel) return;
    const box = panel.getBoundingClientRect();
    if (panel !== menu || event.clientX < box.left) panel.close();
  });
}

// Only request a film once the visitor chooses it. The links also work without JS.
const films = all(".film");
const screenArea = select(".screen", player);
const filmTitle = select("#film-title");
const sourceLink = select(".film-source", player);
select("#total-films").textContent = films.length;
for (const link of films) {
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    filmTitle.textContent = select(".film-name", link).textContent;
    sourceLink.href = link.dataset.full || link.href;
    sourceLink.textContent = link.dataset.full ? "云盘完整版 · 11:30 ↗" : "在新窗口打开视频 ↗";
    sourceLink.hidden = !link.dataset.full;
    if (link.dataset.full) filmTitle.textContent += " · 片头试看";
    player.showModal();

    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.setAttribute("aria-labelledby", "film-title");
    video.addEventListener("error", () => { sourceLink.hidden = false; });
    video.src = link.href;
    screenArea.replaceChildren(video);
    video.play().catch(() => { /* Native controls still allow manual playback. */ });
  });
}
player.addEventListener("close", () => {
  const video = select("video", player);
  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }
  screenArea.replaceChildren();
});

// Cover images are the first in each group. Additional images follow in archive order.
const albumItems = {
  tennis: [[2, "网球主题合影，手持球拍包"]],
  mentor: [[2, "校园建筑前的合影"], [3, "书架和展板前的三人合影"]],
  cinema: [[2, "摄影棚里的三人合影"], [3, "浅色幕布前的双人合影"], [4, "红色座椅旁的合影"]],
  honours: [[2, "澳中商业与青年领袖座谈会现场合影"]],
  business: [
    [1, "蓝色西装与深色西装的双人商务合影"], [2, "浅色幕布前的商务合影"],
    [4, "活动背景板前的双人合影"], [5, "深色舞台幕布前的合影"],
    [6, "室内商务活动自拍合影"], [7, "会场中的三人合影"], [8, "大厅里的双人合影"],
    [9, "金色帷幕前的双人合影"], [10, "佩戴蓝色挂绳的双人自拍"],
    [11, "会场内挥手致意的合影"], [12, "蓝色舞台背景前的三人合影"]
  ],
  studio: [[2, "采访活动双人合影"], [3, "采访活动自拍合影"]],
  press: []
};
const full = select("#full");
const strip = select(".filmstrip");
let activePhoto = 0;
const photos = [];
for (const button of all(".photo")) {
  const group = button.dataset.album;
  const title = (select(".caption", button) || select(".caption", button.parentElement)).textContent;
  const entry = select("img", button);
  const start = photos.length;
  const more = albumItems[group];
  const size = more.length + 1;
  select(".album-size", button).textContent = size + " 张";
  button.setAttribute("aria-label", "查看" + title + "，" + size + " 张照片");
  photos.push({ src: entry.src, alt: entry.alt, title });
  for (const [number, alt] of more) {
    photos.push({ src: "assets/photos/" + group + "-" + number + ".webp", alt, title });
  }
  button.addEventListener("click", () => {
    viewer.showModal();
    showPhoto(start);
  });
}
select("#total-photos").textContent = photos.length;

const thumbs = photos.map(({src, title}, index) => {
  const thumb = document.createElement("button");
  const preview = new Image();
  preview.alt = "";
  preview.loading = "lazy";
  preview.src = src;
  thumb.setAttribute("aria-label", "第 " + (index + 1) + " 张，" + title);
  thumb.append(preview);
  strip.append(thumb);
  thumb.addEventListener("click", () => showPhoto(index));
  return thumb;
});

function showPhoto(index) {
  activePhoto = (index + photos.length) % photos.length;
  const { src, alt, title } = photos[activePhoto];
  full.src = src;
  full.alt = alt;
  if (!reduceMotion.matches) {
    full.animate([{opacity: .4, transform: "scale(.99)"}, {opacity: 1, transform: "none"}], 340);
  }
  select("figcaption", viewer).textContent =
    twoDigits(activePhoto + 1) + " / " + twoDigits(photos.length) + "　" + title;
  thumbs.forEach((thumb, i) => {
    thumb.tabIndex = i === activePhoto ? 0 : -1;
    if (i === activePhoto) thumb.setAttribute("aria-current", "true");
    else thumb.removeAttribute("aria-current");
  });
  const selected = thumbs[activePhoto];
  if (strip.contains(document.activeElement)) selected.focus({preventScroll:true});
  strip.scrollLeft = selected.offsetLeft - (strip.clientWidth - selected.offsetWidth) / 2;
}
bindControls(viewer, delta => showPhoto(activePhoto + delta));

// Reveal each chapter once. Without JS or with reduced motion, all text is visible.
if ("IntersectionObserver" in window) {
  const entrances = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.add("visible");
      entrances.unobserve(target);
    }
  }, { rootMargin: "0px 0px -6% 0px" });
  all(".reveal").forEach(element => entrances.observe(element));
  document.documentElement.classList.add("motion");
}

const mast = select(".mast");
const links = all(".mast nav a");
const chapters = links.map(link => select(link.hash));
const backgrounds = [
  { frame: hero, layer: select(".covers") },
  { frame: select("#about"), layer: select(".horizon") },
  ...all(".photo").map(frame => ({ frame, layer: select("img", frame) })),
  { frame: select("#story"), layer: select(".story img") }
];
let queued = false;
let activeSection;

function paintScroll() {
  queued = false;
  const height = window.innerHeight;
  const end = Math.max(1, document.documentElement.scrollHeight - height);
  const read = Math.max(0, Math.min(1, scrollY / end));
  let chapter = chapters.findLastIndex(node => node.getBoundingClientRect().top <= height * .35);
  if (read >= .998) chapter = chapters.length - 1;
  const bounds = reduceMotion.matches ? [] : backgrounds.map(({frame}) => frame.getBoundingClientRect());

  mast.classList.toggle("compact", scrollY > 55);
  mast.style.setProperty("--read", read);
  if (activeSection !== chapter) {
    activeSection = chapter;
    links.forEach((link, i) => {
      if (i === chapter) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  bounds.forEach(({top, bottom, height: size}, index) => {
    if (bottom < 0 || top > height) return;
    const {layer, frame} = backgrounds[index];
    const position = (height - top) / (height + size);
    if (frame === hero) {
      layer.style.setProperty("--drift", Math.max(0, -top * .14) + "px");
      layer.style.setProperty("--fade", Math.min(1, (bottom / size) * 1.7));
    } else if (frame.id === "story") {
      layer.style.setProperty("--scale", 1.08 - position * .08);
    } else {
      layer.style.setProperty("--drift", (position - .5) * (frame.id === "about" ? 12 : 8) + "%");
    }
  });
}
function requestPaint() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(paintScroll);
  }
}
window.addEventListener("scroll", requestPaint, { passive: true });
window.addEventListener("resize", requestPaint);
window.addEventListener("pageshow", requestPaint);
reduceMotion.addEventListener("change", requestPaint);
paintScroll();
