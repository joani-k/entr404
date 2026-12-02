/* Pit Stop pitch deck: one slide at a time, keyboard + buttons, #slide-N deep links. */
(function () {
  "use strict";

  const slides = Array.from(document.querySelectorAll(".slide"));
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const counter = document.getElementById("counter");
  if (!slides.length) return;

  document.documentElement.classList.add("js");
  const host = document.getElementById("site-host");
  if (host && location.host) host.textContent = location.host;

  let current = 0;
  function show(i, fromHash) {
    current = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, n) => (s.hidden = n !== current));
    const title = slides[current].querySelector("h1, h2").textContent;
    counter.textContent = `Slide ${current + 1} of ${slides.length}: ${title}`;
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    if (!fromHash) history.replaceState(null, "", `#slide-${current + 1}`);
  }

  prev.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  document.getElementById("print").addEventListener("click", () => window.print());

  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const onButton = e.target.closest("button");
    if (["ArrowRight", "PageDown"].includes(e.key) || (e.key === " " && !onButton)) {
      e.preventDefault();
      show(current + 1);
    } else if (["ArrowLeft", "PageUp"].includes(e.key)) {
      e.preventDefault();
      show(current - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      show(0);
    } else if (e.key === "End") {
      e.preventDefault();
      show(slides.length - 1);
    }
  });

  const fromHash = () => {
    const m = /^#slide-(\d+)$/.exec(location.hash);
    show(m ? Number(m[1]) - 1 : 0, true);
  };
  window.addEventListener("hashchange", fromHash);
  fromHash();
})();
