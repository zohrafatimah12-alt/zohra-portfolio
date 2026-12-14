import "./styles.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ----------------------------------------------------------
   Motion system (keep in sync with styles.css)
   - Name: always visible; only its glow responds to the cursor.
   - Projects: pinned, one centred at a time, thread line between them.
   - Strip: continuous, pauses on hover/focus, respects reduced motion.
   - Floats: pure CSS keyframes, independent of JavaScript.
   ---------------------------------------------------------- */
const EASE = "power3.out";
const DUR_BASE = 0.6;
const DUR_SLOW = 1.2;
const STAGGER = 0.08;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFine = (e) => e.pointerType === "mouse";

/* ---------- Hero ---------- */
function heroEntrance() {
  // Name is NOT animated for visibility: it is always shown.
  const tl = gsap.timeline({ defaults: { ease: EASE } });
  tl.fromTo(".reveal-portrait",
    { opacity: 0, y: 40, scale: 0.97, filter: "blur(8px)" },
    { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: DUR_SLOW }, 0.1);
  tl.fromTo(".display .line__inner",
    { yPercent: 110 },
    { yPercent: 0, duration: DUR_BASE + 0.3, stagger: STAGGER * 1.5 }, 0.3);
  tl.fromTo("[data-reveal]",
    { opacity: 0, y: 18 },
    { opacity: 1, y: 0, duration: DUR_BASE, stagger: STAGGER }, 0.7);
  tl.fromTo("[data-float]",
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: DUR_BASE + 0.2, stagger: 0.14 }, 0.9);
  tl.fromTo(".trace__line",
    { strokeDashoffset: 260 },
    { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" }, 1.1);
  tl.to(".trace__dot", { opacity: 1, duration: 0.4 }, 2.4);
}

function subtleParallax() {
  const visual = document.querySelector(".hero__visual");
  if (!visual) return;
  let frame = null;
  window.addEventListener("pointermove", (e) => {
    if (!isFine(e)) return;
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      gsap.to(visual, { x: x * 8, y: y * 6, duration: 0.9, ease: "power2.out" });
    });
  }, { passive: true });
}

/* ---------- Name: each letter lights up as the cursor passes ---------- */
function nameLetters() {
  const text = document.querySelector(".signature__text");
  if (!text || text.dataset.split) return;
  text.dataset.split = "1";
  const name = text.textContent;
  text.setAttribute("aria-label", name);
  text.innerHTML = [...name].map((ch) =>
    ch === " " ? '<span class="ch sp" aria-hidden="true"> </span>' : `<span class="ch" aria-hidden="true">${ch}</span>`
  ).join("");
  if (reduceMotion) return;

  const sig = text.parentElement;
  const letters = [...text.querySelectorAll(".ch:not(.sp)")];
  const setGlow = (el, v) => gsap.to(el, { "--g": v, duration: 0.28, ease: "power2.out", overwrite: true });

  sig.addEventListener("pointermove", (e) => {
    if (!isFine(e)) return;
    letters.forEach((ch) => {
      const r = ch.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dist = Math.hypot(e.clientX - cx, (e.clientY - cy) * 0.6);
      const reach = Math.max(r.width * 2.2, 90);
      setGlow(ch, Math.max(0, 1 - dist / reach));
    });
  });
  sig.addEventListener("pointerleave", () => letters.forEach((ch) => setGlow(ch, 0)));
}

/* ---------- Headings and descriptive text: word layers ---------- */
const EMPH_HEADING = new Set(["story", "Practical", "Curious", "Seven", "analysis", "lessons"]);
const READ_HI = new Set(["Computer", "Science", "Engineering", "CSE", "Data", "Analytics", "asking", "cleaning", "querying", "SQL", "BigQuery", "Python", "Power", "BI", "analysis", "storytelling", "questions", "act"]);

