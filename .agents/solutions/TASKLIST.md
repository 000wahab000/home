# 3Blue1Brown x CS1.6 Portfolio Project - Comprehensive Tasklist

This document serves as the master tasklist and historical log for the project, tracking every feature implemented and all planned future integrations.

## Phase 1: CS 1.6 Themed Base (Historical - Roman Mendaliev's Commits)
*Initial foundation establishing the CS 1.6 theme, basic UI responsiveness, and core dialog systems.*

- [x] **Core Architecture & UI**
  - Initialized base project structure (`index.html`, `script.js`, `styles.css`).
  - Set up base CS 1.6 themed UI elements (menus, interactive dialogs, strange boxes).
  - Improved mobile responsiveness (adjusted margins, menu placement, and dialog scaling for mobile devices).
  - Added visual sprayprint image filters and corrected CSS color inconsistencies.
  - Implemented the "New Game" and "Options" interactive dialogs with styling.
- [x] **Interactions & Media**
  - Replaced the initial GIF intro with a high-performance WebM format.
  - Added preloading functionality for background images, intro videos, and UI assets to prevent flickering.
  - Integrated immersive audio: sounds for menu clicks, dialog closing, CS "Go" sound on start, and chicken kill sounds on specific picture clicks.
- [x] **Server List Simulation**
  - Implemented the "Servers" dialog simulating a classic server browser for project links.
  - Created a dynamic server refreshing simulation.
  - Registered links and servers (e.g., suickage, codemagics/kodifix, asd.lol).
- [x] **Repository Maintenance**
  - Generated `README.md`, added copyright notices, and applied an MIT `LICENSE`.

---

## Phase 2: Node-Based Portfolio Evolution (Wahab's Commits)
*Massive refactoring to convert the CS 1.6 base into an interactive, node-based portfolio web.*

- [x] **Node Engine & Navigation (Commits `eba1380` - `51e9bbb`)**
  - Transitioned the entire UI to a node-based visual mapping system connecting parent and child nodes.
  - Built a robust dialog management system and interactive modal systems.
  - Implemented a viewport pan and zoom controller for navigating the expansive node web.
  - Visual mapping lines dynamically connect child nodes to their respective parent hubs.
- [x] **Visual Enhancements & Interactivity (Commit `3577205` & `ea6b51c`)**
  - Engineered an interactive click-highlight effect where nodes light up upon interaction.
  - Recalculated node spacing to ensure sprawling web layouts don't overlap visually.
  - Fixed horizontal and vertical scaling algorithms to expand the left-side layout for maximum spaciousness.
- [x] **Personalization & Custom Logic (Commit `1aa1047` - 12 files changed, 935 insertions)**
  - Added extensive node subclasses.
  - Integrated extensive personal imagery (Dusty, Misty, long hair mode, buzz cut mode, hat mode).
  - Passed deep context to AI models by updating `notepad.txt` and integrating custom AI agent skills (`ponytail/SKILL.md` and `AGENTS.md`).
- [x] **Content Expansion (Commit `4ed88e8` - 4 files changed, 350 insertions)**
  - Embedded a Spotify playlist widget directly adjacent to the Options dialog.
  - Added live contribution metrics (GitHub, LeetCode) and updated their UI color schemes.
- [x] **Architecture Refinements & Bug Fixes (Commit `a11b1b2`)**
  - Refactored layout grids heavily, moving from a 1x9 to a 4x4 line layout in `script.js` (31 insertions, 3 deletions).
  - Addressed memory usage and layout rendering speeds.
- [x] **Production Optimization & CI/CD (Commits `633a057`, `7093800`, `8a6cca2`, `70b9192`)**
  - **Performance:** Reduced live API call frequency to drop latency significantly (from ~5s to ~1s). Applied heavy optimization techniques across the codebase.
  - **Linting:** Set up continuous integration using a Deno workflow (`.github/workflows/deno.yml`) for automated linting and testing.
  - **Deployment:** Created a GitHub Actions workflow (`.github/workflows/deploy.yml`) to automatically deploy to GitHub Pages on push.
  - **Analytics:** Implemented Cloudflare Web Analytics in `index.html` to track live portfolio visitor metrics.

