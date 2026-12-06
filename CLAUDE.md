# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A personal portfolio site styled as the Counter-Strike 1.6 main menu (forked from a CS1.6 menu project, using the `cs16.css` library from jsDelivr). It's plain static HTML/CSS/JS in `src/` with **no build step, no package.json, no dependencies**. Vanilla JS only. Don't add external libraries.

## Commands

- **Run locally:** serve `src/` with any static server, e.g. `npx serve src` or `python -m http.server -d src`. Opening `index.html` directly mostly works, but `fetch` calls behave better over http.
- **Syntax check (mandatory after every JS edit):** `node -c src/script.js`. There are no tests and no linter, so this is the only automated check. A broken parse leaves the site frozen on the intro video.
- **Deploy:** pushing to `main` triggers `.github/workflows/deploy.yml`, which publishes `src/` to GitHub Pages. Every push to main goes live.

## Architecture

The whole app is three files: `src/index.html`, `src/script.js` (~1650 lines), and `src/styles.css`.

**Product vision:** three layers: (1) resume, (2) a game-manual layer "inspired by" the CS 1.5 manual (original text/art only, no scans or logos), (3) the full interactive CS site. Each layer loads lazily; the resume must be readable instantly.

**Layer 1: resume (landing).** `#resume-layer` in `index.html` holds a static HTML copy of the LaTeX resume (`src/resume.pdf` is the download). The sheet itself is the card: `#resume-card3d` wraps the sheet (front) and `.resume-back` (a CS panel with a handwritten yellow note). `initResumeLayer(onEnter)` in `script.js` handles hover tilt, drag/swipe-to-spin that snaps to 0 or 180°, the Flip button and `f` key, and the `#web` / `#manual` hashes. It uses CSS 3D only, no three.js. Landing on the back waits about 2.4s, then calls `enterWeb()`, which plays the intro video and then opens the CS menu. The manual builds from the sheet's DOM, so edit content only in the sheet.

**Layer 3 has two UI parts:**
1. **CS menu + dialogs.** The main menu opens CS-styled dialogs (`new-game-dialog`, `options-dialog`, `quit-dialog`, `servers-dialog`, `issues-dialog`, `certs-dialog`). Each has an `init*Dialog()` function at the top of `script.js`. Menu clicks dispatch through a `switch` on the menu item's action inside the big `DOMContentLoaded` handler.
2. **"Workings Mode."** This is a node-graph view (`enterWorkingsMode` / `exitWorkingsMode`). The viewport zooms out and hub and child nodes fly out around it, joined by bezier wires. Pan and zoom use JS state (`panX`, `panY`, `currentScale`, `applyTransform`, `animateTo`), not CSS class toggles. `#nodes-layer` shares the same transform as `#app-viewport`, so both use the same coordinates. The background grid is its own `#grid-canvas` layer.

