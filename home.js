/* ============================================================
   home.js: the Home page, played as one sequence
   01 intro (hero) → 02 services → 03 selected work
   1. Settings + helpers   2. Services   3. Works grid
   4. Stage sequence       5. Skip ahead   6. Start
   ============================================================ */

// ---------- 1. Settings + helpers ----------
// The real timings live in style.css :root (--stage-fade, --intro-hold, --service-hold).
// These numbers are only fallbacks.
const STAGE_FADE = 900;           // ms one stage takes to fade out (and the next to fade in)
const INTRO_HOLD = 1200;          // ms the intro stays after it finishes typing
const SERVICE_HOLD = 2200;        // ms each service stays highlighted
const SKIP_LOCK = 400;            // ms after a stage change when skipping is ignored (one scroll = one stage)

// People who turn off animations get a plain scrolling page and still previews
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reads a number from a CSS variable in style.css :root (the tweak pane can change these)
function cssNumber(name, fallback) {
    const value = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
    return Number.isFinite(value) ? value : fallback;
}

// Makes text safe to place inside HTML (a title with a quote mark can't break the page)
function escapeHTML(text = '') {
    return String(text).replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ---------- 2. Services ----------

// The preview for one service: a muted looping video for .mp4 files, an image for anything else.
function previewMedia(path) {
    if (!path) return '';                                        // no preview: only the description shows
    const src = escapeHTML(encodeURI(path));
    if (path.toLowerCase().endsWith('.mp4')) {
        const play = reduceMotion ? '' : 'autoplay';             // muted + playsinline allow autoplay
        return `<video src="${src}" ${play} muted loop playsinline preload="metadata"></video>`;
    }
    return `<img src="${src}" alt="" loading="lazy">`;
}

// Builds one <li> per service. style.css shows the active one (black title + its preview).
// Each title links to the Index filtered for that service (work.html?service=…, read by script.js).
function buildServices(services = []) {
    const list = document.getElementById('service-list');

    services.forEach((service) => {
        const item = document.createElement('li');
        item.className = 'service';
        const href = `work.html?service=${encodeURIComponent(service.name)}`;
        item.innerHTML = `
            <h3><a class="service-link" href="${escapeHTML(href)}">${escapeHTML(service.name)}</a></h3>
            <div class="service-preview">
                ${previewMedia(service.preview)}
                <p>${escapeHTML(service.description)}</p>
            </div>
        `;
        list.appendChild(item);
    });
}

// The email and phone in grey under the services, so someone who likes a service can reach out
function buildServicesContact(site) {
    const line = document.getElementById('services-contact');
    const links = [];
    if (site.email) links.push(`<a href="mailto:${escapeHTML(site.email)}">${escapeHTML(site.email)}</a>`);
    if (site.phone) links.push(`<a href="tel:${escapeHTML(site.phone.replace(/[^\d+]/g, ''))}">${escapeHTML(site.phone)}</a>`);
    line.innerHTML = links.join('<span aria-hidden="true"> · </span>');
}

// ---------- 3. Works grid ----------
// One image per featured project (its thumbnail, or the ones listed in its
// "homeImages"). The grid has an even number of columns and every project takes two:
// its image fills the first, the second stays empty, so projects never touch.
// Hovering an image keeps its project sharp and blurs the rest.

// Which images a project shows on Home:
// - "homeImages" in projects.json → exactly those, in that order (for larger projects)
// - otherwise → just the thumbnail ("image")
// Videos are skipped; if the thumbnail is a video, the first gallery image stands in.
function homeImagesFor(work) {
    const isImage = (path) => path && !path.toLowerCase().endsWith('.mp4');
    if (Array.isArray(work.homeImages)) return work.homeImages.filter(isImage);
    if (isImage(work.image)) return [work.image];
    const fallback = (work.gallery || []).find(isImage);
    return fallback ? [fallback] : [];
}

function buildWorks(works) {
    const grid = document.getElementById('home-works-grid');

    // The title + number that follow the cursor
    const label = document.createElement('p');
    label.className = 'home-works-label';
    label.setAttribute('aria-hidden', 'true');
    document.body.appendChild(label);

    // Follows the cursor, but always stays inside the window: near the right edge it flips
    // to the left of the cursor, and it never goes above the top or below the bottom.
    const LABEL_OFFSET = 18;                                     // px between the cursor and the label
    const LABEL_MARGIN = 12;                                     // px it keeps from the window edge
    document.addEventListener('pointermove', (e) => {
        const w = label.offsetWidth;
        const h = label.offsetHeight;
        let x = e.clientX + LABEL_OFFSET;
        if (x + w > window.innerWidth - LABEL_MARGIN) x = e.clientX - LABEL_OFFSET - w;   // flip left
        x = Math.max(LABEL_MARGIN, x);
        const y = Math.min(Math.max(LABEL_MARGIN, e.clientY - h / 2), window.innerHeight - h - LABEL_MARGIN);
        label.style.left = x + 'px';
        label.style.top = y + 'px';
    });

    // The hover is on and off with the image itself, not the space around it
    const clearHover = () => {
        delete grid.dataset.active;
        grid.querySelectorAll('.home-works-item.is-active').forEach((item) => item.classList.remove('is-active'));
        label.classList.remove('show');
    };

    works.forEach((work) => {
        const images = homeImagesFor(work);
        if (!images.length) return;

        // One block per project, on every other column (placeWorks below). Several
        // "homeImages" sit side by side inside its column.
        const project = document.createElement('div');
        project.className = 'home-works-project';

        const row = document.createElement('div');
        row.className = 'home-works-project-images';
        images.forEach((path) => {
            const item = document.createElement('a');
            item.href = `project.html?slug=${encodeURIComponent(work.slug)}`;
            item.className = 'home-works-item';
            item.dataset.slug = work.slug;
            item.innerHTML = `<img src="${escapeHTML(encodeURI(path))}" alt="${escapeHTML(work.title)}" loading="lazy">`;
            row.appendChild(item);

            // On the image: this project sharp, the rest blurred, its title by the cursor
            const img = item.querySelector('img');
            img.addEventListener('pointerenter', (e) => {
                if (e.pointerType !== 'mouse') return;           // touch: no blur, captions show instead
                grid.dataset.active = work.slug;
                grid.querySelectorAll('.home-works-item').forEach((other) => {
                    other.classList.toggle('is-active', other.dataset.slug === work.slug);
                });
                label.innerHTML = `${escapeHTML(work.title)} <span class="home-works-label-count">(${String(work.count).padStart(2, '0')})</span>`;
                label.classList.add('show');
            });

            // Off the image: everything sharp again, unless the cursor went straight
            // onto another image of the same project
            img.addEventListener('pointerleave', (e) => {
                const next = e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.home-works-item');
                if (next && next.dataset.slug === work.slug) return;
                clearHover();
            });
        });

        // Title under the block: only on touch screens (see Responsive in style.css)
        const caption = document.createElement('span');
        caption.className = 'home-works-caption';
        caption.textContent = work.title;

        project.append(row, caption);

        grid.appendChild(project);
    });

    // Leaving the grid: everything sharp again (a safety net for fast mouse moves)
    grid.addEventListener('pointerleave', clearHover);

    // Lay out whenever the grid appears or changes size (it's built while its stage is
    // still hidden, and tablet/phone change the column count), and when the tweak pane
    // changes Columns (tweaks:replay → 'works-columns')
    new ResizeObserver(() => placeWorks(grid)).observe(grid);
    document.addEventListener('tweaks:replay', (e) => {
        if (e.detail.part === 'works-columns') placeWorks(grid);
    });
}

// Places each project in its column, leaving --works-skip empty columns after each one,
// then wraps to the next row. One project + its empty columns = a "step":
//   step = skip + 1           (skip 1 → step 2: columns 1, 3, 5…)
//   per row = (columns + skip) / step, rounded down   (the last project needs no empty after it)
//   project i → column (i % perRow) × step + 1
// Examples with skip 1: 3 columns → 2 per row (1, 3) · 5 → 3 (1, 3, 5) · 6 → 3 · 7 → 4.
// With skip 0, every column gets a project. It counts the columns the grid really has
// (style.css changes them for tablets and phones).
function placeWorks(grid) {
    const template = getComputedStyle(grid).gridTemplateColumns;
    if (template === 'none') return;                             // hidden: nothing to measure yet
    const columns = template.split(' ').length;
    const skip = Math.max(0, Math.round(cssNumber('--works-skip', 1)));
    const step = skip + 1;
    const perRow = Math.max(1, Math.floor((columns + skip) / step));
    grid.querySelectorAll('.home-works-project').forEach((project, i) => {
        project.style.setProperty('--project-col', (i % perRow) * step + 1);
    });
}

// ---------- 4. Stage sequence ----------
const stages = [...document.querySelectorAll('.home-stage')];
const serviceList = document.getElementById('service-list');
const progress = document.getElementById('home-progress');

let stage = -1;                   // which stage is showing
let busy = false;                 // true while stages are swapping (or just swapped)
let timer = null;                 // the countdown to the next stage
let serviceTimer = null;          // the countdown to the next service
let introDone = false;            // the hero has finished typing
let exploring = false;            // the visitor picked a stage in the progress marker: stop auto-advancing

// The section menu, bottom left: at rest only a small triangle. Hovering it (mouse),
// tapping it (touch) or tabbing to it opens a short list of the stages above it
// ("Intro", "Services", "Work", from each stage's data-label in index.html).
// style.css shows and hides the list; this builds it and marks the showing stage.
function renderProgress() {
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'home-progress-toggle';
    toggle.setAttribute('aria-label', 'Sections');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<span aria-hidden="true">▸</span>';

    const list = document.createElement('ul');
    list.className = 'home-progress-list';
    stages.forEach((s, n) => {
        const item = document.createElement('li');
        const step = document.createElement('button');
        step.type = 'button';
        step.className = 'home-progress-step';
        step.dataset.stage = n;
        if (n === stage) step.setAttribute('aria-current', 'step');
        step.textContent = s.dataset.label || '';
        item.appendChild(step);
        list.appendChild(item);
    });

    progress.classList.remove('is-open');                        // every stage change closes it
    progress.replaceChildren(list, toggle);                      // list first: it sits above the triangle
}

function setProgressOpen(open) {
    progress.classList.toggle('is-open', open);
    const toggle = progress.querySelector('.home-progress-toggle');
    if (toggle) toggle.setAttribute('aria-expanded', String(open));
}

// Tapping the triangle opens or closes the list; picking a stage goes straight there
progress.addEventListener('click', (e) => {
    if (e.target.closest('.home-progress-toggle')) {
        if (e.pointerType === 'mouse') return;                   // a mouse already opened it by hovering
        setProgressOpen(!progress.classList.contains('is-open'));
        return;
    }
    const step = e.target.closest('.home-progress-step');
    if (!step) return;
    exploring = true;
    goTo(Number(step.dataset.stage));
});

// Mouse: opens on hover, closes on leaving. (Done here instead of CSS :hover, because
// phones keep :hover stuck after a tap and the list would never close.)
// A tap anywhere else on the page closes it too.
progress.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') setProgressOpen(true);
});
progress.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') setProgressOpen(false);
});
document.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.home-progress')) setProgressOpen(false);
});

