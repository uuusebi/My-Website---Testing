# DESIGN.md: how the site looks and moves

The tokens (CSS variables) live in the `:root` block of `tokens.css`, which every page loads before `style.css`. This file explains them; the tokens block holds the actual values. When the two disagree, the tokens block is the truth, so update this file.

## Principles
1. **The work first.** White space and quiet type, so images and video carry the page.
2. **Motion shows craft.** Things arrive through blur, grain and typing, never by bouncing or sliding in from the side. Motion is slow to settle (`--ease-out`), and it never blocks reading or clicking.
3. **One voice of type.** A single sans-serif family; hierarchy comes from size and grey, not from extra fonts or weights.
4. **Quiet interface.** Small grey labels, thin lines, pill shapes and frosted glass for anything that floats.
5. **Respect reduced motion.** With `prefers-reduced-motion`, every animation is off or instant, and Home becomes a plain stacked page.

## Type
- **Family:** `"Helvetica Neue", Helvetica, Arial, sans-serif` (system fonts, nothing to download or license).
- **Weights:** 400 for almost everything; bold only in small UI (e.g. the tweak pane).
- **Sizes** are tokens in `tokens.css`. Fixed sizes are named by rem × 100 (`--type-110` = 1.1rem). Milestone 1 kept every size exactly as it was, so the list is long (`--type-65` to `--type-160`) and could be trimmed later.
  - `--type-display` `clamp(2.2rem, 6vw, 5.5rem)`: hero name, contact email, Home CTA. It scales with the window width.
  - `--type-heading` `clamp(1.75rem, 4vw, 2.5rem)`: hero title. `--type-fluid` `clamp(1rem, 1.2vw, 1.25rem)`: Home service titles.
  - Index title: `--work-title-size` (4rem).
  - Body and lists: `--type-100` to `--type-120`.
  - Small labels (`.section-label`): `--type-80`, uppercase, letter-spacing 0.1em, muted grey.
- **Links:** text links have a 1px underline in the text color (`border-bottom`) and turn lighter grey on hover.

## Colors

| Token | Value | Used for |
| --- | --- | --- |
| `--bg` | `#ffffff` | Page background |
| `--text-color-h` | `#111` | Headings, main text, nav |
| `--text-color-p` | `#838383` | Paragraphs |
| `--text-color-soft` | `#888` | Secondary text in lists |
| `--text-color-muted` | `#999` | Small labels |
| `--text-color-nav-hover` | `#9a9a9a` | Nav links while hovered |
| `--line` | `#e3e3e6` | Thin divider lines |
| `--accent` | `#e0301e` | Red: the previewed project's underline, the active filter |
| `--text-color-faint` | `#c9c9cc` | Big grey links at rest (contact email, Home CTA) |
| `--button-bg` / `--button-bg-hover` | `#efefef` / `#e2e2e2` | Pill buttons (form Submit, audio) |
| `--glass-bg` | `rgba(240, 240, 243, 0.55)` | Frosted panels |
| `--frost-bg` | `rgba(255, 255, 255, 0.72)` | Top bar and Home section menu backing |
| `--tweaks-bg` | `rgba(255, 255, 255, 0.82)` | Tweak pane (dev only) |

The palette is black, greys and white with one red accent, used sparingly to mean "this one is selected." `style.css` has no raw colors; a test checks this.

## Spacing and layout
- **Page gutter:** `--gutter` (3.5vw) left and right; `--top-space` (5.5rem) leaves room for the fixed nav.
- **Grids:** the Home works grid uses `--works-columns`, `--works-skip`, `--works-rows`, `--works-gap` and `--works-row-gap`. Services are three equal columns.
- **Layers:** `--z-preview` 400 < `--z-nav` 500 < `--z-grain` 900 < `--z-tweaks` 1000.

## Shape and surfaces
- **Radius:** `--radius-card` 10px (images, cards), `--radius-panel` 14px (floating panels), `--radius-pill` 999px (buttons, filters).
- **Frosted glass:** `--glass-bg` + `--glass-blur` (`blur(14px) saturate(140%)`) for anything floating over content.
- **Shadows:** `--shadow-preview` under the List view preview, `--tweaks-shadow` under the tweak pane. Neumorphic `--shadow-raised` / `--shadow-pressed` exist but aren't used right now.

## Motion
- **Easing:** `--ease-out` `cubic-bezier(0.16, 1, 0.3, 1)`: fast start, very soft landing.
- **Speeds:** `--speed-med` 0.6s (hovers), `--speed-slow` 0.9s (reveals).
- **Page entry:** every page starts blurred (`--enter-blur` 28px) under film grain (`--grain-amount`), and clears over `--enter-duration` (2.4s).
- **Typing:** the hero name and paragraph type in letter by letter (`--hero-title-speed`, `--hero-intro-speed`) and blur into focus (`--hero-focus-duration`). Index descriptions type in on hover (`--work-typing-*`).
- **Home stages:** fade out and in through blur (`--stage-fade`); services hold for `--service-hold`.
- **Hover:** on the Home works, the hovered project stays sharp and the rest blur (`--works-blur`); the title follows the cursor with an inverted blend.
- **Project handoff:** the finished project pins, shrinks to `--project-cover-scale` and fades by `--project-cover-dim` while the next slides over.
- Every timing value is tunable live in the tweak pane (`Shift+T` on localhost).

## Components
- **Top bar:** fixed, a three-column grid: name (left, links Home) · Index, About, Contact (centered) · Instagram (right).
- **Section label:** small uppercase grey text above a section (`.section-label`).
- **Text link:** underlined in the text color; lighter on hover (`.text-link`).
- **Pill button:** light grey fill, pill radius, no border (the contact form's Submit, the tweak pane buttons).
- **Section menu (Home):** a small triangle bottom left; opens a list of the stages.
- **Previews:** an image or muted looping video that fades in (services, the Index stage, the cursor-following List preview).

## References
No reference images yet. Put them in `design/refs/` and list each one here with a short description in words of what it shows (layout, type, color, motion), so later sessions can follow it without seeing the image.