function wrapWords(el, extraClass, emphSet) {
  const text = el.textContent.trim();
  el.setAttribute("aria-label", text);
  el.innerHTML = text
    .split(/\s+/)
    .map((w) => {
      const clean = w.replace(/[.,:;()’']/g, "");
      const hi = emphSet && emphSet.has(clean) ? " w--emph" : "";
      return `<span class="w ${extraClass}${hi}" aria-hidden="true"><span class="w-in">${w}</span></span>`;
    })
    .join(" ");
  return el.querySelectorAll(".w");
}

function readingType() {
  const targets = [document.querySelector("#about .h2"), ...document.querySelectorAll("#about .prose")].filter(Boolean);
  targets.forEach((el) => {
    if (el.dataset.split) return;
    el.dataset.split = "1";
    el.dataset.reading = "1";
    const words = wrapWords(el, "rw", READ_HI);
    const n = words.length;
    gsap.timeline({
      scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 42%", scrub: 0.7 },
    }).fromTo(words,
      { fontVariationSettings: '"wght" 300' },
      { fontVariationSettings: '"wght" 620', duration: 0.3, ease: "power1.out", stagger: { each: 0.7 / Math.max(1, n - 1) } },
      0);
  });
}

function splitHeadings() {
  document.querySelectorAll(".h2").forEach((h) => {
    if (h.dataset.reading || h.dataset.split) return;
    h.dataset.split = "1";
    const words = wrapWords(h, "", EMPH_HEADING);
    gsap.fromTo(words,
      { yPercent: 40, opacity: 0, fontVariationSettings: '"wght" 300' },
      {
        yPercent: 0, opacity: 1,
        fontVariationSettings: (i, el) => (el.classList.contains("w--emph") ? '"wght" 640' : '"wght" 420'),
        duration: DUR_BASE, ease: EASE, stagger: 0.05,
        scrollTrigger: { trigger: h, start: "top 86%", once: true },
      });
  });
}

function splitDescriptions() {
  document.querySelectorAll(".exhibit__desc").forEach((el) => {
    if (el.dataset.split) return;
    el.dataset.split = "1";
    wrapWords(el, "dw", null);
  });
}

function cursorWords() {
  if (reduceMotion) return;
  document.querySelectorAll(".h2 .w-in, #about .prose .w-in, .exhibit__desc .w-in").forEach((inner) => {
    const outer = inner.parentElement;
    inner.addEventListener("pointerenter", (e) => {
      if (!isFine(e)) return;
      gsap.to(inner, { fontVariationSettings: '"wght" 680', color: "#E0729B", scale: 1.05, duration: 0.35, ease: "power2.out", overwrite: true });
    });
    inner.addEventListener("pointerleave", (e) => {
      if (!isFine(e)) return;
      const cs = getComputedStyle(outer);
      gsap.to(inner, {
        fontVariationSettings: cs.fontVariationSettings, color: cs.color, scale: 1, duration: 0.6, ease: "power2.out", overwrite: true,
        onComplete: () => { inner.style.fontVariationSettings = ""; inner.style.color = ""; inner.style.transform = ""; },
      });
    });
  });
}

/* ---------- Scroll reveals for sections and cards ---------- */
function scrollSections() {
  const groups = document.querySelectorAll(
    ".section__head, .about-grid, .fact-grid, .skill-columns, .showcase-grid, .contact-deck"
  );
  groups.forEach((root) => {
    const own = root.classList.contains("reveal-up");
    const targets = own ? [root] : root.querySelectorAll(".reveal-up").length ? root.querySelectorAll(".reveal-up") : root.children;
    gsap.fromTo(targets, { opacity: 0, y: 26 }, {
      opacity: 1, y: 0, duration: DUR_BASE, ease: EASE, stagger: STAGGER, clearProps: "transform",
      scrollTrigger: { trigger: root, start: "top 84%", once: true },
    });
  });

  const timeline = document.querySelector(".timeline");
  if (timeline) {
    gsap.fromTo(timeline, { "--spine": 0 }, {
      "--spine": 1, duration: 1.6, ease: "power2.out",
      scrollTrigger: { trigger: timeline, start: "top 75%", end: "bottom 60%", scrub: 0.6 },
    });
    gsap.utils.toArray(".timeline__item").forEach((item) => {
      gsap.fromTo(item, { opacity: 0, x: -16 }, {
        opacity: 1, x: 0, duration: DUR_BASE, ease: EASE, clearProps: "transform",
        scrollTrigger: { trigger: item, start: "top 85%", once: true },
      });
    });
  }
}

/* ---------- Continuous floating: CSS keyframes, varied per card ---------- */
const FLOAT_PROFILES = [
  { d: 7.2, delay: 0.0, y: -10, x: 3, r: 0 },
  { d: 8.6, delay: -2.1, y: 8, x: -4, r: 0 },
  { d: 5.8, delay: -4.0, y: -7, x: -2, r: 0 },
  { d: 6.9, delay: -1.2, y: 9, x: 4, r: 0 },
  { d: 8.1, delay: -3.3, y: -6, x: -3, r: 0 },
  { d: 6.3, delay: -0.6, y: 7, x: 2, r: 0 },
  { d: 7.7, delay: -5.0, y: -9, x: -4, r: 0 },
];

function wrapFloat(selector) {
  [...document.querySelectorAll(selector)].forEach((card, i) => {
    if (card.parentElement && card.parentElement.classList.contains("float")) return;
    const slot = document.createElement("div");
    slot.className = "float-slot";
    const float = document.createElement("div");
    float.className = "float";
    const p = FLOAT_PROFILES[i % FLOAT_PROFILES.length];
    float.style.setProperty("--fd", p.d + "s");
    float.style.setProperty("--fdelay", p.delay + "s");
    float.style.setProperty("--fy", p.y + "px");
    float.style.setProperty("--fx", p.x + "px");
    float.style.setProperty("--fr", p.r + "deg");
    card.replaceWith(slot);
    slot.appendChild(float);
    float.appendChild(card);
  });
}

function tiltCards(selector) {
  if (reduceMotion) return;
  document.querySelectorAll(selector).forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (!isFine(e)) return;
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      card.style.setProperty("--tx", ((0.5 - ny) * 7).toFixed(2) + "deg");
      card.style.setProperty("--ty", ((nx - 0.5) * 9).toFixed(2) + "deg");
      card.style.setProperty("--mx", (nx * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (ny * 100).toFixed(1) + "%");
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tx", "0deg");
      card.style.setProperty("--ty", "0deg");
    });
  });
}

