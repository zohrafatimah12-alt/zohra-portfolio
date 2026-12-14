import "./styles.css";
import "./case.css";
import { gsap } from "gsap";
import { PROJECTS, bySlug } from "./projects-data.js";

/* Same order as the projects strip and the exhibition */
const ORDER = ["bizlens", "bookbot", "sahay", "careerpilot", "foodlens", "attendance", "nebula"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const toConfirm = (label = "To confirm") => `<span class="confirm mono">${esc(label)}</span>`;

function section(id, kicker, title, body, cls = "") {
  return `
    <section class="case-sec ${cls}" id="${id}" aria-labelledby="${id}-t">
      <p class="kicker mono">${esc(kicker)}</p>
      <h2 class="h2 case-h2" id="${id}-t">${esc(title)}</h2>
      ${body}
    </section>`;
}

function renderProject(p) {
  const idx = ORDER.indexOf(p.slug);
  const prev = bySlug(ORDER[(idx - 1 + ORDER.length) % ORDER.length]);
  const next = bySlug(ORDER[(idx + 1) % ORDER.length]);

  const links = [
    p.repo ? `<a class="project-link" href="${esc(p.repo)}" rel="noopener">GitHub repository ↗</a>` : `<span class="muted small">${esc(p.repoNote || "No public repository.")}</span>`,
    p.demo ? `<a class="project-link" href="${esc(p.demo)}" rel="noopener">Live demo ↗</a>` : "",
  ].join("");

  const shot = p.screenshot
    ? `<figure class="case-shot reveal-shot"><img src="${esc(p.screenshot)}" alt="${esc(p.title)} screenshot" width="1280" height="1000" /><figcaption class="small muted">${esc(p.screenshotNote || "")}</figcaption></figure>`
    : `<figure class="case-shot case-shot--pending"><p class="mono small">No screenshot shown.</p><p class="small muted">${esc(p.screenshotNote || "")}</p></figure>`;

  const extras = (p.extraScreens || []).map((x) => `
      <figure class="case-shot case-shot--small"><img src="${esc(x.src)}" alt="${esc(x.alt)}" loading="lazy" width="1280" height="1000" /><figcaption class="small muted">${esc(x.caption)}</figcaption></figure>`).join("");

  const hero = `
    <header class="case-hero">
      <p class="kicker mono">${esc(p.category)}</p>
      <h1 class="case-title">${esc(p.title)}</h1>
      <p class="case-summary">${esc(p.summary)}</p>
      <p class="tag mono">${esc(p.status)}</p>
      <div class="case-links">${links}</div>
    </header>
    ${shot}
    ${extras ? `<div class="case-gallery">${extras}</div>` : ""}`;

  const intro = section("intro", "Introduction", "Purpose and context",
    `<div class="case-grid"><div class="glass case-card"><h3 class="mono small">What it is</h3><p>${esc(p.intro)}</p></div>
     <div class="glass case-card"><h3 class="mono small">Why it exists</h3><p>${esc(p.purpose)}</p></div>
     <div class="glass case-card"><h3 class="mono small">Users</h3><p>${esc(p.users)}</p></div></div>`);

  const provenance = p.provenance
    ? `<div class="glass case-card case-card--wide provenance-card"><h3 class="mono small">${esc(p.provenance.title)}</h3><p>${esc(p.provenance.text)}</p></div>` : "";

  const how = section("how", "How it works", "The workflow",
    `<ol class="flow">${p.flow.map((f, i) => `<li class="glass flow__step"><span class="mono small">${String(i + 1).padStart(2, "0")}</span><strong>${esc(f.label)}</strong><span class="muted">${esc(f.text)}</span></li>`).join("")}</ol>${provenance}`);

  const features = section("features", "Features", "What it does",
    `<ul class="feature-list">${p.features.map((f) => `<li class="glass feature">${esc(f)}</li>`).join("")}</ul>`);

  const stack = section("stack", "Technology", "Stack",
    `<div class="stack-grid">${p.stack.map((g) => `<div class="glass stack-card"><h3 class="mono small">${esc(g.group)}</h3><ul class="pill-list">${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div>`);

  const decisions = section("decisions", "Decisions", "Important technical decisions",
    `<div class="case-grid">${p.decisions.map((d) => `<div class="glass case-card"><h3>${esc(d.title)}</h3><p>${esc(d.text)}</p></div>`).join("")}</div>`);

  const timeline = section("timeline", "Development record", "From the commit history and project notes",
    `<ol class="timeline case-timeline">${p.timeline.map((t) => `<li class="timeline__item"><span class="timeline__dot" aria-hidden="true"></span><p class="mono small muted">${esc(t.date)}</p><p>${esc(t.text)}</p></li>`).join("")}</ol>`);

  const journey = section("journey", "Challenges and learning", "Challenge → investigation → solution → learning",
    `<div class="journey">${p.challenges.map((c, i) => `
      <article class="glass journey-card">
        <p class="mono small">Challenge ${i + 1}</p>
        <h3>${esc(c.title)}</h3>
        <dl class="journey-dl">
          <dt>Evidence</dt><dd>${esc(c.evidence)}</dd>
          <dt>Investigation</dt><dd>${esc(c.investigation)}</dd>
          <dt>Solution</dt><dd>${esc(c.solution)}</dd>
          <dt>What I learned</dt><dd>${c.learning && c.learning.status === "confirm" ? toConfirm() + " " + esc(c.learning.text) : esc(c.learning ? c.learning.text : "")}</dd>
        </dl>
      </article>`).join("")}</div>`);

  const results = p.results && p.results.length
    ? section("results", "Results", "What has been recorded",
        `<ul class="plain-list">${p.results.map((r) => `<li><strong>${esc(r.label)}:</strong> ${esc(r.text)}</li>`).join("")}</ul>`)
    : "";

  const limits = section("limits", "Limitations", "What is not finished or not proven",
    `<ul class="plain-list">${p.limitations.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`);

  const improve = section("improve", "Next steps", "What I would improve",
    `<ul class="plain-list">${p.improvements.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`);

  const ai = section("ai", "AI assistance", "How AI tools appear in this project",
    `<div class="glass case-card case-card--wide"><p>${esc(p.aiNote.text)}</p><p class="small muted">${toConfirm("Please confirm")} Your own use of ChatGPT and Claude, and what you checked yourself, is not in the repositories.</p></div>`);

  const contrib = section("contribution", "My contribution", "What I personally did",
    `<div class="glass case-card case-card--wide"><p>${toConfirm()} ${esc(p.contribution.text)}</p></div>`);

  const related = (p.related || []).map((s) => bySlug(s)).filter(Boolean)
    .map((r) => `<a class="glass related" href="project.html?p=${esc(r.slug)}"><span class="mono small">Related</span><strong>${esc(r.title)}</strong></a>`).join("");

  const pager = `
    <nav class="pager" aria-label="Project navigation">
      <a class="glass pager__link" href="project.html?p=${esc(prev.slug)}"><span class="mono small">← Previous</span><strong>${esc(prev.title)}</strong></a>
      <a class="glass pager__link pager__link--next" href="project.html?p=${esc(next.slug)}"><span class="mono small">Next →</span><strong>${esc(next.title)}</strong></a>
    </nav>
    <div class="case-back"><a class="btn btn--ghost" href="index.html#projects">← Back to all projects</a></div>
    ${related ? `<section class="case-sec"><p class="kicker mono">Related projects</p><div class="related-grid">${related}</div></section>` : ""}`;

  return hero + intro + how + features + stack + decisions + timeline + journey + results + limits + improve + ai + contrib + pager;
}

function renderNotFound(slug) {
  return `<header class="case-hero"><p class="kicker mono">Not found</p><h1 class="case-title">No project called “${esc(slug || "")}”.</h1>
    <p class="case-summary">Choose one of the seven projects from the list.</p>
    <div class="case-links"><a class="btn btn--primary" href="index.html#projects">Back to all projects</a></div></header>
    <ul class="plain-list">${ORDER.map((s) => bySlug(s)).map((p) => `<li><a href="project.html?p=${esc(p.slug)}">${esc(p.title)}</a></li>`).join("")}</ul>`;
}

function mount() {
  const slug = new URLSearchParams(window.location.search).get("p");
  const p = bySlug(slug);
  const app = document.getElementById("app");
  const crumb = document.getElementById("crumb");
  if (!p) {
    document.title = "Project not found · Zohra Fatimah";
    crumb.textContent = "Not found";
    app.innerHTML = renderNotFound(slug);
    return;
  }
  document.title = `${p.title} · Case study · Zohra Fatimah`;
  crumb.textContent = p.title;
  app.innerHTML = renderProject(p);

  // Reveal sections as they arrive (no effect for reduced motion or without JS support)
  if (!reduceMotion) {
    gsap.utils.toArray(".case-sec, .case-hero, .case-shot").forEach((el) => {
      gsap.fromTo(el, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" });
    });
  }
}

mount();
