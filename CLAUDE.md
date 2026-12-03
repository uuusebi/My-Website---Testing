# CLAUDE.md

Read this file, `SPEC.md`, `PROGRESS.md` and `CODEMAP.md` at the start of every session. If `PROGRESS.md` or `CODEMAP.md` is missing, create it before doing anything else.

## Project
A multi-page portfolio for Sebastian Nunez, a Los Angeles designer working mainly for music: album covers, promo materials, music videos and hand-built websites. It's for both clients (artists, labels, brands) and employers (studios, agencies). The site is minimal and motion-led: white space, black Helvetica, and blur and grain transitions. Full spec: `SPEC.md`. Visual rules: `DESIGN.md`.

- **Stack:** plain HTML, CSS and JavaScript. There's no framework, no bundler, no CSS or animation libraries, and no npm dependencies.
  - **Animations:** CSS `@keyframes` and `transition`s, timed with the custom properties in `tokens.css` (`--ease-out`, `--speed-med`, `--speed-slow`). JS adds `IntersectionObserver` for scroll reveals and `requestAnimationFrame` for effects that follow the cursor or the scroll.
  - **Accessibility:** motion respects `prefers-reduced-motion`, both in the `@media` block at the end of `style.css` and in JS checks like the one in `hero.js`. New animations must do the same.
  - **Fonts:** the system Helvetica Neue / Helvetica / Arial stack (no web fonts).
- **Deployment:** Cloudflare Pages (`wrangler.toml`). The repo is on GitHub (`uuusebi/My-Website---Testing`).
- **Priorities:** let the work speak (images and motion first), a feel that's smooth and considered, fast loading, and every page working on a phone.

## About me
I'm a designer who is still learning to code. I want to understand and edit my own code, not depend on you for every change. Teach as you go, briefly.