/* ---------- Project exhibition: one centred project at a time ----------
   Each stage: dark concealed frame; light rises from the bottom and lifts
   the screenshot; embers rise; title and details follow; then a fine thread
   line draws across to the next project, its dot travelling with it. */
function buildExhibitFx(stage) {
  const media = stage.querySelector(".exhibit__media");
  if (!media || media.querySelector(".exhibit__rise")) return;
  const rise = document.createElement("span");
  rise.className = "exhibit__rise";
  rise.setAttribute("aria-hidden", "true");
  media.appendChild(rise);
  for (let k = 0; k < 14; k++) {
    const ember = document.createElement("span");
    ember.className = "exhibit__ember";
    ember.setAttribute("aria-hidden", "true");
    ember.style.left = (4 + Math.random() * 92).toFixed(1) + "%";
    const size = 2.5 + Math.random() * 4;
    ember.style.width = ember.style.height = size.toFixed(1) + "px";
    ember.dataset.tint = k % 3;
    media.appendChild(ember);
  }
}

function exhibition() {
  const root = document.querySelector(".exhibit");
  if (!root) return;
  const stages = gsap.utils.toArray(".exhibit__stage");
  stages.forEach(buildExhibitFx);
  const count = root.querySelector(".exhibit__count");
  const bar = root.querySelector(".exhibit__bar");
  const line = root.querySelector(".exhibit__line");
  const dot = root.querySelector(".exhibit__dot");
  const STEP = 2.0; // one project per step: its reveal finishes before the next one starts
  const mm = gsap.matchMedia();

  mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
    root.classList.add("is-pinned");
    stages.forEach((s, i) => {
      if (i > 0) gsap.set(s, { autoAlpha: 0, yPercent: 100 });
      const media = s.querySelector(".exhibit__media");
      gsap.set(media, { clipPath: "inset(100% 0% 0% 0%)", filter: "brightness(0.35)" });
      gsap.set(s.querySelector(".exhibit__rise"), { top: "100%" });
      gsap.set(s.querySelectorAll(".exhibit__copy > *"), { opacity: 0, y: 26 });
    });
    gsap.set(line, { scaleX: 0, transformOrigin: "left center" });
    gsap.set(dot, { left: "0%", opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: () => "+=" + window.innerHeight * (stages.length - 1) * 1.8,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(stages.length - 1, Math.round(self.progress * (stages.length - 1)));
          if (count) count.textContent = String(idx + 1).padStart(2, "0") + " / " + String(stages.length).padStart(2, "0");
          if (bar) bar.style.transform = `scaleX(${(idx + 1) / stages.length})`;
        },
      },
    });

    stages.forEach((s, i) => {
      const t = i * STEP;
      const media = s.querySelector(".exhibit__media");
      const rise = s.querySelector(".exhibit__rise");
      const embers = s.querySelectorAll(".exhibit__ember");
      const items = s.querySelectorAll(".exhibit__copy > *");

      if (i > 0) {
        // previous project leaves upward; the new one arrives from below
        tl.to(stages[i - 1], { yPercent: -100, autoAlpha: 0, duration: 0.8, ease: "power2.inOut" }, t);
        tl.to(s, { yPercent: 0, autoAlpha: 1, duration: 0.8, ease: "power2.inOut" }, t);
        tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power1.inOut" }, t - 0.2);
        tl.fromTo(dot, { left: "0%", opacity: 1 }, { left: "100%", duration: 0.6, ease: "power1.inOut" }, t - 0.2);
        tl.to(dot, { opacity: 0, duration: 0.2 }, t + 0.4);
      } else {
        tl.set(s, { autoAlpha: 1, yPercent: 0 }, 0);
      }

      // reveal: the image lifts from the bottom, then embers, then the details
      tl.to(media, { clipPath: "inset(0% 0% 0% 0%)", filter: "brightness(1)", duration: 1.1, ease: "power2.inOut" }, t + 0.8);
      tl.fromTo(rise, { top: "100%", opacity: 0.9 }, { top: "-6%", opacity: 0, duration: 1.1, ease: "power2.inOut" }, t + 0.8);
      embers.forEach((ember, k) => {
        const tint = ember.dataset.tint;
        ember.style.background =
          tint === "0" ? "radial-gradient(circle, #ffe3d6 0%, #E0729B 50%, transparent 72%)" :
          tint === "1" ? "radial-gradient(circle, #efe8ff 0%, #B8A6D9 50%, transparent 72%)" :
                         "radial-gradient(circle, #fff1c9 0%, #f0b67a 45%, transparent 72%)";
        tl.fromTo(ember,
          { y: 0, x: 0, opacity: 0, scale: 0.4 },
          { y: () => -(media.offsetHeight * (0.45 + Math.random() * 0.55)), x: () => (Math.random() - 0.5) * 36, opacity: 0.9, scale: 1, duration: 1.4, ease: "power1.out" },
          t + 0.9 + k * 0.03);
        tl.to(ember, { opacity: 0, duration: 0.4, ease: "power1.in" }, t + 1.5 + k * 0.03);
      });
      tl.to(items, { opacity: 1, y: 0, stagger: 0.07, duration: 0.5, ease: EASE }, t + 1.2);
    });

    return () => root.classList.remove("is-pinned");
  });

  mm.add("(max-width: 900px), (prefers-reduced-motion: reduce)", () => {
    root.classList.remove("is-pinned");
    gsap.set(stages, { clearProps: "all" });
    gsap.set(root.querySelectorAll(".exhibit__media, .exhibit__copy > *, .exhibit__rise, .exhibit__ember, .exhibit__line, .exhibit__dot"), { clearProps: "all" });
  });
}