---

## Phase 3: "Crazy Good" Future Integrations (Pending Development)
*Upcoming features targeting extreme interactivity and advanced functionality.*

- [x] ~~**3Blue1Brown Engine Integration**~~ *(Removed per user request to clean up layout)*

- [ ] **Voice Recognition Integration**
  - [ ] Request and manage microphone permissions via browser APIs.
  - [ ] Integrate Web Speech API (or a robust external STT model).
  - [ ] Map specific vocal commands (e.g., "Open Options", "Zoom In", "Go to Projects") directly to UI functions and node navigation.
- [ ] **Face Tracking Integration**
  - [ ] Set up webcam permission and invisible video streaming elements.
  - [ ] Integrate a face tracking library (e.g., MediaPipe Face Mesh or tracking.js).
  - [ ] Map facial movements (e.g., head tilt, eye gaze) to viewport panning, allowing the user to explore the node web just by moving their head.
- [ ] **Certifications Node Expansion**
  - [ ] Gather all certification images, PDFs, and verification links.
  - [ ] Create a new high-level parent node specifically labeled "Certifications".
  - [ ] Populate the cluster with stylized sub-nodes for each individual certificate, opening rich dialogs upon click.
- [ ] **Tachiyomi Integration**
  - [ ] Investigate Tachiyomi extension mechanics to parse and integrate manga reading/tracking into the portfolio.
  - [ ] Build a dedicated node/UI to display live scraped content or personal reading lists.
- [ ] **Live Projects Demo Showcase**
  - [ ] Set up interactive environments or iframes for live project demonstrations.
  - [ ] Link live demos seamlessly to their respective project nodes in the web.
- [x] **Spotify Widget Cleanup**
  - [x] Fixed Spotify popup clipping bug — popup now appends to `document.body` with `position:fixed`, escaping all `overflow:hidden` ancestors in the node layer.
  - [x] Fixed re-entry bug — `data-part` attribute no longer mutated on Spotify nodes, so exiting and re-entering Workings Mode works correctly. URL key stored in `data-spotify-key` instead.
  - [x] Popup closes on click-outside (delegated listener, auto-removed).
  - [x] Disc spin animation matches theme. Audio player scales correctly within the CS 1.6 aesthetic.
- [x] **Mobile Interface Overhaul**
  - [x] Added `@media (max-width: 480px)` rules: menu scales to `26px`, dialogs fill viewport width, servers table collapses description column on tiny screens.
  - [x] "See The Workings" menu item hidden on phones — node graph is not usable at mobile scale.
  - [x] Dialogs capped at `92dvh` with `overflow-y: auto` to prevent off-screen overflow.
- [x] **Voice Recognition Integration**
  - [x] Integrated native Web Speech API (zero dependencies).
  - [x] Microphone button (🎙) fixed bottom-right; pulses red while listening; hidden if browser unsupported.
  - [x] Commands: "open options", "open new game", "open servers", "quit", "close", "workings", "see the workings", "zoom in", "zoom out".
  - [x] Toast notification shows recognised transcript (✓ matched, ? unmatched).
