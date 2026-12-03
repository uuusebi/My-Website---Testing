# CODEMAP.md

Every file and every function in it, one line each, grouped by feature. Updated in the same step as any code change. Last full pass: 2026-12-03 (Milestone 1).

# Pages (HTML)

## index.html — Home: three full-screen stages (intro, services, selected work) + the section menu
## work.html — the Index: filter, Gallery/List view switch, preview stage, thumbnails, list rows
## project.html — one template for every project (?slug=…), filled by project.js
## about.html — hero + one paragraph
## contact.html — headline + email, phone/location/socials, Formspree form
## _redirects — Cloudflare Pages redirects (/archive.html → /work.html?view=list)

# Every page

## nav.js — builds the top bar on every page; loads the tweak pane on localhost
- initNav() — reads site.json and draws the bar: name (→ Home), Index / About / Contact (current page marked), Instagram
- (bottom of the file, not a function) on localhost: applies unsaved tweak values from localStorage, then adds tweaks.js

## tokens.css — the design tokens: one `:root` block of CSS variables, loaded before style.css
- Motion · Page entry · Project handoff · Home sequence · Work page layout · Typing speeds · Hero and scroll effects · Colors · Type sizes (`--type-display`, `--type-heading`, `--type-fluid`, `--type-65` … `--type-160`) · Shape · Frosted glass · Shadows · Layout · Layers · Tweak pane
- the tweak pane's Save (tweaks-server.js) rewrites values in this block

## style.css — the one shared stylesheet; uses only var(--…) from tokens.css
- 1. Variables (a pointer: they live in tokens.css)
- 2. Base · 3. Top bar · 4. Hero · 5. Home stages · 6. About · 7. Contact · 8. Index list view · 9. Index (work.html) · 10. Home · 11. Project page · 12. Responsive · 13. Reduced motion · 14. Tweak pane

# Hero (Home and About)