/* ---------- Continuous project strip ----------
   Duplicated track, moved with requestAnimationFrame. Pauses on hover or
   focus. The item nearest the centre gets the .is-centre class. Reduced
   motion: no movement, the strip scrolls by hand. */
function projectStrip() {
  const viewport = document.getElementById("stripViewport");
  const track = document.getElementById("stripTrack");
  if (!viewport || !track) return;

  if (!track.dataset.cloned) {
    track.dataset.cloned = "1";
    [...track.children].forEach((li) => {
      const copy = li.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      copy.querySelectorAll("a").forEach((a) => a.setAttribute("tabindex", "-1"));
      track.appendChild(copy);
    });
  }
  if (reduceMotion) return;

  // Movement is a CSS keyframe animation (see .strip__track); pause on hover/focus is CSS too.
  // The script only marks the item nearest the centre, on a timer (cheap, no per-frame work).
  const mark = () => {
    const vr = viewport.getBoundingClientRect();
    const mid = vr.left + vr.width / 2;
    let best = null;
    let bestD = Infinity;
    [...track.children].forEach((li) => {
      const r = li.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - mid);
      if (d < bestD) { bestD = d; best = li; }
    });
    [...track.children].forEach((li) => li.classList.toggle("is-centre", li === best));
  };
  mark();
  setInterval(mark, 150);
}