- [x] **LCD Stats Hub Node**
  - *Visible only in Workings Mode. A new top-level standalone hub node (same tier as `hub-math`) wired in with its own Bezier wire color.*
  - [x] Add `hub-lcd` DOM node to `index.html` following the `hub-math` pattern (`data-part="lcd-stats"`).
  - [x] Wire `hub-lcd` into `hubTargets` in `script.js` with a fixed floating position (e.g., bottom-left of viewport).
  - [x] Assign a unique wire color for `hub-lcd` in `drawWires()` (do NOT invent — match real LCD blue backlight: `rgba(100,180,255,0.8)`).
  - [x] Add `#hub-lcd` CSS block in `styles.css`: LCD aesthetic blended with CS 1.6 UI — dark screen, blue backlight glow, dot-matrix / monospace font, green PCB-style border.
  - [x] Implement `injectLcdStats()` in `script.js`: renders stats screen inside the node body. Auto-cycles through stat screens on a timer (like a real LCD rotating display). Click manually advances to next screen. Hover shows tooltip with extra detail.
  - [x] **Stat screens (working model — real data wired in later):**
    - Screen 1 — Visitors: `VISITORS` / `SESSIONS` (placeholder `0` until Cloudflare proxy is set up)
    - Screen 2 — Performance: page load time + Time to First Byte from `performance.getEntriesByType('navigation')[0]`
    - Screen 3 — Memory: `performance.memory.usedJSHeapSize` (Chrome only, graceful fallback)
    - Screen 4 — Uptime / Timestamp: current date + time rendered in real-time
  - [x] Stop/clear the LCD timer in `exitWorkingsMode()` (same cleanup pattern as RAF loop for `hub-math`).
  - [ ] **Cloudflare data (deferred):** Visitor/session counts are `0` placeholders. Real data requires a serverless proxy (Cloudflare Worker or Vercel function) to safely call the Cloudflare Analytics API — build this separately once working model is confirmed.

---

## Phase 4: UX Overhaul & Rich Media Showcase (Pending Clarification / Development)
*Addressing scattered layout, adding collapsible subsections, rich project media, and organized expand-on-demand nodes.*

- [ ] **Collapsible Subsection System (Global)**
  - [ ] All subsections/child nodes should be collapsed by default — only the top-level parent hub nodes are visible at start.
  - [ ] Each parent hub has an expand/collapse toggle button. Clicking it reveals or hides all its child nodes and connecting wires.
  - [ ] "Collapse All" global button to fold every open subsection back to just top-level hubs.
  - [ ] Collapsed state should animate smoothly (nodes shrink/fade, wires retract) rather than popping in/out.
  - [ ] Collapsed state persists per-session (remember which hubs the user opened).

- [ ] **Certifications — Expand-on-Demand**
  - [ ] Certs are NOT open by default. A single "Certifications" parent hub button is shown.
  - [ ] Clicking the hub reveals individual cert sub-nodes (one per certificate).
  - [ ] Each cert sub-node opens a rich dialog: cert image/PDF viewer + verification link.
  - [ ] Gather all cert images, PDFs, and verification URLs before implementing. *(Clarification needed — see questions below)*

- [ ] **Social Links — Expand-on-Demand**
  - [ ] GitHub, LinkedIn, Twitter/X (and any other socials) are grouped under a single "Socials" parent hub.
  - [ ] Hub is collapsed by default; clicking it reveals the individual social sub-nodes.
  - [ ] Each sub-node opens its respective profile (tab/link), not inline content.
  - [ ] *(Clarification needed: exact list of socials to include)*

- [ ] **Projects — Dual-Category Expand-on-Demand**
  - [ ] Projects hub splits into two sub-categories: **Ongoing** and **Done/Completed**.
  - [ ] Both sub-categories are collapsed by default under the Projects hub.
  - [ ] Clicking "Ongoing" expands only the in-progress project nodes; clicking "Done" expands only the completed ones.
  - [ ] Each project node opens a rich showcase dialog (see media section below).

- [ ] **Project Showcase — Video & GIF Media Integration**
  - [ ] For each project node dialog, embed a video/GIF showcase of the project working.
  - [ ] User will supply video files per project — these get embedded as `<video>` elements (autoplay, loop, muted) or `<img>` for GIFs.
  - [ ] *(Clarification needed: list of projects + which are ongoing vs done, and which media files go with each)*

- [ ] **ML Project — Manim-Style Mathematical Showcase**
  - [ ] The Draw-C-AI / KNN ML project node gets a special showcase section.
  - [ ] Embed GIFs/videos showing the ML model working in action.
  - [ ] Include a Manim-rendered (or Manim-style canvas) animation explaining the mathematical intuition (how the algorithm works visually).
  - [ ] User will supply the GIF/video files. Manim animations to be generated separately and exported as video/GIF.
  - [ ] *(Clarification needed: which specific ML aspects to animate — KNN decision boundary? pixel distance? vote weights?)*

