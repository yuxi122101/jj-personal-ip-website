"use strict";

const panes = document.querySelectorAll("main > div");
const buttons = [...document.querySelectorAll("[data-view]")];

function pause(pane) {
  const doc = pane.querySelector("iframe").contentDocument;
  doc?.querySelectorAll("video, audio").forEach(media => media.pause());
}

// Keep each document mounted so navigation, scroll and open galleries survive a switch.
function show() {
  const mode = location.hash === "#a" ? "a" : "b";
  buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.view === mode)));
  panes.forEach(pane => {
    pane.inert = pane.id !== mode;
    if (pane.inert) pause(pane);
  });
}

for (const pane of panes) {
  const frame = pane.querySelector("iframe");
  function wirePlayback() {
    const doc = frame.contentDocument;
    if (!doc) return;
    doc.addEventListener("play", event => {
      if (pane.inert && event.target.matches("video, audio")) event.target.pause();
    }, true);
  }
  frame.addEventListener("load", wirePlayback);
  if (frame.contentDocument?.readyState === "complete") wirePlayback();
}
buttons.forEach(button => button.addEventListener("click", () => {
  history.replaceState(null, "", "#" + button.dataset.view);
  show();
}));
window.addEventListener("hashchange", show);
show();