# Key Commands
- **Start the local dev server:** `npm run dev`. It starts the tweak pane's save helper `tweaks-server.js`, then `wrangler pages dev .` (using the globally installed Wrangler CLI).
- **Run tests:** `npm test` (Node's built-in test runner, `node --test`).
- **Build:** none. Files are served exactly as they are.
- Pages load JSON with `fetch()`, so open them through the dev server, not as `file://`.
- **On a phone:** Wrangler may listen only on the laptop by default. Run `wrangler pages dev . --ip 0.0.0.0`, find the laptop's local IP (`ipconfig getifaddr en0`), and open `http://<ip>:8788` on a phone on the same Wi-Fi. The tweak pane only shows on `localhost`, so it won't appear there. (Not tested yet; see PROGRESS.md.)

# Folder Structure
Everything lives at the project root (no `/src`). Every function, file by file, is in `CODEMAP.md`.
- **Pages:** every page enters with a grain and blur fade (`body::before` and `.topbar, main` in `style.css`).
  - `index.html`: Home, played as a sequence of full-screen `.home-stage`s: the intro (hero), then services, then a works grid of featured projects, with the contact CTA under the grid.
  - `work.html`: the **Index** (nav label "Index"; the file can't be `index.html`, which is Home).
    - A `View:` selector switches between Gallery (description, title list, preview stage, thumbnail grid) and List (rows with a preview that follows the cursor), kept in the URL as `?view=gallery|list`.
    - The Filter works in both views and is kept in the URL as `?service=<name>`. Its buttons are every service in `site.json`. A project joins a service by listing that exact name in its `"services"` array in `projects.json`.
  - `project.html`: one template for every project (`?slug=…`), scrolling endlessly from one project into the next.
  - `about.html`, `contact.html`
  - `_redirects`: Cloudflare Pages redirects. The old `/archive.html` goes to `/work.html?view=list`.
- **Styles:** two files, linked in this order on every page:
  - `tokens.css`: the design tokens (colors, type sizes, radii, glass, shadows, easing, timing) in one `:root` block. The tweak pane saves here.
  - `style.css`: every style, using only `var(--…)` from `tokens.css` (a test checks it has no raw colors or font sizes).
- **Scripts:** one file per job, loaded at the bottom of `<body>`:
  - `nav.js`: builds the top bar on every page from `site.json`, and loads the tweak pane on localhost.
  - `hero.js`: the hero intro animation and scroll-out effect (Home and About). It dispatches `hero:done` when the intro finishes typing.
  - `script.js`: the Index page.
    - Gallery: hovering a thumbnail or title (mouse only) previews it on the stage and types its description.
    - List: rows with a preview that follows the cursor.
    - It also builds the Filter and the Gallery/List view switch. Thumbnails, titles and rows are `<a>` links to the project page.
  - `home.js`: the Home sequence.
    - The full sequence plays only on the first visit in a tab or on a refresh. Otherwise Home opens on the works.
    - Stages fade out and in through blur. Scrolling, a click, ArrowDown/Space or a swipe skips ahead. Scrolling up, ArrowUp/PageUp or a swipe down goes back a stage (on the works, only from the top of the page).
    - Services highlight one by one, with the email and phone in grey under them. Each service links to `work.html?service=<name>`.
    - The section menu (bottom left) is a small triangle. Hover, focus or a tap opens a list of the stages, and picking one jumps there, forward or back. Picking Services this way loops the highlights instead of moving on.
    - The works grid shows one image per `"featured": true` project: its `image` thumbnail, or the paths in its optional `"homeImages"` list.
      - Each project sits on its own column, with `--works-skip` empty columns after it. `--works-columns` can be any count, and home.js `placeWorks()` sets each project's column.
      - Images are capped so `--works-rows` rows fit on the first screen.
      - Hovering one blurs the other projects, and the title follows the cursor.
    - With reduced motion, the stages are a plain stacked page.
  - `project.js`: the endless project scroll.
    - Each project is an `<article class="project">` with its main media, description, optional `gallery`, and a small Contact button at the end.
    - Near the end, the next project is added. After the last one, it loops to the first.
    - Each article is sticky and pins at its bottom while the next slides over it, shrinking and fading (`--project-cover`).
    - The URL and title follow the project on screen, and project.js announces it with a `project:change` event.
  - `contact.js`: fills in the Contact page from `site.json`.
  - `tweaks.js`: the dev-only tweak pane, with sliders for the motion and layout variables in `tokens.css` `:root`.
    - `nav.js` loads it only on `localhost`/`127.0.0.1`, so it never appears on the live site. `Shift+T` shows or hides it.
    - A red label means unsaved. **Save** sends the unsaved values to `tweaks-server.js` (port 8789, local only), which rewrites just those values in `tokens.css` `:root`. The labels then turn black.
    - Sliders are grouped in `SECTIONS`, one per part of the site, each with a description and a hint per slider. A new tweakable value goes in a section's `controls` and in `:root`.
    - After a change, the affected animation replays: CSS animations through the `.tweaks-restart` class, and JS animations through a `tweaks:replay` event that `hero.js` and `script.js` listen for.
    - On the Index and project pages, "Featured" tick boxes choose which projects show on Home. Save writes those to the `"featured"` line in `projects.json` (one line per project; nothing else changes).
- **Data:**
  - `projects.json`: the list of projects. Only entries with `"status": "live"` are checked by tests.
  - `site.json`: email, phone, location, social links and services.
- **Media:** `projects/<client>/<project>/` holds the images, video and audio for each project. Paths in `projects.json` start with `projects/…`.
- **Tests:** `test/site.test.js` checks that the JSON is valid, that every referenced media file exists, that every page links `tokens.css` before `style.css`, that `style.css` has no raw colors or font sizes, and that the tweak pane's save logic only touches what it should. Run it after adding or moving projects.

# Coding & Learning Rules
1. **Explain the "Why":** Before editing, briefly say what will change, in which files, and any future side effects (if relevant). After, briefly explain how the logic or animation works so I can learn from the changes. Keep both short.
2. **Keep It Modular:** Keep CSS and JavaScript clean and well-commented. Do not dump large blocks of inline styles or scripts into HTML files.
3. **Ask Before Major Changes:** If a request affects more than two files or requires installing a new package, outline the approach first.
4. **Preserve Existing Work:** Do not delete or rewrite unrelated sections of a file when making targeted edits.
5. **Naming:** child classes start with their container's name (`.work-info` → `.work-info-title`). An id, when JS needs one, matches its class.
6. **Tweak comments:** mark every value behind a requested visual change with `TWEAK: <effect>` so I can find and adjust it.

# Walkthroughs
7. **Walk me through changes:** After each change, give a short walkthrough: the file, the function name, what it does, and how it connects to the rest. For example: "`placeWorks()` in `home.js` reads `--works-columns` and `--works-skip` and gives each project block its grid column."
8. **Show me where to edit:** End each walkthrough with "To change this yourself:" and the exact file and function (or `TWEAK:` comment) to edit.
9. **One concept at a time:** The first time you use something new to me (a promise, an event listener, `IntersectionObserver`, `position: sticky`), explain it in 2 to 3 plain sentences.
10. **Prefer readable over clever:** Clear names, small functions (one job each), no one-line tricks. I should be able to read any function top to bottom.
11. **Teach me the vocabulary:** When I describe something in my own words (e.g. "the way things show up when you scroll"), give the proper term with a one-line definition (e.g. "scroll reveal", "easing", "event listener"), and add it to the Vocabulary in `LEARNING.md`.
12. **Keep `LEARNING.md` up to date:** these are my study notes, never used by the site. After each milestone step or notable change, add new concepts to the matching topic section, add a line to the Milestone log, and add every new term to the Vocabulary table (alphabetical). Use plain words and short code examples from this project.

# Code map
13. **Keep `CODEMAP.md` up to date.** It lists every file and every function in it, with a one-line description, grouped by feature. Update it in the same step as any code change that adds, renames, moves or deletes a function. Format:

    ```
    ## home.js — the Home page sequence
    - placeWorks(grid) — gives each project block its column from --works-columns and --works-skip
    ```
14. **Top-of-file comments:** every JS and CSS file starts with a 1 to 2 line comment saying what the file is for.
15. **Section comments:** group related functions or styles under clear section comments (`/* ---------- 4. Hero ---------- */`, the style the files already use).

# Design values
16. Design values (colors, fonts, type sizes, spacing, radius, timing) live only in the tokens block as CSS variables, following `DESIGN.md`. That block is `:root` in `tokens.css`. Components use the variables, never raw values. When you touch a component that still has a raw value, mention it rather than fixing it unasked.

# Workflow
17. Work one milestone (from SPEC.md) at a time. Start each one by proposing a short plan and the list of files you'll create or change, and wait for my OK on anything that touches more than two files.
18. **After building:** run it (and `npm test`), check it in a browser at phone width (375px) and on desktop, and report honestly what you checked and what you couldn't.
19. **Then:** walkthrough, "To change this yourself:", update `CODEMAP.md`, `LEARNING.md` and `PROGRESS.md`, and tell me how to run and test it, including on my phone.
20. Remind me to commit after each working step, with a suggested commit message. Commit or push only when I ask. Leave `.DS_Store` and `.wrangler/` out of commits.
21. At the end of a session, update `PROGRESS.md`: what's done, what's next, open questions.
22. When the conversation gets long or a milestone is pushed, tell me it's a good moment to start fresh with `/clear` (PROGRESS.md carries the context over).

# Safety
23. Never put API keys or secrets in front-end code or in git; use environment variables (Cloudflare Pages settings). The Formspree form ID in `contact.html` is public by design and is fine.
24. Check that images, video, audio and fonts are licensed for use. Client work needs the client's OK to show.
