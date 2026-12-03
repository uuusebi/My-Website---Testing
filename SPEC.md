# SPEC.md: Sebastian Nunez portfolio

Draft 2026-12-03 · waiting for Sebastian's OK

## Goals
The site is for two audiences, and every page should work for both:
- **Clients** (artists, labels, brands): see the work quickly, understand what I offer (the services), and reach out in one step.
- **Employers** (design and motion studios, agencies): see range and craft, read who I am and how I work, and find a way to contact me or connect on LinkedIn.

What it should feel like: minimal and motion-led. The work comes first; the motion (blur, grain, typing) shows craft without getting in the way.

What success looks like: someone new can go from the Home page to a project to contacting me in under a minute, on a phone or a laptop.

## Pages and sections

| Page | File | Sections | Status |
| --- | --- | --- | --- |
| Home | `index.html` | 01 Intro (name + one line, typed in) · 02 Services (highlighted one by one, email and phone under them) · 03 Selected Work (grid of featured projects) + contact CTA · section menu (bottom left) | Built |
| Index | `work.html` | Filter by service · View switch: Gallery (description, title list, preview, thumbnails) or List (rows with a preview that follows the cursor) | Built |
| Project | `project.html?slug=…` | Main media · description · optional gallery · optional audio · Contact button · then the next project slides over | Built |
| About | `about.html` | Hero + one paragraph | Content needed |
| Contact | `contact.html` | Headline + email · phone, location, socials · form (Formspree) | Built; copy to review |

## Content per page
- **Home:** name, one-line description ("Graphic Design + Animation + Web Development"), 7 services from `site.json` (4 still have placeholder descriptions), featured projects from `projects.json`.
- **Index:** every live project (5 now) with title, description, thumbnail, services.
- **Project:** per project in `projects.json`: title, client, year, description, main image or video, gallery, optional audio.
- **About:** today one paragraph. To decide: a longer bio, a photo, clients and collaborators, tools, a CV / résumé link (for employers).
- **Contact:** email, phone, location, Instagram and LinkedIn from `site.json`, plus the form.

## Build plan
One milestone at a time. Each step ends with tests, a check at 375px and on desktop, and a commit.

1. ✅ **Foundations: tokens file + clean-up.** (done 2026-12-03) Move the `:root` block into `tokens.css` (name to confirm), linked before `style.css` on every page. Point `tweaks-server.js` and its tests at it. Add the raw colors and font sizes still inside components as tokens (a small type scale). Add a top-of-file comment to `contact.js`, and a `.gitignore` for `.DS_Store` and `.wrangler/`.
   *Done when:* every page looks exactly the same as before, the tweak pane's Save writes to the tokens file, `npm test` passes (with a new check that each page links the tokens file), and `style.css` has no raw colors.
2. **Content.** Real descriptions for the 4 placeholder services (or remove the services I don't offer), a fuller About page, and more projects in `projects.json` with their media.
   *Done when:* no placeholder text is left anywhere, About says who I am and how to work with me, and every service in the Filter has at least one project.
3. **Contact page.** Copy in my own voice ("I'm" or "We're", to decide), check the Formspree form end to end (success and error messages), and make the email and phone easy to tap on a phone.
   *Done when:* a test message sent from a phone arrives in my inbox, and the page reads right for both clients and employers.
4. **Mobile pass.** Go through every page at 375px and at tablet width: the Home sequence and swipes, the works grid, Index Gallery and List (no hover on touch), the project scroll, the nav and the forms.
   *Done when:* every page works one-handed on my phone, with no sideways scroll, nothing cut off, and every tap target big enough.
5. **Launch polish.** Page titles and descriptions, share previews (Open Graph image per page and per project), favicon, smaller images and video (sizes and formats), the custom domain on Cloudflare Pages, and a final accessibility check (keyboard, reduced motion, alt text).
   *Done when:* a shared link shows a proper preview, the site is live on my domain, and the pages load fast on a phone over mobile data.