**Node system rules:**
- `index.html` contains only **empty shell** node divs with `data-dialog` (the source dialog id) and `data-part` (which slice of it to show). Don't put content inside the node bodies.
- At runtime, `injectDialogClone(node)` clones the live dialog (`cloneNode`) and extracts the subtree for that `data-part`. Special parts are routed to their own injectors first: `injectSocialPreview`, `injectLcdStats`, and the GitHub calendar and LeetCode donut renderers. When you add a node, add the shell div plus a `data-part` that the injector handles. Don't duplicate content in the HTML.
- Hierarchy: hub nodes (`hub-*`) → child nodes (`node-<hub>-<part>`) → grandchildren (identified by `data-parent`, e.g. the social previews under `node-opt-bio`).
- `flyOutNodes()` places nodes using a hardcoded `hubTargets` map plus a dynamic stacking cursor for children.
- `drawWires()` is stateless and gets rebuilt on every drag event and when the mode is entered. It finds the nearest port pair each time (`getPorts`, `nearestPair`, `drawWire`). Don't cache wire paths.
- Selection: a single click selects or deselects a node (dragging more than 5px doesn't count as a click). A double-click opens the parent dialog, or opens a URL from `SOCIAL_URLS` for social, project, and Spotify nodes. Hub accent colors are in `HUB_COLORS`, and children inherit their hub's color.

**Live data:** `script.js` fetches the GitHub API (user `000wahab000`), a GitHub contributions API, and LeetCode APIs (user `wahab_shaikjh`) straight from the browser. Results are cached or throttled to keep the number of calls down. There's also a voice-command module (`COMMANDS` and `dispatch()`) near the end of the file, and Cloudflare Web Analytics is loaded in `index.html`.

## Project rules (from `.agents/AGENTS.md` and `notepad.txt`)

- Take a minimal-diff approach ("ponytail" lazy senior dev: `.claude/skills/ponytail/SKILL.md`, mirrored from `.agents/skills/ponytail/`, so keep the two in sync). Reuse existing helpers, don't add abstractions nobody asked for, and prefer deleting code to adding it.
- Read `.agents/agent_fuckups.md` and `.agents/solutions/*.md` before editing. Known past incidents:
  - **Edit one file per tool call.** Mixing CSS edits into a `script.js` edit has corrupted the file before.
  - **Keep function headers intact.** A replacement that dropped `function renderCalendarGrid(...)` left orphan statements and broke the whole site. Make sure edit boundaries include the full function signature line.
- Explain the plan and get confirmation before coding. Ask targeted questions when the scope is unclear.
- Don't make unrequested visual or structural changes to the CS 1.6 theme. Fix layout bugs by remapping coordinates or layering containers, not by removing features.
- Don't invent color schemes for things that have a real-world reference (CS 1.6, Manim/3b1b, Spotify, GitHub). Match that thing's actual palette.
- After a task: if the fix wasn't obvious, add a recipe to `.agents/solutions/<topic>.md`. Log agent mistakes in `.agents/agent_fuckups.md`. Log what the session did in `.agents/solutions/TASKLIST.md`, which is also the roadmap of planned features.
- `notepad.txt` has design decisions and history, but parts of it are stale. For example, the Spotify album widget it describes has mostly been removed. Check the current code before relying on it.

## Workflow: orchestrator + workers

- The main session (Opus) plans, reviews and decides. Workers are subagents on cheaper models (`model: "sonnet"` for code, `"haiku"` for trivial edits) with tight specs, scoped to one file each and told to reply briefly. Never let two workers edit the same file at once. Review every worker's diff and run `node -c` yourself.
- Plugins: **ponytail** for every coding decision; **compound-engineering** (`ce-plan`, `ce-brainstorm`, `ce-code-review`, `ce-test-browser`, `ce-debug`) for planning, review and testing; **last30days** for research when stuck.
- Nothing is pushed without the user's go-ahead (pushes to main go live).

## Antigravity (`agy`) as a secondary visual agent

`agy` (Antigravity CLI, installed at `%LOCALAPPDATA%\agy\bin\agy.exe`) is a secondary agent for visual/frontend feedback. Claude stays the primary engineer (architecture, implementation, debugging, tests, refactoring, performance).

- **Use agy for:** visual critique, browser-based UI inspection, responsive layout checks, animation/motion feedback, screenshots and visual verification. Don't invoke it for every task, only when browser/visual feedback gives an advantage.
- **Delegate narrowly:** one well-defined task, pointed at the current repo state. Don't blindly trust its output. Fold it into your own reasoning and make the final implementation yourself, unless the task is purely a UI change that agy is better placed to do.
- **Read-only by default:** `agy --mode plan --print-timeout 300s "--print=<task>"` runs one non-interactive prompt in plan mode. Attach the prompt to the flag with `=` and strip any inner double quotes, because PowerShell splits on them. Headless agy can't run tools (they're auto-denied), so paste the context it needs into the prompt. Tell it explicitly not to modify files, and check `git status` afterward. Never pass `--dangerously-skip-permissions`.
- **Repo guardrails apply to agy too:** it must not edit `src/script.js`, must not make unrequested changes to the CS 1.6 theme, and gets write access (`--mode accept-edits`) only after the user confirms and the working tree is committed or stashed.
