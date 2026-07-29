# Crumble & Flake — Concept Website Demo

A standalone, dependency-free concept website for **Crumble & Flake**, a home bakery
that takes orders for brownies, cookies, celebration cakes, mini cakes, tea cakes,
cupcakes and baked cheesecakes — everything made to order, egg or eggless.

Design direction takes cues from the editorial, whitespace-heavy Framer templates
[Artemis](https://www.framer.com/community/marketplace/templates/artemis/) and
[Pulma](https://www.framer.com/community/marketplace/templates/pulma/) — large serif
display type, generous whitespace, a warm restrained palette, and smooth scroll-driven
motion — rebuilt from scratch in plain HTML/CSS/JS rather than copied from either
template (both marketplace pages returned HTTP 403 to automated fetches, so this was
built from that general design language, not a pixel copy).

## What's here

- `index.html` — full one-page site
- `css/style.css` — theme, layout, all animation keyframes
- `js/main.js` — menu data + tab rendering, scroll reveals, FAQ accordion, testimonial
  slider, sticky header, mobile nav, count-up stats (vanilla JS, no build step, no
  dependencies)

Just open `index.html` in a browser, or serve the folder with any static server:

```bash
cd demo-sites/crumble-and-flake
python3 -m http.server 8080
# visit http://localhost:8080
```

## Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/121325201014-pixel/open-generative-ai)

A `netlify.toml` at the repo root already scopes the build to this folder — Netlify
picks it up automatically, there's nothing to configure by hand:

```toml
[build]
  base = "demo-sites/crumble-and-flake"
  publish = "."
  command = ""
```

**Option A — the button above.** Click it, sign in / connect GitHub, pick this repo,
and Netlify deploys the site as-is (no build step to run).

**Option B — Netlify's web UI.**
1. [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**
2. Pick this repo (`121325201014-pixel/open-generative-ai`)
3. It reads `netlify.toml` automatically — base directory, publish directory and an
   empty build command are already filled in. Just click **Deploy**.

**Option C — the bundled deploy script**, if you'd rather deploy straight from your
machine without connecting the repo to Netlify at all:

```bash
cd demo-sites/crumble-and-flake
./deploy.sh            # production deploy
./deploy.sh --preview  # draft/preview deploy, if you want to check it first
```

It runs the Netlify CLI for you (via `npx` if you don't have it installed globally),
walks you through logging in and linking/creating a site the first time, and remembers
that choice in `.netlify/state.json` (already gitignored) for every run after. For
non-interactive/CI use, set `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID` first and it
skips the prompts entirely — see the comments at the top of `deploy.sh`.

Either path gives you a live `*.netlify.app` URL immediately; attach a custom domain
afterwards from the Netlify dashboard (Site settings → Domain management) whenever
you're ready.

## Content basis

The entire menu — every category, flavour and price — was extracted directly from the
supplied `CF_MENU.pdf` and lives as structured data at the top of `js/main.js`, so it
renders as real, interactive, tabbed menu cards rather than a static image:

- **Brownies** (8 flavours, egg only) · **Cookies** (10 flavours, egg & eggless)
- **Celebration Cakes** (11 flavours, 1kg base, customisable to 1.5–2kg)
- **Mini Cakes** (9 flavours, 350–400g) · **Tea Cakes** (6 flavours, 250g/1kg)
- **Cupcakes** (7 flavours, box of 6/12) · **Baked Cheesecake** (6 flavours, 1kg)

Ordering policy copy (pre-order lead times, "delivery fee is additional", egg/eggless
availability, "reach out via WhatsApp to customise") and the WhatsApp number
(+91 96763 62424) are all taken straight from the PDF. A couple of the source tables
had prices and flavour names in slightly different visual columns after PDF text
extraction (e.g. Celebration Cakes, Mini Cakes, Baked Cheesecake); they were mapped
back together in the order they appeared — **worth a quick sanity check against the
original PDF before this goes live**, particularly for celebration cakes.

Cupcake pricing in the source PDF only lists a "Box of 6" column even though cupcakes
are sold in sets of 6 and 12 — the site notes box-of-12 pricing is "on request" rather
than inventing a number.

## What's real vs. placeholder

- **Real**: brand name, full menu + prices, WhatsApp number, pre-order lead times,
  egg/eggless policy, customisation notes — all sourced from the menu PDF.
- **Placeholder — swap before going live**:
  - All "photography" is abstract CSS gradient/texture tiles in the bakery's colour
    palette (crumb texture, drip, swirl, sprinkle, citrus) — no real product photos
    were used or fabricated. Swap the `.pattern-*` tiles in `about` and `#gallery`
    for real bake photography.
  - Testimonials are clearly labelled demo quotes, not real reviews.
  - Instagram/Facebook footer links are placeholder `#` anchors — wire up real profiles.
  - The newsletter form is a front-end-only demo (shows a success state, doesn't send
    anywhere) — connect to a real provider (Formspree, Mailchimp, etc.) if wanted.
  - Brand voice/copy (hero line, story paragraph, FAQ phrasing) is written to fit the
    menu's tone but isn't quoted from any existing marketing copy — adjust to match
    the real brand voice if one already exists.

## Animation / UX inventory

- Preloader with brand mark + loading bar
- Sticky header that shrinks + blurs on scroll, hides on scroll-down / reappears on
  scroll-up
- Full-screen mobile nav with slide transition
- Hero: staggered line-reveal title, floating gradient blobs, animated scroll cue
- Infinite marquee ticker of dessert categories
- Scroll-triggered reveal animations via `IntersectionObserver` throughout
- Animated count-up stats (menu categories / flavour count / made-to-order)
- Interactive tabbed menu — 7 categories, rendered from data, with per-category
  pre-order/eggless notes and staggered card entrance animation
- Masonry gallery of placeholder bake textures
- Auto-rotating testimonial slider with manual dots
- Accordion FAQ answering the real ordering policy questions from the menu
- Floating "back to top" button
- WhatsApp deep links (`wa.me/919676362424`) pre-filled with an order/customisation
  message on every CTA
- Demo newsletter form with inline success state (clearly labelled, no real backend)
- Full `prefers-reduced-motion` support
- Fully responsive: desktop, tablet, and mobile breakpoints

## Suggested next steps if this becomes the real build

1. Swap the placeholder gradient tiles for real product photography of the actual bakes
2. Confirm the celebration cake / mini cake / cheesecake flavour-to-price mapping
   against the source PDF (see note above)
3. Wire the WhatsApp links to any preferred pre-filled message copy, and connect the
   newsletter form to a real provider
4. Swap in real testimonials/reviews and real Instagram/Facebook links
5. Consider a lightweight CMS or JSON file for the menu so seasonal flavours or price
   updates don't need a code change
