/* ----------------------------------------------------------
   Verified project records.
   Sources are named next to each claim where the claim is specific.
   Anything about personal decisions, testing or AI use is marked
   status: "confirm" until the owner confirms it.
   ---------------------------------------------------------- */

const GH = "https://github.com/zohrafatimah12-alt";

export const PROJECTS = [
  /* =========================================================
     1. BIZLENS AI
     ========================================================= */
  {
    slug: "bizlens",
    title: "BizLens AI",
    category: "AI & intelligent applications",
    status: "Public repository · live demo (AI analysis unavailable on the demo)",
    summary: "Company research where every AI statement is tied to a quote from the pages it was collected from, and Python checks that the quote really appears.",
    repo: `${GH}/bootdev-webcrawler`,
    demo: "https://bootdev-webcrawler-9fdb5.containers.snapdeploy.app/",
    screenshot: "/projects/bizlens.png",
    screenshotNote: "Live home page, captured 13 Dec 2026.",
    intro: "BizLens began as a Boot.dev web crawler. The README describes it as a personal, non-commercial portfolio project built on that crawler.",
    purpose: "AI summaries of companies can sound confident and still be wrong. BizLens asks whether each statement can be traced back to words on a page that was actually collected.",
    users: "The README describes it for people researching a company from its public website.",
    flow: [
      { label: "Collect", text: "Public pages of a company website, following robots.txt." },
      { label: "Preview", text: "The exact text that would be sent to the AI." },
      { label: "Analyse", text: "A request drafts statements, each with a quote." },
      { label: "Check", text: "Python confirms that each quote appears on the saved page." },
      { label: "Review", text: "The user keeps or rejects each statement." },
      { label: "Compare", text: "Companies side by side, with CSV export." },
    ],
    features: [
      "Website crawling that follows robots.txt, identifies itself and limits page count and size.",
      "Collection history showing what was read, when, and what failed.",
      "Request preview: the exact text that would be sent to the AI.",
      "Claims with evidence: source page, access date and quote for each statement.",
      "Quote check in Python, so a statement without a matching quote is rejected.",
      "Review and verification by the user, company comparison, and CSV export (zip).",
      "Plotly chart figures built from the research data (bizlens/charts.py).",
    ],
    stack: [
      { group: "Language and web", items: ["Python", "aiohttp (web server)", "BeautifulSoup", "requests"] },
      { group: "AI", items: ["Google GenAI SDK (Gemini)", "Provider interface with a Gemini implementation"] },
      { group: "Data", items: ["SQLite", "Pandas", "NumPy", "Plotly"] },
      { group: "Hosting (public demo)", items: ["SnapDeploy container", "Turso (snapshot storage)", "Vercel front-end proxy (in progress)"] },
      { group: "Tests", items: ["Offline test runner (230 tests in the Phase 9 run)", "Headless Chrome checks on Windows"] },
    ],
    diagram: "pipeline",
    decisions: [
      { title: "The quote check is ordinary Python", text: "Phase 4 notes say a matching quote is checked in code rather than by a second AI call." },
      { title: "The AI never sees the real database", text: "Visitor workspaces are separate, and the public mode limits what can be collected." },
      { title: "Public mode is separate from the local app", text: "The local app is single-user without login. The docs say it is not deployable publicly as it stands; public mode was added later (10 Dec 2026)." },
    ],
    timeline: [
      { date: "29 Nov 2026", text: "Complete Python web crawler project (first commit)." },
      { date: "30 Nov 2026", text: "Phases 0–4: landing page, Gemini integration, overview, products." },
      { date: "30 Nov 2026", text: "Phases 5–9: workspace, intelligence, hardening (uncommitted at the time of the status note)." },
      { date: "10 Dec 2026", text: "Public demo mode, Turso snapshot storage, and a hosted container." },
      { date: "13 Dec 2026", text: "README rewritten to say AI analysis is unavailable on the public demo; owner-only diagnostics." },
    ],
    challenges: [
      {
        title: "Making the public demo reachable",
        evidence: "Commits: 'Host the public site as one SnapDeploy container…' and 'Serve the public site through Vercel with a locked-down Render backend' (10 Dec). Live check on 13 Dec: HTTP 503 at first, then HTTP 200.",
        investigation: "The commit history shows at least three hosting arrangements in a few days. The live link returned 503 during my first check and 200 later the same day.",
        solution: "The record shows a container-based public site and a front-end proxy added later. The proxy is listed as 'inactive'.",
        learning: { status: "confirm", text: "What you learned from the hosting attempts." },
      },
      {
        title: "Visitor country detection",
        evidence: "Commits: 'Make the country table readable by the container's runtime user' (10 Dec); 'Add an opt-in, verified CF-Connecting-IP check…' and 'Show what CF-Worker names and flag a forgeable CF-Connecting-IP' (13 Dec).",
        investigation: "The commits show a permissions problem in the container and a header that a visitor could forge. The later commits make the check opt-in and label it as forgeable.",
        solution: "The check is opt-in and reported with its limits. Implementation details are not published here.",
        learning: { status: "confirm", text: "What you took from the security review." },
      },
      {
        title: "Turso snapshots that would not decode",
        evidence: "Commit: 'Decode Turso blobs sent without Base64 padding' (10 Dec).",
        investigation: "The commit message says stored blobs arrived without Base64 padding, so the decoder had to accept that form.",
        solution: "The decoder was changed to accept unpadded Base64. Tests for the storage layer run against a fake Turso in memory (status note).",
        learning: { status: "confirm", text: "What you learned about storage and decoding." },
      },
      {
        title: "A model name that was rejected",
        evidence: "Commit: 'Never repeat a rejected GEMINI_MODEL value, and say how to fix it' (13 Dec).",
        investigation: "The commit shows the app had been repeating a model name the API rejected.",
        solution: "The app now shows the rejected value once and says how to fix the setting.",
        learning: { status: "confirm", text: "What you learned from the error." },
      },
    ],
    results: [
      { label: "Audit run, Phase 3 (Gemini model)", text: "11 statements passed and 5 were rejected, per the status note." },
      { label: "Phase 4 and later prompts", text: "No live Gemini request had been made with those prompts at the time of the note." },
    ],
    limitations: [
      "No live Gemini request had been made with the Phase 4, 6 or 8 prompts when the status note was written.",
      "Sites that refuse crawlers or need JavaScript fail; PDFs are not read.",
      "Quote matching shows what a page said, not that it is true.",
      "The public demo cannot generate new reports.",
    ],
    improvements: [
      "Run and record live Gemini tests, with approval, for the later prompts.",
      "Read PDFs and render JavaScript-heavy pages (both listed as not built).",
      "Finish the inactive proxy and its checks.",
    ],
    aiNote: { status: "partial", text: "The repository contains a CLAUDE.md file with project instructions for AI assistants. Which parts used AI assistance is not recorded; please confirm." },
    contribution: { status: "confirm", text: "Please confirm which parts you designed, built and tested." },
    related: ["foodlens", "sahay"],
    analytics: ["Collected pages in SQLite", "Pandas datasets", "Plotly figures and CSV export"],
  },

  /* =========================================================
     2. BOOKBOT
     ========================================================= */
  {
    slug: "bookbot",
    title: "BookBot",
    category: "Data & information analysis",
    status: "Public repository · live demo · Boot.dev project",
    summary: "Upload a TXT or PDF to count words and characters, see letter frequency and unused letters, and read an extractive summary.",
    repo: `${GH}/Bookbot`,
    demo: "https://bookbot-frontend-eight.vercel.app/",
    screenshot: "/projects/bookbot.png",
    screenshotNote: "Live page, captured 13 Dec 2026.",
    intro: "BookBot is described in its README as the first Boot.dev project. It began as a command-line text report and later gained a Flask API and a web front end.",
    purpose: "The question is simple: how much is in this document, and which letters does it never use? The later summary feature answers a second question: which sentences matter most?",
    users: "Not stated in the README. Described as a document investigation tool.",
    flow: [
      { label: "Read", text: "PDF through pymupdf, or a plain text file." },
      { label: "Count", text: "Words, then characters, then letter frequency." },
      { label: "Compare", text: "Against the alphabet to find unused letters." },
      { label: "Summarise", text: "The summariser picks existing sentences, word for word." },
      { label: "Report", text: "Printed in the terminal, or shown on the web page." },
    ],
    features: [
      "Word and character counts.",
      "Letter frequency, sorted.",
      "Unused letter detection.",
      "Extractive summary (standard library only).",
      "TXT and PDF input; the live page accepts up to 20 MB and says files are processed in memory.",
      "Command-line tool and Flask web API share the same counting functions.",
    ],
    stack: [
      { group: "Back end", items: ["Python", "Flask", "pymupdf (PDF text)", "gunicorn (deployment)"] },
      { group: "Front end", items: ["HTML", "CSS", "JavaScript"] },
      { group: "Hosting", items: ["Vercel (front end, live demo)", "Render and PythonAnywhere were tried (commit history)"] },
    ],
    diagram: "flow",
    decisions: [
      { title: "Functions shared between tools", text: "stats.py holds the counting functions; main.py (command line) and app.py (Flask) both import them." },
      { title: "Extractive, not generative, summary", text: "summarizer.py uses only the standard library and never writes new sentences, so it cannot invent content." },
    ],
    timeline: [
      { date: "16 Nov 2026", text: "Initial commit: text and PDF analyser." },
      { date: "18 Nov 2026", text: "Flask API for TXT and PDF analysis." },
      { date: "21 Nov 2026", text: "Frontend and document summarisation added." },
      { date: "21 Nov 2026", text: "Deployment work: Render preparation, a PythonAnywhere script and WSGI entry point, then connecting the frontend to PythonAnywhere." },
    ],
    challenges: [
      {
        title: "Deploying the back end to more than one host",
        evidence: "Commits on 21 Nov: 'Prepare BookBot backend for Render deployment', 'Add PythonAnywhere deployment script and WSGI entry point', 'Save disk on PythonAnywhere free plan', 'Connect frontend to PythonAnywhere backend'.",
        investigation: "The record shows the back end was prepared for Render and then moved to PythonAnywhere within the same day, with a change made to save disk space on the free plan.",
        solution: "The live demo now uses a Vercel front end. Which back end it calls is not stated in the commits.",
        learning: { status: "confirm", text: "What you learned from the deployment attempts." },
      },
      {
        title: "Reading PDFs as well as text files",
        evidence: "main.py reads .pdf with pymupdf and .txt directly; app.py accepts only .txt and .pdf.",
        investigation: "The code separates the two input types before any counting happens.",
        solution: "Both routes feed the same counting functions.",
        learning: { status: "confirm", text: "What you learned about PDF text extraction." },
      },
      {
        title: "Summaries without an AI service",
        evidence: "summarizer.py: 'Extractive means we never write new sentences… No AI service, no downloads, only the Python standard library.'",
        investigation: "The module's own description states the design choice.",
        solution: "Sentences are scored by how often their words appear in the document, and the best ones are returned in original order.",
        learning: { status: "confirm", text: "Your reasoning for choosing this approach." },
      },
    ],
    results: [
      { label: "Test books in the repository", text: "Frankenstein, Moby Dick and Pride and Prejudice are included as sample texts (books folder)." },
    ],
    limitations: [
      "Summaries are extractive: they select sentences and cannot paraphrase.",
      "The README does not say how PDF layout issues are handled; this has not been checked.",
    ],
    improvements: [
      "Document which hosting setup is live, and why.",
      "Test PDFs with unusual layouts.",
    ],
    aiNote: { status: "none-recorded", text: "The repository does not record any AI assistance. Please confirm how you used AI tools, if at all." },
    contribution: { status: "confirm", text: "Please confirm which parts you wrote and which were provided or generated." },
    related: ["bizlens", "foodlens"],
    analytics: [],
  },

  /* =========================================================
     3. NEBULA
     ========================================================= */
  {
    slug: "nebula",
    title: "Nebula",
    category: "Software & interactive tools",
    status: "Public repository (nebula/ in asteroids) · live demo shows the title only",
    summary: "A strategy and air-combat game: a 100-level campaign of diplomacy, intelligence, air-force management and Pygame combat, built on a Boot.dev Asteroids project.",
    repo: `${GH}/asteroids`,
    demo: "https://nebulagame-seven.vercel.app/",
    screenshot: "/projects/nebula.png",
    screenshotNote: "Live page, captured 13 Dec 2026. The page renders its content with JavaScript, so only the title shows in this capture.",
    intro: "NEBULA grew out of a Boot.dev Python Asteroids project, which the README says still runs. Its game code lives under nebula/ in the asteroids repository.",
    purpose: "The README describes a campaign in which you command Lumeris, the weakest of ten nations, through diplomacy, intelligence, air-force management and combat.",
    users: "Players of strategy games; the README gives play instructions.",
    flow: [
      { label: "Browser", text: "Renders the strategy map and sends actions over HTTP." },
      { label: "API", text: "FastAPI validates requests and redacts unconfirmed intelligence." },
      { label: "Rules", text: "Campaign rules run on the server, on a JSON state dictionary." },
      { label: "Combat", text: "A sortie ticket starts a separate process that writes a result file." },
      { label: "Storage", text: "SQLite persists campaigns and history; analytics reads from it." },
    ],
    features: [
      "A 100-level campaign with ten nations.",
      "Diplomacy: treaties, alliances, partners and escalation to war (commit history).",
      "Strategy web interface with an SVG map.",
      "Pygame air combat, with keyboard controls and a browser combat mode.",
      "Headless simulation used by tests and an autopilot.",
      "Read-only analytics over recorded play.",
    ],
    stack: [
      { group: "Game", items: ["Python 3.13", "Pygame", "uv (dependencies)"] },
      { group: "Server", items: ["FastAPI", "SQLite", "Pandas (analytics)"] },
      { group: "Browser", items: ["HTML", "CSS", "JavaScript modules (no build step)"] },
      { group: "Hosting", items: ["Vercel (front end)", "PythonAnywhere (back end), per commits"] },
    ],
    diagram: "nebula",
    decisions: [
      { title: "Plain JavaScript, not React and Vite", text: "ARCHITECTURE.md: the development environment had no Linux Node.js and the game needs no build step. The API boundary allows a React client later." },
      { title: "Rules only on the server", text: "The browser renders state and sends actions; unconfirmed intelligence is redacted before it leaves the server." },
      { title: "Data-driven campaign", text: "Each level is one line; difficulty, rewards and consequences come from core/missions.py." },
      { title: "Combat as a separate process", text: "A subprocess flies a sortie from a ticket file and writes a result file; the browser applies the result only once." },
    ],
    timeline: [
      { date: "25 Nov 2026", text: "Complete Asteroids game implementation; Pygame game loop." },
      { date: "26 Nov 2026", text: "Pygame air combat built on the Asteroids base classes; game rules, SQLite persistence and Pandas analytics." },
      { date: "26 Nov 2026", text: "FastAPI server and strategy web interface; world, rules, combat and API tests." },
      { date: "26 Nov 2026", text: "Deployment preparation for PythonAnywhere and Vercel; CORS, health check and a missing dependency fixed." },
      { date: "27 Nov 2026", text: "Browser combat: keyboard and touch controls, mission flow and a mobile layout." },
    ],
    challenges: [
      {
        title: "Getting the browser to reach the deployed back end",
        evidence: "Commits on 26 Nov: 'Allow the Vercel origin in CORS, including preflight and error responses', 'Point the frontend at the deployed backend', 'Add /healthz and let it bypass host validation for platform health checks', 'Add uvicorn to requirements for the deployment start command'.",
        investigation: "The commit messages show four separate fixes: cross-origin requests, the back-end address, host validation for health checks, and a missing server dependency.",
        solution: "Each fix is recorded as its own commit.",
        learning: { status: "confirm", text: "What you learned from the deployment fixes." },
      },
      {
        title: "Campaigns that failed to load",
        evidence: "docs/DEVELOPMENT_LOG.md: 'Found and fixed: Aerovant and Drakoria campaigns failing to load; diplomacy defaulting to the player's own nation.'",
        investigation: "The log records the two failures and the wrong default together.",
        solution: "Both were fixed, per the log.",
        learning: { status: "confirm", text: "What you learned from the test that caught this." },
      },
      {
        title: "Tests that found real bugs",
        evidence: "docs/DEVELOPMENT_LOG.md: tests led to fixes for 'a crash applying combat results; two Thalmoran cities drawn in the sea; level 1 being winnable without input.'",
        investigation: "The log attributes these three bugs to the test suite.",
        solution: "Fixed, per the log.",
        learning: { status: "confirm", text: "What you learned from writing the tests." },
      },
      {
        title: "Visual fixes that were not rechecked",
        evidence: "docs/DEVELOPMENT_LOG.md: visual checks led to fixes for overlapping combat HUD text, squashed profile meters and an invisible chart. 'These last fixes were not re-screenshotted.'",
        investigation: "The log says the visual fixes were not verified by a second screenshot.",
        solution: "Not yet verified; listed as an open item.",
        learning: { status: "confirm", text: "What you would do differently." },
      },
    ],
    results: [
      { label: "Development log", text: "51 tests in one stage and 42 in another; a scripted player completing 100 levels on three seeds (log)." },
    ],
    limitations: [
      "The live demo page depends on JavaScript, so its static content is limited.",
      "The README and commit history disagree about the 'Command a wing' option: a commit removes it from the briefing, while the README still describes it. Please confirm which is current.",
      "Analytics outputs are not published; no gameplay logs are shared on this site.",
    ],
    improvements: [
      "A React client, as the architecture notes suggest.",
      "Recheck the visual fixes with fresh screenshots.",
    ],
    aiNote: { status: "none-recorded", text: "The repository does not record AI assistance. Please confirm your use of ChatGPT and Claude, if any." },
    contribution: { status: "confirm", text: "Please confirm what you designed, built and tested, and which parts came from the Boot.dev Asteroids base." },
    related: ["bizlens", "attendance"],
    analytics: ["SQLite persistence", "Read-only SQL extracts", "Pandas metrics"],
  },

  /* =========================================================
     4. ATTENDANCE PLANNER
     ========================================================= */
  {
    slug: "attendance",
    title: "Attendance Planner",
    category: "Software & interactive tools",
    status: "Private repository · live demo (sign-in screen; demo mode without Supabase)",
    summary: "An attendance tracker that reads timetables and attendance from files, calculates attendance and leave, and keeps each student's semesters in a private database.",
    repo: null,
    repoNote: "Private repository, so no public link.",
    demo: "https://attendance-planner-virid.vercel.app/",
    screenshot: "/projects/attendance.png",
    screenshotNote: "Live sign-in page, captured 13 Dec 2026.",
    intro: "The README describes a React and Vite app backed by Supabase. Without Supabase settings it runs in demo mode, with data kept in the browser only.",
    purpose: "Students track attendance across a semester. The README says files are read in the browser, and nothing reaches the tracker until the student reviews and confirms it.",
    users: "Students, with a separate account and data for each.",
    flow: [
      { label: "Import", text: "Excel, CSV, text PDFs read in the browser; scans through Tesseract." },
      { label: "Review", text: "The student checks the extracted timetable before anything is saved." },
      { label: "Calculate", text: "Attendance and absence figures from the confirmed data." },
      { label: "Simulate", text: "Leave planning page: how attendance changes with planned absences." },
      { label: "Store", text: "Supabase tables with row-level security, one set of rules per user." },
    ],
    features: [
      "Timetable and attendance import from several file types.",
      "Review step before data is saved.",
      "Attendance dashboard and reports.",
      "Leave page for planning absences (source: Leave.tsx).",
      "Per-semester JSON download in Settings; the README notes there is no import yet.",
      "Demo mode with no accounts, for trying the app.",
    ],
    stack: [
      { group: "Front end", items: ["React", "Vite", "TypeScript", "Responsive menu and file upload (commit history)"] },
      { group: "Data", items: ["Supabase (Postgres, authentication, storage)", "Row-level security policies"] },
      { group: "Extraction", items: ["Text PDF reading in the browser", "Tesseract OCR for scans"] },
      { group: "Tests", items: ["Unit tests for calculations and file reading", "End-to-end browser tests (desktop and mobile)"] },
    ],
    diagram: "attendance",
    decisions: [
      { title: "Each user sees only their own data", text: "schema.sql enables row-level security on the trackers and history tables, with policies that compare user_id to auth.uid()." },
      { title: "Read before save", text: "Extracted timetables are reviewed by the student before they reach the tracker." },
      { title: "Honest backup statement", text: "The README says history copies live in the same database, so they are not a real backup." },
    ],
    timeline: [
      { date: "9 Dec 2026", text: "Snapshot of the attendance planner (first commit on the repository)." },
      { date: "9 Dec 2026", text: "Production preparation: archiving, production mode and Vercel settings." },
      { date: "9 Dec 2026", text: "Live-site check, responsive menu and touch-sized buttons." },
    ],
    challenges: [
      {
        title: "Turning messy timetables into data",
        evidence: "src/lib/extract/ holds calendar.ts, clean.ts, layout.ts, legend.ts, pdf.ts, table.ts, timetable.ts and validate.ts (repository file tree).",
        investigation: "The file names show extraction split into several stages: reading, layout, cleaning, tables, legends and validation.",
        solution: "Results are validated before the review step; the code is the record of how each stage works.",
        learning: { status: "confirm", text: "What you learned from the extraction problems you met." },
      },
      {
        title: "Protecting each student's data",
        evidence: "supabase/schema.sql: row-level security enabled; policies for select, insert and update on trackers, and select on tracker_history, all limited to auth.uid().",
        investigation: "The schema restricts grants and policies per table and per user.",
        solution: "Tests named 'database access rules' run as part of the test suite, per the README.",
        learning: { status: "confirm", text: "What you learned about access control." },
      },
      {
        title: "Being honest about backups",
        evidence: "README 'Backups' section: history copies live in the same database and 'are not a real backup'; restoration is a manual SQL step.",
        investigation: "The README states the limitation instead of claiming a backup exists.",
        solution: "Listed as a known limit; the README recommends backing up the database and storage bucket separately.",
        learning: { status: "confirm", text: "What you would change first." },
      },
    ],
    results: [
      { label: "Automated tests", text: "Run with npm test and npm run test:e2e, per the README. Results are not recorded in this page." },
    ],
    limitations: [
      "The tracker's history copies share the same database and are not a separate backup.",
      "There is no import for the JSON download yet.",
      "Real accounts need Supabase setup and SMTP for email; the built-in email sender is limited.",
      "The reference workbook comparison uses personal data and is excluded from the repository.",
    ],
    improvements: [
      "A real backup strategy with a tested restore.",
      "Import for the JSON export.",
      "Configure SMTP before other students sign up.",
    ],
    aiNote: { status: "none-recorded", text: "The repository does not record AI assistance. Please confirm." },
    contribution: { status: "confirm", text: "Please confirm what you designed, built and tested, including the database policies." },
    related: ["nebula", "bizlens"],
    analytics: ["Supabase schema", "Row-level security policies"],
  },

  /* =========================================================
     5. CAREERPILOT AI
     ========================================================= */
  {
    slug: "careerpilot",
    title: "CareerPilot AI",
    category: "AI & intelligent applications",
    status: "Local project · live landing page · not production ready · source repository not yet confirmed",
    summary: "An AI career guide for students: job search across public job APIs, resume tools, interview practice and an application tracker, using a local AI model.",
    repo: null,
    repoNote: "No repository for this project has been confirmed. The aiagent repository linked earlier is a different project.",
    demo: "https://careerpilot-six-virid.vercel.app/",
    screenshot: "/projects/careerpilot.png",
    screenshotNote: "Live landing page, captured 13 Dec 2026.",
    extraScreens: [
      { src: "/projects/careerpilot-pages.jpg", alt: "CareerPilot test screenshots of several pages (desktop)", caption: "Pages captured with test data, from the project's docs/screenshots folder." },
      { src: "/projects/careerpilot-mobile.jpg", alt: "CareerPilot test screenshots of several pages (mobile)", caption: "The same pages at mobile width." },
    ],
    intro: "CareerPilot is documented as an AI career companion for students of any field. Its status document describes it as not production ready.",
    purpose: "The README describes a guide for students without a human mentor: job search, resume tools, interview practice and an application tracker.",
    users: "Students looking for internships and first roles.",
    flow: [
      { label: "Request", text: "A chat message or a page action." },
      { label: "Route", text: "Rules decide the intent; job requests run a real search." },
      { label: "Plan", text: "A local model plans the tool steps, or rules are used if the plan is rejected." },
      { label: "Tools", text: "Search, eligibility, save and tracker tools run with checks." },
      { label: "Report", text: "Results are shown with labels for alternatives and unknowns." },
    ],
    features: [
      "Assistant chat with a local AI model, streaming, stop and regenerate.",
      "Job search across Greenhouse, Lever, Ashby and Arbeitnow public APIs (Adzuna optional), with India and Hyderabad filters.",
      "Saved searches with in-app alerts; application tracker with reminders.",
      "Resume readability checks, PDF export, resume and portfolio builders.",
      "Interview practice and networking drafts (nothing is sent).",
      "Account privacy: data per user, download and deletion.",
    ],
    stack: [
      { group: "Back end", items: ["FastAPI", "SQLAlchemy", "Alembic", "SQLite", "uv"] },
      { group: "Front end", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { group: "AI", items: ["Ollama (local, 127.0.0.1 only)", "qwen3.5:4b model", "Cloud AI turned off by the project rules"] },
      { group: "Hosting", items: ["Vercel (live landing page)", "Public deployment and PostgreSQL not yet prepared (status note)"] },
    ],
    diagram: "careerpilot",
    decisions: [
      { title: "A local model only", text: "The status note says the AI runs on Ollama on 127.0.0.1, and cloud AI is off by project rule." },
      { title: "Rules before the model", text: "Job requests are routed by rules; the model does not write listings. Its planner is checked and rules are the fallback." },
      { title: "Model output is checked", text: "Invalid plans, unknown tools or bad arguments fall back to rules." },
    ],
    timeline: [
      { date: "Nov 2026", text: "Development in the local project folder; the status note is dated 29 Nov 2026." },
      { date: "29 Nov 2026", text: "Genie refusal bug found and fixed; real browser run of 28 checks passed." },
    ],
    challenges: [
      {
        title: "The assistant refused a simple request",
        evidence: "PROJECT_STATUS.md, 'Genie refusal bug (fixed 2026-11-29)'.",
        investigation: "The note gives the cause: a phrase naming job sites had no listing word, so the rules sent it to the model, which refused. Follow-up messages could also drop filters.",
        solution: "Naming a job site now runs a search, earlier filters are kept from earlier messages, and the regular expression was anchored. The note says a cold India search fell from 317 seconds to 24 seconds.",
        learning: { status: "confirm", text: "What you learned from tracing the refusal." },
      },
      {
        title: "A planner that chose the wrong tools",
        evidence: "PROJECT_STATUS.md: 'Real planner (evals/planner.py, 6 cases): exact tool list 3/6; misses added check_eligibility twice…'. Planning took 22–50 seconds.",
        investigation: "The evaluation shows the model's plans matched the exact tool list in three of six cases.",
        solution: "Not solved in the record. The note says the repeated-task plan was rejected and rules were used, and the cause was 'not examined'.",
        learning: { status: "confirm", text: "What you would test next." },
      },
      {
        title: "The local model as a dependency",
        evidence: "PROJECT_STATUS.md: 'Ollama must be running with qwen3.5:4b'; 'PostgreSQL and public deployment not prepared (docs/DEPLOYMENT.md)'.",
        investigation: "The app stops working if the local model is not running.",
        solution: "Not solved for public use; listed as an open item.",
        learning: { status: "confirm", text: "What you learned about running models locally." },
      },
      {
        title: "No repository history yet",
        evidence: "PROJECT_STATUS.md: 'Git: branch main, no commits; all files untracked.'",
        investigation: "The project has no commits on record.",
        solution: "Not solved in the record; a repository is needed before a public GitHub link can be shown.",
        learning: { status: "confirm", text: "Whether you want to create a public repository." },
      },
    ],
    results: [
      { label: "Feature browser run (before the redesign)", text: "19 passed and 1 failed (a saved search not shown after a change)." },
      { label: "Genie run after the refusal fix", text: "5 requested prompts and the original message: 28 of 28 passed." },
    ],
    limitations: [
      "Not production ready; the status note lists partial and unbuilt features, including Adzuna attribution, email and public deployment.",
      "Eligibility and matching rely on wording patterns and can misread.",
      "The planner's plans are not always correct, and planning is slow.",
    ],
    improvements: [
      "Create a repository and make the history public, if you choose.",
      "Prepare public deployment with PostgreSQL (docs/DEPLOYMENT.md).",
      "Investigate the rejected plans and the planner evaluation misses.",
    ],
    aiNote: { status: "partial", text: "The project's status note sets rules for an AI assistant: no paid or cloud AI, nothing sent without the user, and no commit without approval. Which parts used AI assistance is not recorded; please confirm." },
    contribution: { status: "confirm", text: "Please confirm what you designed, built and tested." },
    related: ["bizlens", "sahay"],
    analytics: [],
  },

  /* =========================================================
     6. FOODLENS 2.0
     ========================================================= */
  {
    slug: "foodlens",
    title: "FoodLens 2.0",
    category: "Data & information analysis",
    status: "Public repository · frontend prototype · BigQuery not connected",
    summary: "A food-delivery analytics front end comparing four apps, with executive, market, customer, sentiment, forecast, simulator and analyst pages.",
    repo: `${GH}/foodlens-2.0`,
    demo: "https://foodlens-2-0.vercel.app/",
    screenshot: "/projects/foodlens.png",
    screenshotNote: "Live Executive page, captured 13 Dec 2026.",
    extraScreens: [
      { src: "/projects/foodlens-market.png", alt: "FoodLens market comparison page", caption: "Market comparison page (screenshot from the repository's docs)." },
      { src: "/projects/foodlens-customers.png", alt: "FoodLens customer intelligence page", caption: "Customer intelligence page (repository screenshot)." },
      { src: "/projects/foodlens-predictive.png", alt: "FoodLens predictive intelligence page", caption: "Predictive intelligence page (repository screenshot)." },
    ],
    intro: "The README calls FoodLens 2.0 an editorial, ledger-style analytics front end comparing Swiggy, Zomato, EatSure and Magicpin. It is built with React 19, TypeScript, Vite, Tailwind CSS v4 and Recharts.",
    purpose: "The project turns figures from an existing Looker Studio report into a set of analysis pages, and shows where the figures and the report disagree.",
    users: "Not stated in the README.",
    provenance: {
      title: "Where the figures come from",
      text: "The real figures were copied from an existing Looker Studio report (market_overview.pdf, per snapshot.ts). The original source of that report's data is unknown. The README labels every figure as REPORT (copied), DERIVED (calculated from report figures) or DEMO (placeholder, not a finding).",
    },
    flow: [
      { label: "Report", text: "Figures copied from a Looker Studio report (snapshot.ts)." },
      { label: "Derive", text: "Shares, averages and comparisons calculated in the front end." },
      { label: "Demo", text: "Deterministic placeholder data for pages the report does not cover." },
      { label: "Future", text: "A back end would run the SQL and return the same data shapes." },
    ],
    features: [
      "Executive page with revenue, orders, ratings and a league table.",
      "Market comparison, customer intelligence (RFM, cohorts), customer voice (complaints).",
      "Predictive page with forecast bands and a backtest scoreboard (placeholder data in the front end).",
      "Business simulator with stated assumptions.",
      "AI analyst page built from scripted intents (not a language model).",
    ],
    stack: [
      { group: "Front end", items: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Recharts", "Lucide icons"] },
      { group: "Planned back end", items: ["Cloud Run or Cloud Functions (suggested in the README)", "BigQuery (not connected)", "BigQuery ML ARIMA_PLUS (planned)"] },
    ],
    diagram: "foodlens",
    decisions: [
      { title: "Never query BigQuery from the browser", text: "The README says a back end should hold the service account; the browser calls /api endpoints only." },
      { title: "A swap point for data", text: "The UI consumes one Dataset interface in repository.ts; demo data falls back per endpoint." },
      { title: "Placeholders are labelled", text: "Demo data is marked as not a finding, so it cannot be mistaken for a result." },
    ],
    timeline: [
      { date: "5 Oct 2026", text: "First commit: the repository has a single commit." },
    ],
    challenges: [
      {
        title: "Figures that did not agree with each other",
        evidence: "src/data/snapshot.ts comments and the DATA_AUDIT list.",
        investigation: "Four issues were found by checking copied figures against each other: an average rating of 13.85 (above a 5-point scale), an average order value of ₹3,204 (revenue ÷ orders gives ₹648), a Magicpin order count of 6, and two complaint definitions.",
        solution: "The audit is shown in the app. The README lists the fixes as still to do, once live data is connected.",
        learning: { status: "confirm", text: "Who carried out the audit, and what you learned from it." },
      },
      {
        title: "Analysis without a live data source",
        evidence: "README 'Connecting BigQuery (next stage)': a checklist with every item unticked.",
        investigation: "Every page runs on copied or placeholder figures.",
        solution: "Not solved in the record. The SQL in queries.ts has not been run.",
        learning: { status: "confirm", text: "What you would do first to connect the data." },
      },
      {
        title: "An 'analyst' that is not a language model",
        evidence: "README and analyst/engine.ts: 'scripted intents → Brief objects'; the /api/ask endpoint with BigQuery tool use is still to do.",
        investigation: "The analyst page answers from prewritten rules.",
        solution: "Documented as scripted; the language-model version is planned.",
        learning: { status: "confirm", text: "How you described the analyst to visitors and why." },
      },
    ],
    results: [
      { label: "Executive figures in the copied report", text: "Each app holds between 24.5% and 25.5% of FY2025 revenue (calculated from the copied figures)." },
    ],
    limitations: [
      "All real figures are copied from a report of unknown origin; they are not independently collected data.",
      "BigQuery is not connected; the SQL has not been run.",
      "Predictive and simulator pages use placeholder assumptions.",
      "The git history is a single commit, so the development history cannot be traced.",
    ],
    improvements: [
      "Connect a back end and run the SQL against real data.",
      "Fix the four audit issues in the source data.",
      "Replace the scripted analyst with a model that calls BigQuery.",
    ],
    aiNote: { status: "none-recorded", text: "The repository does not record AI assistance. Please confirm." },
    contribution: { status: "confirm", text: "Please confirm who built the report, the front end and the audit." },
    related: ["bizlens", "attendance"],
    analytics: ["Business questions", "KPI definitions", "SQL written, not run", "Looker Studio figures", "Data-quality audit"],
  },

  /* =========================================================
     7. SAHAY AI
     ========================================================= */
  {
    slug: "sahay",
    title: "SAHAY AI",
    category: "Accessibility & assistive technology",
    status: "Public repository · prototype · live link requires sign-in",
    summary: "An assistive prototype: SignConnect recognises nine isolated Indian Sign Language greetings, HomeGuard flags possible hazards in room photos, and a caregiver view shows simulated alerts.",
    repo: `${GH}/sahay-ai`,
    demo: "https://sahay-ai-abvsgwcqrc9plwyxfnzxtl.streamlit.app/signconnect",
    demoNote: "The demo link redirects to a sign-in page at the time of checking.",
    screenshot: "/projects/sahay-home.png",
    screenshotNote: "Home page from a local run of the app. The demo link needs sign-in. The images shown in the app are illustrations for this prototype.",
    intro: "SAHAY AI is a free assistive-technology prototype. Its README states its limits as clearly as its features.",
    purpose: "The README describes a prototype for ISL sign demonstration, home hazard checks, visual alerts and a caregiver view.",
    users: "The README describes a caregiver view; the intended users are not further defined in the documents I read.",
    flow: [
      { label: "Record", text: "The browser records 32 frames of a sign." },
      { label: "Landmarks", text: "MediaPipe hand landmarks become 16 features (shape, orientation, movement)." },
      { label: "Classify", text: "An SVM classifies the sign; unknown signs are rejected by distance and confidence." },
      { label: "Speak", text: "The text is spoken by the browser." },
      { label: "HomeGuard", text: "Room photo → YOLOv8n → rules over user-marked zones → report." },
    ],
    features: [
      "SignConnect: nine isolated greetings (Alright, Good Morning, Good afternoon, Good evening, Good night, Hello, How are you, Pleased, Thank you).",
      "HomeGuard: photo analysis for possible hazards near a marked walking path and doorway.",
      "Simulated alerts and acknowledgements; caregiver requests.",
      "Public mode: a temporary database per browser session, and model training switched off.",
      "Reports as text only: no photos or video are stored.",
    ],
    stack: [
      { group: "App", items: ["Python", "Streamlit", "SQLite"] },
      { group: "Recognition", items: ["MediaPipe hand landmarks", "Support vector machine (joblib model)", "Training data from the Zenodo INCLUDE greetings dataset"] },
      { group: "Hazards", items: ["YOLOv8n object detection", "Rules over user-marked zones"] },
    ],
    diagram: "sahay",
    decisions: [
      { title: "No cloud AI", text: "ARCHITECTURE.md: fonts and icons are local, and recognition runs offline." },
      { title: "Temporary data in public mode", text: "The handover lists the shared database risk, and public mode gives each session its own temporary database." },
      { title: "Wording corrected", text: "The handover changed 'video stays on this computer' because it would be false online." },
      { title: "Unwanted label removed", text: "The original model had a tenth label, 'thank u', and the new model was retrained with nine." },
    ],
    timeline: [
      { date: "7 Dec 2026", text: "Development folder with the first prototype; the Dev Container folder was added." },
      { date: "7 Dec 2026", text: "Hosted prototype commit; repository has two commits on record." },
    ],
    challenges: [
      {
        title: "Making a shared demo safe for visitors",
        evidence: "docs/HANDOVER.md audit table: 'One shared database for all visitors if deployed'; SAHAY_PUBLIC=1 gives each browser session a temporary database; visitors could retrain the shared model, now switched off in public mode.",
        investigation: "The handover lists what would have happened online without these changes.",
        solution: "Public mode, temporary databases and switched-off training, as listed.",
        learning: { status: "confirm", text: "What you learned about privacy in a demo." },
      },
      {
        title: "A model with a label it should not have",
        evidence: "docs/HANDOVER.md: 'Original model contains a tenth label, \"thank u\" (retrained from Teach signs)'. The new model has nine labels.",
        investigation: "The label was found in the original model during the audit.",
        solution: "The new model has nine labels; the original was left untouched and not uploaded.",
        learning: { status: "confirm", text: "What you learned from retraining." },
      },
      {
        title: "Testing HomeGuard on photos without ground truth",
        evidence: "docs/HOMEGUARD_TEST.md: five indoor photos, judged by eye; 'no labelled ground truth, so no accuracy figure'. The table shows missed objects and a sofa labelled as a bed.",
        investigation: "The test shows detections, misses and wrong labels for each photo, and says the rooms are tidy, not hazardous.",
        solution: "The result is reported as a judgement, not an accuracy figure. The note says the test names Claude as the reviewer.",
        learning: { status: "confirm", text: "How you would test this properly next time." },
      },
      {
        title: "Recognition that has not been measured",
        evidence: "docs/LIMITATIONS.md: 'Webcam accuracy has not been measured'; not tested: real webcam signing, new signers, offline use.",
        investigation: "The limitation is stated in the docs.",
        solution: "Not solved. Testing with Deaf signers and ISL experts is listed as not done.",
        learning: { status: "confirm", text: "Who you would ask to test it." },
      },
    ],
    results: [
      { label: "Automated tests", text: "Synthetic data tests for the classifier and hazard rules; the page tests show every page renders (LIMITATIONS.md)." },
      { label: "Browser check", text: "Eight pages at laptop and phone widths in headless Edge (HANDOVER.md)." },
    ],
    limitations: [
      "SignConnect recognises nine isolated signs; it does not translate sentences.",
      "Not a translator, medical device, safety certification or emergency service.",
      "Alerts and caregiver delivery are simulated.",
      "Hazard checks rely on zones the user draws; clutter is a count of known items.",
      "No live deployment is recorded in the handover, although a Streamlit link exists. Please confirm the status.",
    ],
    improvements: [
      "Measure webcam accuracy with new signers.",
      "Test with Deaf signers and ISL experts.",
      "Add sound classification and spill or cable detection (planned, not built).",
    ],
    aiNote: { status: "partial", text: "The HomeGuard test names Claude as the reviewer of its photo results. Other AI assistance is not recorded; please confirm." },
    contribution: { status: "confirm", text: "Please confirm what you designed, trained, tested and wrote." },
    related: ["bizlens", "careerpilot"],
    analytics: [],
  },
];

export const bySlug = (slug) => PROJECTS.find((p) => p.slug === slug);
