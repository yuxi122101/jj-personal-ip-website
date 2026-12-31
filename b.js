"use strict";

const $ = selector => document.querySelector(selector);
const two = number => String(number).padStart(2, "0");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const wall = $("#wall");
const profile = $("#profile");
const viewer = $("#viewer");
const menu = $("#chapters");
const filters = $("#filters");
const mode = $(".mode");
const results = $(".results");
const caption = $(".focus-label div");
const chapters = ["JJ的多元人生", "荣誉与成就", "品牌与商业版图", "镜头中的JJ", "媒体报道与行业关注", "关于我的故事"];
const groups = {
  tennis: [0, "网球"], mentor: [0, "商业导师"], cinema: [0, "演员"],
  honours: [1, "荣誉与成就"], business: [2, "品牌与商业版图"],
  studio: [3, "媒体采访"], stage: [3, "舞台对谈"],
  press: [4, "SBS 中文"], story: [5, "JJ的逆袭之路"]
};

// The framing applies only to the wall. The viewer always shows the full local image.
const frames = [
  ["business-1", "蓝色西装与深色西装的双人商务合影", "70% 26%", 1.85],
  ["studio-1", "演播室对谈现场", "84% 38%", 1.28],
  ["cinema-4", "摄影棚红色座椅前的合影", "50% 4%", 1.05],
  ["honours-1", "刻有 Xuejiao Xu (JJ) 的澳中 TOP 30 奖杯", "50% 32%", 1.16],
  ["stage", "舞台对谈", "87% 14%", 1.38, "02:53"],
  ["mentor-2", "校园建筑前的合影", "50% 40%"],
  ["story", "JJ的逆袭之路", "50% 47%", 1.38, "11:30"],
  ["tennis-1", "网球主题双人合影", "53% 22%", 1.12],

  ["cinema-2", "摄影棚里的三人合影", "50% 28%", 1, null, true],
  ["business-4", "活动背景板前的合影", "70% 42%"],
  ["business-9", "金色帷幕前的双人合影", "50% 28%"],
  ["studio-2", "采访活动双人合影", "43% 35%"],
  ["honours-2", "澳中商业与青年领袖座谈会现场合影", "50% 42%", 1, null, true],
  ["business-6", "室内商务活动自拍合影", "50% 30%"],
  ["tennis-2", "网球主题合影，手持球拍包", "50% 30%"],
  ["cinema-1", "摄影棚内的双人合影", "49% 40%"],
  ["business-10", "佩戴蓝色挂绳的双人自拍", "48% 33%"],
  ["mentor-1", "活动现场的双人合影", "50% 50%"],
  ["business-7", "会场中的三人合影", "50% 35%"],
  ["business-2", "浅色幕布前的商务合影", "54% 25%"],
  ["business-11", "会场内挥手致意的合影", "50% 48%"],
  ["studio-3", "采访活动自拍合影", "50% 40%"],
  ["press-1", "SBS 中文报道截图，主题为澳洲企业在中国招聘远程员工", "50% 50%", 1, null, true],
  ["business-8", "大厅里的双人合影", "50% 35%"],
  ["mentor-3", "书架和展板前的三人合影", "49% 32%"],
  ["business-12", "蓝色舞台背景前的三人合影", "50% 38%"],
  ["business-5", "深色舞台幕布前的合影", "50% 24%"],
  ["business-3", "商务活动双人合影", "50% 35%"],
  ["cinema-3", "浅色幕布前的双人合影", "49% 36%"]
].map(([id, alt, position, zoom = 1, duration, wide]) => {
  const group = id.split("-")[0];
  const [chapter, name] = groups[group];
  const src = duration ? "assets/video/" + id + ".jpg" : "assets/photos/" + id + ".webp";
  return {id, group, alt, position, zoom, duration, wide, chapter, name, src};
});