async function goTo(next, fade = true) {
    if (busy || next === stage || next < 0 || next >= stages.length) return;
    busy = true;
    clearTimeout(timer);
    clearTimeout(serviceTimer);

    // Old stage: fade out through blur, then hide it
    const from = stages[stage];
    if (from) {
        if (fade) {
            from.classList.add('home-stage-out');
            await wait(cssNumber('--stage-fade', STAGE_FADE));
        }
        from.hidden = true;
        from.classList.remove('home-stage-out');
    }

    // New stage: show it and fade it in
    stage = next;
    const to = stages[stage];
    to.hidden = false;
    window.scrollTo(0, 0);
    to.classList.remove('home-stage-in');
    void to.offsetWidth;                                         // restarts the animation
    if (fade) to.classList.add('home-stage-in');

    renderProgress();
    const last = stage === stages.length - 1;
    document.documentElement.classList.toggle('home-locked', !last);   // only the last stage scrolls

    onEnter(stage);
    setTimeout(() => { busy = false; }, SKIP_LOCK);
}

// What each stage does once it's showing
function onEnter(i) {
    if (i === 0 && introDone && !exploring) {
        timer = setTimeout(() => goTo(1), cssNumber('--intro-hold', INTRO_HOLD));
    }
    if (i === 1) playServices();
}