function pauseWhenHidden() {
  document.addEventListener("visibilitychange", () => gsap.globalTimeline.paused(document.hidden));
}

function openingSkip() {
  const btn = document.querySelector("[data-skip-opening]");
  const op = document.getElementById("opening");
  if (!btn || !op) return;
  btn.addEventListener("click", (e) => { e.preventDefault(); op.classList.add("is-skipped"); document.getElementById("hero")?.scrollIntoView(); });
}

function copyButtons() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = "Copied"; }
      catch (e) { btn.textContent = "Copy failed"; }
      setTimeout(() => (btn.textContent = "Copy"), 1600);
    });
  });
}

function init() {
  openingSkip();
  copyButtons();
  initGlides();
  if (reduceMotion) {
    document.querySelectorAll(".reveal, .reveal-portrait, .reveal-up").forEach((el) => (el.style.opacity = 1));
    projectStrip();
    return;
  }
  nameLetters();
  readingType();
  splitHeadings();
  splitDescriptions();
  cursorWords();
  heroEntrance();
  wrapFloat(".fact");
  wrapFloat(".skill-col");
  wrapFloat(".contact-card");
  scrollSections();
  exhibition();
  chaptersFx();
  projectStrip();
  pauseWhenHidden();
}

init();

/* ---------- Chapters: one group enters at a time (desktop pinned) ---------- */
function chaptersFx() {
  const stage = document.querySelector(".chapters__stage");
  const root = document.querySelector(".chapters");
  if (!stage || !root) return;
  const panels = gsap.utils.toArray(".chapter-panel");
  // word-level reveal with emphasised keywords in dusty pink
  const EMPH = new Set(["numbers", "question", "source", "calculation", "small", "real", "quote"]);
  panels.forEach((panel) => {
    const txt = panel.querySelector(".chapter__text");
    if (txt && !txt.dataset.split) {
      txt.dataset.split = "1";
      const words = wrapWords(txt, "cw", EMPH);
      panel.dataset.words = "1";
      panel._words = words;
    }
  });
  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
    root.classList.add("is-pinned");
    panels.forEach((p, i) => { if (i > 0) gsap.set(p, { yPercent: 100, opacity: 0 }); });
    const tl = gsap.timeline({
      scrollTrigger: { trigger: stage, start: "top top", end: () => "+=" + window.innerHeight * 5, pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true },
    });
    panels.forEach((p, i) => {
      const t = i;
      if (i > 0) {
        tl.to(panels[i - 1], { yPercent: -100, opacity: 0, duration: 0.8, ease: "power2.inOut" }, t);
        tl.fromTo(p, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, t);
      }
      const words = p._words ? [...p._words] : [];
      if (words.length) tl.fromTo(words, { opacity: 0.15 }, { opacity: 1, duration: 0.5, ease: "none", stagger: { each: 0.5 / words.length } }, t + 0.25);
      if (p.querySelector(".ob-eye")) {
        tl.fromTo(p.querySelector(".ob-eye"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.0, ease: "power2.inOut" }, t + 0.1);
        tl.fromTo(p.querySelector(".ob-iris"), { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.4)" }, t + 0.6);
        tl.fromTo(p.querySelector(".ob-pupil"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, t + 0.9);
        tl.fromTo(p.querySelectorAll(".ob-dot"), { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.08, ease: "back.out(2)" }, t + 0.9);
      }
      const q = p.querySelectorAll(".q-ring, .q-mark");
      if (q.length) tl.fromTo(q, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut", stagger: 0.1 }, t + 0.1);
      if (p.querySelector(".q-dot")) tl.to(p.querySelector(".q-dot"), { opacity: 1, duration: 0.3 }, t + 0.8);
      const pg = p.querySelectorAll(".pg");
      if (pg.length) tl.fromTo(pg, { rotation: 0, yPercent: 20, opacity: 0 }, { rotation: (i2) => [-6, 2, 7][i2], yPercent: 0, opacity: 1, duration: 0.9, ease: "power2.out", stagger: 0.12 }, t + 0.1);
      const pl = p.querySelectorAll(".a-link");
      if (pl.length) tl.fromTo(pl, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut", stagger: 0.12 }, t + 0.1);
      const nodes = p.querySelectorAll(".a-node, .a-shape");
      if (nodes.length) tl.fromTo(nodes, { scale: 0.2, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.4)", stagger: 0.08 }, t + 0.3);
      const bk = p.querySelectorAll(".bk");
      if (bk.length) tl.fromTo(bk, { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.1 }, t + 0.1);
      const tb = p.querySelectorAll(".t-block");
      if (tb.length) tl.fromTo(tb, { y: 16, opacity: 0.2 }, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.12 }, t + 0.1);
      const tk = p.querySelectorAll(".t-check");
      if (tk.length) tl.fromTo(tk, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, t + 0.6);
    });
  });
}

/* ---------- Glide rows: slow continuous horizontal movement (like the credits strip) ----------
   Each [data-glide] container becomes a track; its cards are duplicated so the loop is seamless.
   Pauses on hover or focus. On small screens and with reduced motion, the rows stay static. */
function initGlides() {
  document.querySelectorAll("[data-glide]").forEach((src) => {
    if (src.dataset.glided) return;
    src.dataset.glided = "1";
    const dir = src.dataset.glide === "r" ? "r" : "l";
    const w = src.dataset.w || "300";
    const kids = [...src.children];
    kids.forEach((k) => { k.classList.remove("reveal-up"); k.querySelectorAll(".reveal-up").forEach((e) => e.classList.remove("reveal-up")); });
    const track = document.createElement("div");
    track.className = "glide__track";
    kids.forEach((k) => track.appendChild(k));
    kids.forEach((k) => {
      const c = k.cloneNode(true);
      c.setAttribute("aria-hidden", "true");
      c.querySelectorAll("a, button, input").forEach((el) => el.setAttribute("tabindex", "-1"));
      track.appendChild(c);
    });
    src.classList.add("glide", dir === "r" ? "glide--r" : "glide--l");
    src.style.setProperty("--gw", w + "px");
    src.appendChild(track);
    // speed: about 26 px per second, so the text stays readable
    const setDur = () => {
      const half = track.scrollWidth / 2;
      track.style.setProperty("--gd", Math.max(30, half / 26).toFixed(1) + "s");
    };
    setDur();
    window.addEventListener("resize", setDur, { passive: true });
  });
}