- [ ] **Collapse/Expand All Controls**
  - [ ] A persistent UI control (e.g., small button panel in a corner) with:
    - "Expand All" — opens all subsections across all hubs.
    - "Collapse All" — closes all subsections, returns to top-level-only view.
  - [ ] Individual hub headers retain their own toggle independent of the global control.

---

## .session — 2026-08-25 02:27 IST
- **Date & Time:** 2026-08-25 02:27 IST
- **Action:** Refactoring codebase to execute `/ponytail-audit` optimizations (-427 lines).
  - Removing static HTML node graph shells in `src/index.html`.
  - Removing dead certificate placeholder nodes (`cert-extra1`, `cert-extra2`) in `src/index.html`.
  - Removing the 63-line AABB box de-overlap repulsion physics loop in `src/script.js`.
  - Simplifying verbose DOM `createElement`/`appendChild` chains into `innerHTML` template strings in `src/script.js`.
  - Removing redundant `.close` and cancel click listeners across dialog initializers in `src/script.js`.
  - Replacing hand-rolled `HH:MM:SS` string padding in `updateScreen()` with `toLocaleTimeString('en-GB')`.


## .session — 2026-08-25 02:50 IST
- **Date & Time:** 2026-08-25 02:50 IST
- **Action:**
  - Added explicit click handlers for `Cancel` and `OK` buttons across all `.cs-dialog` windows (`new-game-dialog`, `options-dialog`, `quit-dialog`) so clicking `Cancel` closes the dialog cleanly.
  - Adjusted certificate grid launcher math: moved `hub-certs` to `y: -0.85vh`, shifting all 6 certificate cards cleanly into the top-right space far above `hub-opt`.
  - Removed Spotify album widgets (`node-opt-music` and 15 album grandchild nodes) from `src/index.html` and `src/script.js`.
- **Rationale:** Resolve dialog cancel button click handler regression, eliminate unnecessary Spotify widget bloat, and fix certificate node cluster vertical spacing.

## .session — 2026-08-31 02:20 IST
- **Date & Time:** 2026-08-31 02:20 IST
- **Action:** Updated the project showcase list in `src/index.html` with current GitHub repositories from `000wahab000` researched via `/last30days`.
  - Added new active projects: `Evolution`, `UrbanFloodNowcasting`, `Draw-C-Ai`, `LLM`, `Research_Labs`, and `Refino`.
  - Replaced generic profile URLs with direct, exact repository URLs for all 13 projects.
  - Synchronized server item counter from `Servers (8)` to `Servers (13)`.
- **Rationale:** Refresh portfolio project listings to reflect real, active GitHub repositories and accurate tech stacks.





## Session 2026-10-07: three-layer portfolio, slice 1 (Claude orchestrator + Sonnet/Haiku workers)
- Layer 1 resume landing (`#resume-layer`): HTML copy of the LaTeX resume, `src/resume.pdf` download, CSS-3D tilt, pack-into-CS-card morph, card flip, `#card`/`#web` hashes. The intro video now plays only on Enter (`enterWeb`) and waits for `ended`, replacing the fixed 5.1s timer.
- Layer 2 Field Manual v1: `src/manual.js` + `src/manual.css`, lazy-loaded from the resume bar or `#manual`. It's a booklet built from the resume DOM; original text only, no CS names or art.
- Fixes: `okJson` (rate-limit errors no longer cached), rAF-coalesced `drawWires`, lazy cert images, mobile width for issues/certs dialogs, `100dvh`, lining numerals on the resume.
- CI: `node -c src/script.js` gate in deploy.yml.
- TODO: phone gyro tilt; drag-to-pack gesture; test the manual's inner spreads and page turns by hand; escape the pre-existing `innerHTML` from GitHub/LeetCode data; compress background.png and the cert PNGs; layer switcher from layer 3 back to 1/2.
- 2026-10-07 (later): user asked for the resume itself to be the card. Removed the separate CS card, Pack and Enter. Now drag/swipe (or Flip / f key) spins the sheet in 3D; the back is a CS panel with a yellow handwritten note ending ':D', and 2.4s later the CS menu opens. Phones: bottom-sticky bar, horizontal swipe flips.