// hero.js says the intro finished typing: hold a moment, then move on
document.addEventListener('hero:done', () => {
    introDone = true;
    if (stage === 0) timer = setTimeout(() => goTo(1), cssNumber('--intro-hold', INTRO_HOLD));
});

// Highlights each service in turn, then moves on to the works.
// If the visitor came here on purpose (progress marker), it loops instead, so they can browse.
function playServices() {
    const items = [...serviceList.querySelectorAll('.service')];
    if (items.length === 0) return goTo(2);

    serviceList.classList.add('service-list-auto');
    let i = 0;
    const show = () => {
        items.forEach((item, n) => item.classList.toggle('active', n === i));
        serviceTimer = setTimeout(() => {
            i++;
            if (i < items.length) show();
            else if (exploring) { i = 0; show(); }
            else goTo(2);
        }, cssNumber('--service-hold', SERVICE_HOLD));
    };
    show();

    // Hovering a service jumps the highlight to it (and the countdown starts over from there)
    items.forEach((item, n) => {
        item.onpointerenter = () => {
            if (stage !== 1) return;
            clearTimeout(serviceTimer);
            i = n;
            show();
        };
    });
}

// Back to the start (the tweak pane's replay)
function restart() {
    clearTimeout(timer);
    clearTimeout(serviceTimer);
    stages.forEach((s, n) => {
        s.hidden = n !== 0;
        s.classList.remove('home-stage-out', 'home-stage-in');
    });
    stage = -1;
    busy = false;
    introDone = false;
    exploring = false;
    goTo(0, false);
}

