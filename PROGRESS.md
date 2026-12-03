# PROGRESS.md

Where the build stands. Claude Code updates this at the end of every session. Newest entries first.

## Current milestone
None started yet. SPEC.md (with the Build plan) is drafted and waiting for Sebastian's OK. Suggested first: **Milestone 1, Foundations: tokens file + clean-up**. Done when every page looks the same as before, the tweak pane saves to the tokens file, `npm test` passes, and `style.css` has no raw colors.

What's already built (before this log started): Home sequence (intro → services → works grid, section menu, back navigation), Index (Gallery and List views, service filter in the URL), endless project pages, About, Contact (Formspree form), and the dev-only tweak pane with Save.

## Done
- 2026-12-03: Set up the Claude workflow files (asked for by Sebastian): CLAUDE.md merged into the new layout (all existing project details kept; added About me, Walkthroughs, Code map, Design values, Workflow, Safety), plus new SPEC.md, DESIGN.md, PROGRESS.md, LEARNING.md and CODEMAP.md. Decisions: the tokens stay in `style.css` `:root` for now and move to their own file (probably `tokens.css`) as Milestone 1; the site is for both clients and employers. Docs only, no code changed.
- 2026-12-03: Home section menu, back navigation, column-based works grid, service filter links, new tweak pane controls. 8 tests pass. Pushed (38c57c0)

## Next
- Read SPEC.md and OK it (or change it), especially the goals and the Build plan order.
- Then start Milestone 1 with a plan and file list.
- To test on your phone: does the dev server open from a phone on the same Wi-Fi (`wrangler pages dev . --ip 0.0.0.0`, then `http://<laptop IP>:8788`)? If it works, CLAUDE.md's phone line can lose its "not tested yet" note.

## Open questions
- Tokens file name: `tokens.css` (recommended) or another name? Decide when Milestone 1 starts.
- Services: write real descriptions for Video Editing, Photography, Branding and UI/UX, or remove any you don't offer?
- Contact page voice: "I'm available" or "We're available"?
- About page: what goes on it (bio, photo, clients, tools, a CV link for employers)?
- Custom domain: is `sebastiannunez.world` (the email's domain) the one for the site?
- Media rights: do you have each client's OK to show their work?
