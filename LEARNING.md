# LEARNING.md

My study notes for this project. The site never uses this file. Claude adds to it after each milestone step or notable change.

## 1. The big picture
The site is plain files: HTML for structure, CSS for looks and motion, JavaScript for behavior, and JSON for content. There's no build step; the browser gets the files exactly as they are.

| Where | What lives there |
| --- | --- |
| `*.html` (root) | The pages: Home (`index.html`), Index (`work.html`), `project.html`, `about.html`, `contact.html` |
| `tokens.css` | The **design tokens**: every color, type size and timing, in one `:root` block |
| `style.css` | All the styles, using the tokens with `var(--…)` |
| `*.js` (root) | One script per job: `nav.js`, `hero.js`, `home.js`, `script.js` (Index), `project.js`, `contact.js` |
| `projects.json`, `site.json` | The content: projects, and contact info + services |
| `projects/<client>/<project>/` | Images, video and audio for each project |
| `tweaks.js`, `tweaks-server.js` | The dev-only tweak pane and its Save helper |
| `test/` | Automatic checks (`npm test`) |
| `wrangler.toml`, `_redirects` | Cloudflare Pages settings and redirects |

How a page comes together: the HTML loads `tokens.css` and then `style.css` at the top and the scripts at the bottom. A script like `home.js` uses `fetch()` to read `projects.json`, builds HTML from it, and puts it on the page.

## 2. Topics

### Tools: npm, git, the build tool
- **npm** runs the commands listed in `package.json` under `"scripts"`. `npm run dev` starts the local server; `npm test` runs the tests. This project installs no packages.
- **Wrangler** is Cloudflare's tool. `wrangler pages dev .` serves the folder locally the way Cloudflare Pages will.
- **No build tool.** Some projects (like the health app, with Vite) turn source files into different output files. Here the files you write are the files that get served.
- **`.gitignore`** lists files git should ignore (like `.DS_Store`, which macOS creates in every folder). It only affects files git isn't already tracking, so files committed before need `git rm --cached <file>`: that removes them from git but keeps them on your disk.
- **git** saves snapshots of the project (**commits**). `git status` shows what changed; `git add` picks files; `git commit` saves the snapshot; `git push` sends it to GitHub.

### HTML and CSS
- **CSS variables (custom properties)** are named values you define once and reuse:
  ```css
  :root { --accent: #e0301e; }
  .work-filter button.active { border-color: var(--accent); }
  ```
  Change `--accent` and everything using it changes. A variable that holds a design decision is a **design token**.
- **Stylesheet order (the cascade).** Pages link `tokens.css` first, then `style.css`. For variables the order isn't strictly required (the browser reads all CSS before drawing), but tokens first reads naturally: define, then use. If two rules set the same thing equally strongly, the one loaded later wins.
  ```html
  <link rel="stylesheet" href="tokens.css">
  <link rel="stylesheet" href="style.css">
  ```
- **A type scale** is the fixed set of text sizes a site uses. Here they're tokens named by size: `font-size: var(--type-110);` means 1.1rem.
- **`position: sticky`** keeps an element in place while you scroll past its container; the project pages use it so a finished project pins while the next slides over.
- **Grid** (`display: grid`) lays things out in rows and columns; the top bar uses three columns so the middle links stay centered.

### JavaScript
- **`fetch()`** loads a file (like `projects.json`) from the server. It returns a **promise**, so code waits for it with `await`.
- **Events:** the browser announces things (a click, a scroll, a key) and code reacts with `addEventListener`. The site also sends its own **custom events**: `hero:done`, `project:change`, `tweaks:replay`.
- **localStorage / sessionStorage** remember small values in the browser. `home.js` uses sessionStorage to play the full intro only once per tab.

### Animation and interaction
- **Transitions** animate a change from one value to another (e.g. a color on hover). **Keyframes** (`@keyframes`) describe a full animation, like the page-entry blur.
- **Easing** is the speed curve of an animation; `--ease-out` starts fast and lands softly.
- **`requestAnimationFrame`** runs code right before the browser draws the next frame, which is used for smooth effects that follow the cursor or the scroll.
- **`IntersectionObserver`** tells you when an element comes into view; `project.js` uses it to add the next project near the end.
- **`prefers-reduced-motion`** is a system setting; when it's on, the site turns its animations off.

### Deploying
- **Cloudflare Pages** hosts the site, with its settings in `wrangler.toml`. Whether a push to GitHub publishes the site automatically, or it's deployed with Wrangler, is still to confirm (Milestone 5).
- `_redirects` sends old addresses to new ones (e.g. `/archive.html` → the Index List view).

## 3. My workflow files

| File | What it's for |
| --- | --- |
| `CLAUDE.md` | The rules Claude reads every session: the project, how to teach me, how to work |
| `SPEC.md` | What we're building: goals, pages, content, and the Build plan (milestones) |
| `DESIGN.md` | How it looks and moves: type, colors, spacing, motion, components, references |
| `PROGRESS.md` | Where the build stands: current milestone, done, next, open questions |
| `CODEMAP.md` | Every file and function, one line each, so I can find anything |
| `LEARNING.md` | These notes |

## 4. Milestone log
- **Workflow setup** (2026-12-03): the workflow files above; what **design tokens** are, and why they might live in their own file (`tokens.css`). Files: [CLAUDE.md](CLAUDE.md), [SPEC.md](SPEC.md), [DESIGN.md](DESIGN.md).
- **Milestone 1: Foundations** (2026-12-03): the tokens moved from `style.css` into [tokens.css](tokens.css), the raw colors and font sizes became tokens (a **type scale**), the tweak pane saves to `tokens.css`, and `.gitignore` keeps `.DS_Store` and `.wrangler/` out of git (**untracking** the ones already committed). New tests check all of it.

## 5. Vocabulary

| Term | Meaning |
| --- | --- |
| await | Pauses an async function until a promise finishes |
| Commit | A saved snapshot of the project in git, with a message |
| CSS variable (custom property) | A named value like `--accent` defined once and used with `var(--accent)` |
| Custom event | An event the site sends itself (e.g. `hero:done`) so one script can tell another something happened |
| Design token | One named design decision (a color, a size, a timing) stored as a variable, so it's set in one place and used everywhere |
| Cascade | How CSS decides which rule wins when two set the same thing; among equal rules, the later one wins |
| Easing | The speed curve of an animation (e.g. fast start, soft landing) |
| .gitignore | A file listing what git should never track (e.g. `.DS_Store`) |
| Event listener | Code that waits for something to happen (a click, a scroll) and then runs |
| fetch() | The browser's way to load a file or data from a server |
| IntersectionObserver | A browser tool that reports when an element enters or leaves the screen |
| Keyframes | A CSS animation described step by step (`@keyframes`) |
| localStorage | Small storage in the browser that stays after the tab closes (sessionStorage is forgotten when the tab closes) |
| Milestone | One chunk of the Build plan with a clear "Done when…" |
| npm script | A named command in `package.json`, run with `npm run <name>` |
| prefers-reduced-motion | A system setting asking sites to tone down animation |
| Promise | A value that arrives later (like the result of `fetch()`) |
| requestAnimationFrame | Runs code right before the next screen frame; used for smooth motion |
| Single source of truth | Keeping a value in exactly one place so it can't get out of sync |
| Sticky (position: sticky) | An element that scrolls normally, then stays pinned once it reaches a set spot |
| Type scale | The fixed set of text sizes a site uses, stored as tokens (`--type-110`) |
| Transition | A CSS animation between two values when something changes (e.g. on hover) |
| Untrack (git rm --cached) | Tell git to stop following a file without deleting it from your disk |