// ---------- 5. Skip ahead (and back) ----------
// Scroll down, click, swipe up, or press ↓ / Space / Page Down → the next stage.
// Never from inside the dev tweak pane.
function skip(e) {
    if (reduceMotion || stage >= stages.length - 1) return;
    if (e.target.closest && e.target.closest('.tweaks')) return;
    goTo(stage + 1);
}

// Scroll up, swipe down, or press ↑ / Page Up → the previous stage, with the same blur fade.
// The Work stage scrolls, so there it only goes back once the page has been resting at the
// very top for a moment: scrolling up through the grid and hitting the top doesn't jump away.
const BACK_REST = 300;            // ms the Work page must sit at the top before scrolling up goes back
let atTopSince = performance.now();
window.addEventListener('scroll', () => {
    atTopSince = window.scrollY > 0 ? Infinity : Math.min(atTopSince, performance.now());
}, { passive: true });

function skipBack(e) {
    if (reduceMotion || stage <= 0) return;
    if (e.target.closest && e.target.closest('.tweaks')) return;
    if (window.scrollY > 0 || performance.now() - atTopSince < BACK_REST) return;
    exploring = true;                                            // came back on purpose: don't auto-advance again
    goTo(stage - 1);
}

window.addEventListener('wheel', (e) => {
    if (e.deltaY > 10) skip(e);
    else if (e.deltaY < -10) skipBack(e);
}, { passive: true });
window.addEventListener('click', (e) => { if (!e.target.closest('a, .home-progress')) skip(e); });
window.addEventListener('keydown', (e) => {
    if (e.target.closest('.tweaks, .home-progress, input, textarea, select')) return;   // Space on a step presses it
    if (['ArrowDown', ' ', 'PageDown'].includes(e.key) && stage < stages.length - 1) {
        e.preventDefault();                                      // Space would otherwise try to scroll
        skip(e);
    }
    if (['ArrowUp', 'PageUp'].includes(e.key) && stage > 0 && window.scrollY <= 0) {
        e.preventDefault();
        skipBack(e);
    }
});

let touchY = null;
window.addEventListener('touchstart', (e) => { touchY = e.touches[0].clientY; }, { passive: true });
window.addEventListener('touchend', (e) => {
    if (touchY === null) return;
    const moved = touchY - e.changedTouches[0].clientY;
    if (moved > 40) skip(e);                                     // swiped up
    else if (moved < -40) skipBack(e);                           // swiped down
    touchY = null;
});

// The tweak pane replays the hero: start the whole sequence again
document.addEventListener('tweaks:replay', (e) => {
    if (e.detail.part === 'hero' && !reduceMotion) restart();
});

// ---------- 6. Start ----------
async function loadHome() {
    // site.json: services + the contact line
    try {
        const site = await (await fetch('site.json')).json();
        buildServices(site.services);
        if (site.location) document.getElementById('cta-location').textContent = site.location.join(' ');
        buildServicesContact(site);
    } catch (error) {
        console.error('Could not load site.json:', error);
    }
    if (!serviceList.children.length) {
        const services = serviceList.closest('.services');
        services.classList.remove('home-stage');                 // no services: the sequence skips it
        services.hidden = true;
        const removed = stages.indexOf(services);
        stages.splice(removed, 1);
        if (stage > removed) stage--;                            // already past it (opened on Work)
        if (stage >= 0) renderProgress();                        // drop its step from the marker
    }

    // projects.json: the featured works
    try {
        const works = (await (await fetch('projects.json')).json())
            .filter((work) => work.status === 'live' && work.featured === true)
            .sort((a, b) => a.count - b.count);
        buildWorks(works);
    } catch (error) {
        console.error('Could not load projects.json:', error);
    }
}

// The whole intro → services → works plays only on the first visit in this browser tab,
// or on a refresh. Coming back later (a nav link, the back button) opens straight on Work.
// sessionStorage is forgotten when the tab closes, so a new visit plays it again.
function shouldPlayIntro() {
    const navigation = performance.getEntriesByType('navigation')[0];
    if (navigation && navigation.type === 'reload') return true;
    try {
        if (sessionStorage.getItem('home-played')) return false;
        sessionStorage.setItem('home-played', '1');
    } catch (error) {
        // storage blocked (private mode): just play it
    }
    return true;
}

if (reduceMotion) {
    loadHome();                                                  // everything shows, stacked, no sequence
} else {
    document.documentElement.classList.add('home-sequence');
    const start = shouldPlayIntro() ? 0 : stages.length - 1;     // the intro, or straight to Work
    stages.forEach((s, n) => { s.hidden = n !== start; });
    goTo(start, false);
    loadHome();
}