let selection = frames;
let chosen = "全部";
let active = null;
let hoverTimer;
let pointerX, pointerY;
const motion = (element, frames, duration = 450) => {
  if (!reduced.matches) element.animate(frames, {duration, easing: "cubic-bezier(.19,.75,.18,1)"});
};

function unspot() {
  clearTimeout(hoverTimer);
  hoverTimer = null;
  if (!active) return;
  active.button.classList.remove("lit");
  document.body.classList.remove("spotlight");
  active = null;
}
function spotlight(item) {
  if (active === item || $("dialog[open]") || item.button.hidden) return;
  unspot();
  active = item;
  item.button.classList.add("lit");
  const title = item.duration ? item.name : chapters[item.chapter];
  caption.textContent = title;
  caption.classList.toggle("long", title.length >= 8);
  document.body.classList.add("spotlight");
  motion(caption, [{transform:"translateY(80%)", opacity:0}, {transform:"none", opacity:1}]);
}

const entrances = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    if (!isIntersecting) continue;
    entrances.unobserve(target);
    target.classList.add("seen");
  }
}, {rootMargin: "0px 0px 35px"}) : null;

frames.forEach((item, index) => {
  const b = document.createElement("button");
  item.button = b;
  b.className = "tile" + (item.wide ? " wide" : "") + (item.duration ? " movie" : "");
  b.dataset.id = item.id;
  b.style.setProperty("--point", item.position);
  b.style.setProperty("--zoom", item.zoom);
  b.style.setProperty("--step", index % 4);
  b.setAttribute("aria-haspopup", "dialog");
  b.setAttribute("aria-label", item.duration ? "播放" + item.name + "，" + item.duration : "查看" + item.name + "，" + item.alt);
  const img = new Image();
  img.alt = "";
  if (index >= 8) img.loading = "lazy";
  img.src = item.src;
  b.append(img);
  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = item.name;
  b.append(tag);
  if (item.duration) {
    const time = document.createElement("span");
    time.className = "duration";
    time.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#play"/></svg>';
    time.append(item.duration);
    b.append(time);
  }
  if (index < 8) wall.insertBefore(b, profile);
  else wall.append(b);
  if (entrances) entrances.observe(b);
  else b.classList.add("seen");
  b.addEventListener("pointermove", event => {
    // Ignore the synthetic pointer event that can accompany an initial page load.
    if (event.pointerType !== "mouse" || (pointerX === event.clientX && pointerY === event.clientY)) return;
    const firstMove = pointerX === undefined;
    pointerX = event.clientX;
    pointerY = event.clientY;
    if ((firstMove && !event.movementX && !event.movementY) || active === item || hoverTimer) return;
    hoverTimer = setTimeout(() => { hoverTimer = null; spotlight(item); }, 110);
  });
  b.addEventListener("pointerleave", () => {
    clearTimeout(hoverTimer);
    hoverTimer = null;
    if (active === item) unspot();
  });
  b.addEventListener("focus", () => { if (b.matches(":focus-visible")) spotlight(item); });
  b.addEventListener("blur", unspot);
  b.addEventListener("click", () => openFrame(item));
});

// The profile sits between the opening eight frames and the rest of the archive.
if (entrances) entrances.observe(profile);
else profile.classList.add("seen");
let queued = false;
function paint() {
  queued = false;
  const height = innerHeight;
  const y = Math.max(0, scrollY);
  const distance = Math.min(1, y / (height * .47));
  document.body.style.setProperty("--intro-fade", 1 - distance);
  document.body.style.setProperty("--lift", -distance * 60 + "px");
  document.body.classList.toggle("scrolled", y > 60);
  document.body.classList.toggle("at-end", y + height >= document.documentElement.scrollHeight - 60);
}
function schedulePaint() {
  if (!queued) {queued = true; requestAnimationFrame(paint);}
}
addEventListener("scroll", () => { unspot(); schedulePaint(); }, {passive:true});
addEventListener("resize", schedulePaint);
addEventListener("pageshow", schedulePaint);