## hero.js — the hero intro (letters type in and blur into focus) and its scroll-out blur
- cssNumber(name, fallback) — reads a number from a CSS variable, or uses the fallback
- wait(ms) — a promise that resolves after ms (used with await to pause)
- splitChars(el) — wraps each letter of an element in a span so each can appear on its own
- typeChars(chars, speed, id) — shows the letters one by one at speed ms each; stops if a newer run started
- playIntro() — waits, types the name, then the paragraph, then fires the `hero:done` event
- replayIntro() — hides every letter and plays the intro again (from the tweak pane's replay)
- updateScroll() — sets `--p` (0 → 1) from how far you've scrolled; CSS turns it into blur and fade

# Home

## home.js — the Home page, played as one sequence: intro → services → works
- cssNumber(name, fallback) — reads a number from a CSS variable, or uses the fallback
- escapeHTML(text) — makes text safe to put inside HTML
- wait(ms) — a promise that resolves after ms
- previewMedia(path) — the HTML for one service preview: a muted looping video for .mp4, else an image
- buildServices(services) — fills the services list; each title links to work.html?service=…
- buildServicesContact(site) — the grey email and phone under the services
- homeImagesFor(work) — which images a project shows in the works grid (homeImages, else its thumbnail; videos skipped)
- buildWorks(works) — builds the works grid and the cursor-following title, with hover blur on the other projects
- placeWorks(grid) — gives each project its grid column from --works-columns and --works-skip
- renderProgress() — builds the section menu (triangle + list of stages) and marks the showing stage
- setProgressOpen(open) — opens or closes the section menu list
- goTo(next, fade) — swaps stages: the old one fades out through blur, the new one fades in
- onEnter(i) — what a stage does once it's showing (start the intro, play services, …)
- playServices() — highlights the services one by one, then moves on (or loops if picked from the menu)
- restart() — back to the first stage (the tweak pane's replay)
- skip(e) — moves to the next stage on scroll, click, key or swipe (not from inside the tweak pane)
- skipBack(e) — goes back a stage; on the works only when the page has rested at the top
- loadHome() — loads site.json and projects.json, builds everything, and starts the sequence
- shouldPlayIntro() — true on the first visit in a tab or a refresh (sessionStorage), else Home opens on the works

# Index (work.html)

## script.js — the Index page: every project in Gallery or List view, with the service filter
- cssNumber(name, fallback) — reads a number from a CSS variable, or uses the fallback
- escapeHTML(text) — makes text safe to put inside HTML
- projectUrl(work) — the link to a project's page (project.html?slug=…)
- showLoadError() — a message if projects.json can't load
- stopTyping() — cancels the description that's typing
- typeText(work) — types a project's description letter by letter (requestAnimationFrame), speeding up long ones
- showMedia(path, work) — swaps the image or video on the preview stage and fades it in once loaded
- preview(work, mediaPath, instant) — shows a project on the stage: media, title, description, list highlight
- previewOnHover(el, work, mediaPath) — previews on mouse hover or keyboard focus (touch just opens the link)
- servicesOf(el) — reads the services a thumbnail or row belongs to (from its data attribute, "|"-separated)
- applyFilter(service) — shows only that service's projects, underlines the button, updates ?service=
- buildFilter(serviceNames) — the All + one-button-per-service filter
- loadServiceNames(works) — the filter's names from site.json (or from the projects if that fails)
- setView(view, animate) — switches Gallery/List, marks the button, updates ?view=
- buildRow(work) — one List view row, with the preview that follows the cursor
- loadProjects() — loads projects.json and builds thumbnails, titles, rows and the filter

# Project pages

## project.js — the endless project scroll (project.html?slug=…)
- escapeHTML(text) — makes text safe to put inside HTML
- mediaSrc(path) — encodes a path with spaces so it works as a src
- mediaHTML(path, alt) — a <video> for .mp4, an <img> for everything else
- projectUrl(work) — the link to a project's page
- showMessage(text) — a message when the slug is missing or unknown, or projects.json can't load
- fadeTo(audio, target, onDone) — slowly moves an audio element's volume to a target
- setupAudioButton(article, src) — the play/stop button for a project's audio, with fades
- buildProject(work) — builds one <article class="project">: media, description, gallery, Contact button
- appendNext() — adds the next project at the end (loops to the first after the last)
- watchHeight(article) — keeps track of an article's height so it pins at its bottom (sticky)
- updateScroll() — sets `--project-cover` (0 → 1) as the next project slides over; updates the URL and title, fires `project:change`
- loadProject() — loads projects.json and shows the project from ?slug=

# Contact

## contact.js — fills the Contact page from site.json and sends the form
- initContact() — fills email, phone, location and socials; sends the form to Formspree with fetch and shows success or error

# Dev tools (localhost only, never on the live site)

## tweaks.js — the tweak pane: sliders for the CSS variables, Save writes them to tokens.css
- (data) SECTIONS — every slider, grouped by part of the site, with hints and what replays
- replay(part) — restarts a CSS animation (.tweaks-restart) and fires `tweaks:replay` for JS animations
- scheduleReplay(part) — waits 400 ms after the last change, then replays every part touched
- load(key, fallback) / save(key, value) — localStorage read and write, safe when storage is blocked
- stylesheetValue(variable) — the value in the stylesheets (tokens.css) (ignores the pane's live override)
- markRow(control) — red label when unsaved, black when it matches the file
- setValue(control, value) — applies a value live and remembers whether it still needs saving
- updateSaveLabel() — "Save (n)" with the count of unsaved changes
- buildRow(control, section) — one row: label, slider + number box (or a dropdown), hint
- markFeatured(slug) / featuredRow(work) / buildFeatured() — the Featured tick boxes (Index and project pages)
- flash(button, text) — shows a short message on a button, then puts the label back
- saveToFile(button) — sends unsaved values and ticks to tweaks-server.js
- (bottom) Shift+T shortcut — hides and shows the pane

## tweaks-server.js — local helper behind Save (port 8789, localhost only); writes tokens.css and projects.json
- updateRootValues(css, values) — changes only the values of existing variables in :root
- updateFeatured(json, slug, featured) — changes one project's "featured" line in projects.json
- startServer() — the http server: checks the origin, validates everything, then writes

# Data and config

## projects.json — every project: slug, title, status, featured, services, image, gallery, homeImages, …
## site.json — email, phone, location, socials, services (name, description, preview)
## package.json — `npm run dev` (tweak helper + Wrangler) and `npm test`
## wrangler.toml — Cloudflare Pages settings
## .gitignore — keeps *.psd, .DS_Store and .wrangler/ out of git

# Tests

## test/site.test.js — checks the data, media files, page assets and the tweak save logic
- readJson(file) — reads and parses a JSON file from the project
- it: valid project data and existing media files (incl. gallery and homeImages)
- it: every live project has a unique slug
- it: valid services with existing preview files
- it: projects only use services listed in site.json
- it: tweak pane variables all exist in tokens.css
- it: every page links tokens.css before style.css
- it: style.css has no :root, raw colors or raw font sizes
- it: saving tweak values changes only :root values
- it: every tweak pane value can be saved into the real tokens.css (in memory)
- it: saving a featured tick changes only that line
- it: every page's linked local assets exist
