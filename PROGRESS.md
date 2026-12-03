# PROGRESS.md

Where the build stands. Claude Code updates this at the end of every session. Newest entries first.

## Current milestone
**Milestone 1, Foundations: done** (2026-12-03), waiting for a visual check in the browser and a commit. Next up: **Milestone 2, Content**.

What's already built (before this log started): Home sequence (intro → services → works grid, section menu, back navigation), Index (Gallery and List views, service filter in the URL), endless project pages, About, Contact (Formspree form), and the dev-only tweak pane with Save.

## Done
- 2026-12-03: **Milestone 1, Foundations.** The `:root` tokens moved to the new `tokens.css` (linked before `style.css` on all 5 pages). New tokens: `--text-color-faint`, `--button-bg(-hover)`, `--frost-bg`, `--shadow-preview`, `--tweaks-bg`, `--tweaks-shadow`, `--home-progress-toggle-size`, and a type scale (`--type-display`, `--type-heading`, `--type-fluid`, `--type-65`…`--type-160`; Sebastian chose exact tokens over a tidier rounded scale so nothing moves). `style.css` now has no raw colors or font sizes. `tweaks-server.js` saves to `tokens.css`. `contact.js` got its top comment. `.gitignore` now covers `.DS_Store` and `.wrangler/`, and the 26 already-committed ones were untracked (`git rm --cached`, still on disk). Tests: 8 → 11, all pass. Checked: a script put each new token's value back into `style.css` and the result matched the old CSS exactly. Not checked yet: the pages in a real browser (the screenshot comparison was blocked by a permission check), so look at them once.
- 2026-12-03: Set up the Claude workflow files (asked for by Sebastian): CLAUDE.md merged into the new layout (all existing project details kept; added About me, Walkthroughs, Code map, Design values, Workflow, Safety), plus new SPEC.md, DESIGN.md, PROGRESS.md, LEARNING.md and CODEMAP.md. Decisions: the tokens stay in `style.css` `:root` for now and move to their own file (probably `tokens.css`) as Milestone 1; the site is for both clients and employers. Docs only, no code changed. Pushed (e35fc07)
- 2026-12-03: Home section menu, back navigation, column-based works grid, service filter links, new tweak pane controls. 8 tests pass. Pushed (38c57c0)

## Next
- Look at every page once with `npm run dev` (desktop + 375px) and press Save in the tweak pane once, to confirm it writes to `tokens.css`. Then commit Milestone 1.
- Start Milestone 2 (Content): needs answers to the Services and About questions below.
- To test on your phone: does the dev server open from a phone on the same Wi-Fi (`wrangler pages dev . --ip 0.0.0.0`, then `http://<laptop IP>:8788`)? If it works, CLAUDE.md's phone line can lose its "not tested yet" note.

## Open questions
- Services: write real descriptions for Video Editing, Photography, Branding and UI/UX, or remove any you don't offer?
- Contact page voice: "I'm available" or "We're available"?
- About page: what goes on it (bio, photo, clients, tools, a CV link for employers)?
- Custom domain: is `sebastiannunez.world` (the email's domain) the one for the site?
- Media rights: do you have each client's OK to show their work?