const categories = ["全部", "照片", "视频", ...chapters];
function matches(item, category) {
  if (category === "全部") return true;
  if (category === "照片") return !item.duration;
  if (category === "视频") return !!item.duration;
  return chapters[item.chapter] === category;
}

function showSet(category) {
  unspot();
  chosen = category;
  selection = frames.filter(item => matches(item, chosen));
  const subset = chosen !== "全部";
  const compact = mode.getAttribute("aria-pressed") === "true";
  document.body.classList.toggle("filtered", subset);
  document.body.classList.toggle("compact", compact);
  wall.classList.toggle("few", selection.length <= 3);
  profile.hidden = compact || subset;
  results.hidden = !compact && !subset;
  $(".reset").firstChild.textContent = subset ? "显示全部" : "退出总览";
  $(".results h2").textContent = subset ? chosen : "影像总览";
  for (const item of frames) {
    item.button.hidden = !selection.includes(item);
  }
  const films = selection.filter(item => item.duration).length;
  const photos = selection.length - films;
  $(".count").textContent = [photos && photos + " 张照片", films && films + " 段视频"].filter(Boolean).join("  /  ");
  for (const option of filters.querySelectorAll("[data-filter]")) {
    option.setAttribute("aria-pressed", String(option.dataset.filter === category));
  }
  schedulePaint();
}
function changeSet(category) {
  showSet(category);
  scrollTo({top:0, behavior:"instant"});
  motion(wall, [{opacity:.35,transform:"translateY(12px)"}, {opacity:1,transform:"none"}]);
}
function goHome(event) {
  if (event) event.preventDefault();
  if (menu.open) menu.close();
  mode.setAttribute("aria-pressed","false");
  $(".mode span").textContent = "总览";
  showSet("全部");
  history.replaceState(null,"","#home");
  scrollTo({top:0});
}
function goAbout(event) {
  event.preventDefault();
  if (menu.open) menu.close();
  if (profile.hidden) goHome();
  history.replaceState(null,"","#profile");
  profile.focus({preventScroll:true});
  profile.scrollIntoView({block:"start"});
}
mode.addEventListener("click", () => {
  const compact = mode.getAttribute("aria-pressed") !== "true";
  mode.setAttribute("aria-pressed", String(compact));
  $(".mode span").textContent = compact ? "大图" : "总览";
  history.replaceState(null, "", "#home");
  changeSet(chosen);
});
document.querySelectorAll('[href="#home"]').forEach(link => link.addEventListener("click", goHome));
document.querySelectorAll('[href="#profile"]').forEach(link => link.addEventListener("click", goAbout));
$(".reset").addEventListener("click", goHome);

for (const [idx, category] of categories.entries()) {
  const option = document.createElement("button");
  option.dataset.filter = category;
  option.textContent = category;
  const amount = document.createElement("small");
  amount.textContent = two(frames.filter(item => matches(item, category)).length);
  option.append(amount);
  option.addEventListener("click", () => {
    filters.close();
    history.replaceState(null, "", "#home");
    changeSet(category);
  });
  $(idx < 3 ? ".options" : ".topics").append(option);
}

const cover = $(".catalog-cover");
const entries = $(".catalog-entries");
chapters.forEach((title, idx) => {
  const group = frames.filter(item => item.chapter === idx);
  const first = group[0];
  const videos = group.filter(item => item.duration).length;
  const photos = group.length - videos;
  const button = document.createElement("button");
  button.setAttribute("aria-haspopup","dialog");
  button.innerHTML = '<small></small><span></span><span class="quantity"></span><svg class="icon" aria-hidden="true"><use href="#arrow"/></svg>';
  button.querySelector("small").textContent = two(idx+1);
  button.querySelector("span").textContent = title;
  button.querySelector(".quantity").textContent = first.duration || [
    photos && photos + " 张", videos && videos + " 段"
  ].filter(Boolean).join(" · ");

  const preview = new Image();
  preview.alt = "";
  preview.className = "catalog-preview";
  preview.style.objectPosition = first.position;
  if (first.group === "press") preview.style.objectFit = "contain";
  cover.append(preview);
  function reveal() {
    if (!preview.src) preview.src = first.src;
    preview.classList.add("active");
  }
  function hide() { preview.classList.remove("active"); }
  button.addEventListener("pointermove", event => {
    if (event.pointerType === "mouse") reveal();
  });
  button.addEventListener("pointerleave", hide);
  button.addEventListener("focus", () => { if (button.matches(":focus-visible")) reveal(); });
  button.addEventListener("blur", hide);
  menu.addEventListener("close", hide);
  button.addEventListener("click", () => {
    menu.close();
    openFrame(first,group);
  });
  entries.append(button);
});

for (const button of document.querySelectorAll(".dock button")) {
  button.addEventListener("click", () => {
    unspot();
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    panel.showModal();
  });
}
for (const panel of document.querySelectorAll("dialog")) {
  panel.querySelector(".dismiss").addEventListener("click", () => panel.close());
  panel.addEventListener("click", event => {
    if (event.target !== panel) return;
    const rect = panel.getBoundingClientRect();
    if (panel === viewer || event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) panel.close();
  });
}

let reel = [];
let current = 0;
const screenArea = $(".screen");
function unload() {
  const video = screenArea.querySelector("video");
  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }
  screenArea.replaceChildren();
}
function openFrame(item, items = selection) {
  unspot();
  reel = items;
  viewer.showModal();
  display(reel.indexOf(item),true);
}
function display(index,play = false) {
  unload();
  current = (index + reel.length) % reel.length;
  const item = reel[current];
  viewer.querySelector(".prev").hidden = viewer.querySelector(".next").hidden = reel.length === 1;
  $(".place span:first-child").textContent = two(current + 1) + " / " + two(reel.length);
  $(".place span:last-child").textContent = chapters[item.chapter];
  $("#frame-title").textContent = item.name;
  $("figcaption p").textContent = item.duration || item.alt;
  if (item.duration) {
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.poster = item.src;
    video.setAttribute("aria-label", item.name);
    video.addEventListener("error", () => {
      if (video.isConnected) $("figcaption p").textContent = "无法播放，请重新打开视频";
    });
    video.src = "assets/video/" + item.id + ".mp4";
    screenArea.append(video);
    if (play) video.play().catch(() => { /* The native play control stays available. */ });
  } else {
    const image = new Image();
    image.alt = item.alt;
    image.src = item.src;
    screenArea.append(image);
    motion(image,[{opacity:0,transform:"scale(.98)"},{opacity:1,transform:"none"}],330);
  }
}
$(".prev").addEventListener("click", () => display(current-1));
$(".next").addEventListener("click", () => display(current+1));
$(".story-link").addEventListener("click", () => {
  const story = frames.find(item => item.id === "story");
  openFrame(story,[story]);
});
viewer.addEventListener("close", unload);
viewer.addEventListener("keydown", event => {
  if (event.target.tagName === "VIDEO" || event.altKey || event.metaKey || event.ctrlKey || reel.length < 2) return;
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    display(current + (event.key === "ArrowRight" ? 1 : -1));
  }
});
let finger;
screenArea.addEventListener("touchstart", e => {
  finger = e.touches.length === 1 && e.target.tagName !== "VIDEO" ? e.touches[0] : null;
}, {passive:true});
screenArea.addEventListener("touchend", e => {
  if (!finger || reel.length < 2) return;
  const dx = e.changedTouches[0].pageX - finger.pageX;
  const dy = e.changedTouches[0].pageY - finger.pageY;
  finger = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) display(current + (dx < 0 ? 1 : -1));
}, {passive:true});
showSet("全部");
paint();
