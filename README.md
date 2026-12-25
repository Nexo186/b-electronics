# B — Electronics that earn their place

**B** is a fictional, curated electronics storefront: ten devices across audio, desk, power and wearables. Fewer products, each one tested for 30 nights, rated honestly, and repairable instead of disposable.

The site is a complete, hand-written static storefront — no frameworks, no build step, no third-party scripts or trackers. Everything runs in the browser.

> **Status:** live at **[nexo186.github.io/b-electronics](https://nexo186.github.io/b-electronics/)**, with public source at **[github.com/Nexo186/b-electronics](https://github.com/Nexo186/b-electronics)**. All imagery is original on-brand placeholder art (see [Swapping in real photos](#swapping-in-real-photos)); the contact form and checkout are front-end demos.

---

## Pages

| Page | File | What it is for |
| --- | --- | --- |
| Home | `index.html` | Brand pitch, shop-by-category tiles, featured products, the Halo One spotlight, the "30 nights" promise and a closing call to action. |
| Shop | `shop.html` | The full catalogue of ten products with live search, category chips, sorting and an empty state. Supports deep links such as `shop.html?category=audio`. |
| Product | `product.html` | One reusable product template. `product.html?id=<product-id>` renders any product from the catalogue (defaults to `halo-one`). A missing or unknown id shows a friendly "not found" state. |
| About | `about.html` | The idea behind B, the four buying rules, a short timeline and what the 30-night test actually involves. |
| Support | `support.html` | Nine-question FAQ accordion plus a validated contact form with success state, and a `#faq` anchor for links from other pages. |
| Your bag | `cart.html` | The local bag: quantities, remove, free-shipping meter and a demo checkout dialog. |

Every page shares the same header, footer and mobile menu, has a unique `<title>` and meta description, and marks the current page in the navigation (including `aria-current="page"`).

## What works

- **Mobile menu** — opens at 760 px and below, locks page scroll, moves focus into the menu, closes on `Escape`, outside click, link click or when the viewport widens to desktop again.
- **Shop search, filters and sort** — results update as you type; search matches names, taglines, descriptions, categories, badges and specs. Category chips are single-select and stay in sync with `?category=…`. Sort by featured, price (both ways), rating or name. Empty results get a clear message and a "Clear filters" button.
- **Product detail** — `product.html?id=…` hydrates name, price, badge, rating, description, highlights, specs, box contents, image and related products; the document title and meta description follow the product. A quantity stepper clamps to 1–10 and the add-to-bag button shows the running line total.
- **Bag (localStorage)** — stored under `b-cart-v1` as `[{ id, qty }]`, limited to 10 per line. Quantity steppers, direct input, remove, subtotal, flat $8 shipping (free from $75), total and a free-shipping progress meter all update live on the cart page. The header badge updates on every page and survives reloads. Adding the same product merges quantities.
- **Demo checkout** — "Continue to checkout" opens a modal `<dialog>` with a short address/payment form. It validates every field in the browser (including a Luhn check on the demo card number, formatting for card/expiry/ZIP/CVC, and rejecting expired dates), shows an error under each invalid field, and on success shows a demo order reference, empties the bag and closes cleanly. Nothing is sent or charged.
- **FAQ accordion** — one panel open at a time, animated chevron, `aria-expanded`/`aria-controls`, full keyboard support (`Enter`/`Space`, arrow keys, `Home`, `End`).
- **Contact form** — `novalidate` with custom rules: name (2+ characters), valid email, optional order number in `B-1234` format, required topic, message 20–600 characters with a live counter, and a required consent checkbox. Errors appear under each field, clear as you fix them, focus moves to the first invalid field, and a valid submit shows a clear demo success panel with a "Send another message" reset.
- **Small touches** — toast notifications, header add-to-bag button feedback ("Added to bag"), sticky header with scroll state, skip link, reduced-motion support.

All catalogue data lives in one place: `js/products.js`. The shop grid, home featured row, product page, related products and cart all read from it.

## Design

| Token | Value | Used for |
| --- | --- | --- |
| Ink | `#13211d` | Text, dark sections, footer |
| Paper | `#f4efe5` | Page background, cards |
| Accent | `#ff5a36` | Buttons, highlights, focus, badges |

- **Headings:** Space Grotesk (600/700)
- **Body:** DM Sans (400/500/700)
- Both fonts are self-hosted in `fonts/` as Latin-subset WOFF2 files, preloaded in every page — no requests to Google Fonts.
- Layouts use CSS Grid and Flexbox; spacing and type scale with `clamp()`. The site is checked at 320, 375, 414, 520, 640, 768, 960, 1080, 1280 and 1440 px with no horizontal scroll.
- Accessibility basics: semantic landmarks, one `<h1>` per page, visible `:focus-visible` rings, labelled form controls, `aria-live` status/toast regions, keyboard-operable dialogs and accordion, alt text on every content image, and `prefers-reduced-motion` support.

## Structure

```text
b-electronics/
├── index.html          # Home
├── shop.html           # Catalogue, search/filter/sort
├── product.html        # Reusable product template (?id=…)
├── about.html          # Brand story
├── support.html        # FAQ + contact form
├── cart.html           # Bag + demo checkout
├── css/
│   └── styles.css      # All styles, design tokens, responsive rules
├── js/
│   ├── products.js     # Catalogue: names, prices, copy, specs, image paths, alt text
│   ├── app.js          # Shared bag, header/menu, toasts, product cards (window.B)
│   ├── home.js         # Renders featured products
│   ├── shop.js         # Search, filters, sort, empty state
│   ├── product.js      # Product page hydration + not-found state
│   ├── cart.js         # Bag rendering, shipping meter, demo checkout dialog
│   └── support.js      # FAQ accordion + contact form validation
├── fonts/
│   ├── dm-sans-latin.woff2
│   └── space-grotesk-latin.woff2
├── images/
│   ├── halo-one.webp … tempo-watch.webp   # 10 product images (1000×1000)
│   ├── hero-halo.webp                     # Home hero (1000×1110)
│   ├── about-studio.webp                  # About masthead (1400×1000)
│   ├── about-testing.webp                 # About testing bench (1200×900)
│   ├── favicon.svg                        # Site icon
│   └── source/                            # Editable SVG sources for the placeholder art
├── serve.mjs           # Optional zero-dependency local preview server
├── README.md
└── .gitignore
```

The six HTML pages are plain static files with no runtime includes — the shared header and footer markup is repeated in each page, so the folder can be dropped on any static host as-is.

## Run locally

No install or build step is needed.

**Option A — included tiny server (Node 18+):**

```bash
node serve.mjs          # http://127.0.0.1:4173
node serve.mjs 8080     # choose another port
```

**Option B — any static server you already have:**

```bash
python3 -m http.server 4173
# or: npx serve -l 4173 .
```

**Option C — double-click `index.html`.** The site also works from `file://`, though a local server is recommended so `localStorage` behaves consistently across browsers.

Try these routes:

- `shop.html` — type "keyboard", filter by category, sort by price
- `shop.html?category=power` — deep link to a category
- `product.html?id=pulse-buds` — any of the ten ids in `js/products.js`
- `product.html?id=nope` — the not-found state
- `support.html#faq` — FAQ; submit the contact form empty to see validation

### Regenerating the placeholder art (optional)

The SVGs in `images/source/` are the editable originals. `images/*.webp` were exported from them at the sizes above. If you edit an SVG, re-export it as WebP under 300 KB (for example with [Squoosh](https://squoosh.app/), `cwebp -q 86 in.svg -o out.webp`, or ImageMagick). `favicon.svg` is served directly.

## Swapping in real photos

The site ships with original placeholder illustrations and needs nothing else to go live. If you ever want to swap in real photos, replacing them needs **no code changes** as long as the filenames stay the same; ideally keep the aspect ratios too.

| File (`images/`) | Replaces | Current size | Suggested photo size |
| --- | --- | --- | --- |
| `halo-one.webp` | Halo One over-ear headphones | 1000×1000 | 1200×1200 (1:1) |
| `pulse-buds.webp` | Pulse Buds true-wireless earbuds + case | 1000×1000 | 1200×1200 (1:1) |
| `drift-mini.webp` | Drift Mini portable speaker | 1000×1000 | 1200×1200 (1:1) |
| `signal-65.webp` | Signal 65 mechanical keyboard | 1000×1000 | 1200×1200 (1:1) |
| `orbit-mouse.webp` | Orbit wireless mouse | 1000×1000 | 1200×1200 (1:1) |
| `lumen-bar.webp` | Lumen Bar monitor light | 1000×1000 | 1200×1200 (1:1) |
| `frame-webcam.webp` | Frame 4K webcam | 1000×1000 | 1200×1200 (1:1) |
| `flux-100.webp` | Flux 100 wall charger | 1000×1000 | 1200×1200 (1:1) |
| `loop-mag.webp` | Loop Mag magnetic power bank | 1000×1000 | 1200×1200 (1:1) |
| `tempo-watch.webp` | Tempo Watch smartwatch | 1000×1000 | 1200×1200 (1:1) |
| `hero-halo.webp` | Home hero — Halo One in a warm, editorial setting | 1000×1110 | 1200×1332 (≈10:11 portrait) |
| `about-studio.webp` | About masthead — studio desk scene with a screen, keyboard, headphones, lamp, plant | 1400×1000 | 1400×1000 (7:5) |
| `about-testing.webp` | About testing section — laptop with the 30-night log, headphones, waveform | 1200×900 | 1200×900 (4:3) |

Rules of thumb:

1. **Export as WebP (JPG is acceptable for photos) and keep every file under 300 KB** — aim for 80–150 KB per product image at 1200 px with quality ~80–85. Total page weight today is tiny; keep it that way.
2. **Keep the same filenames** so all references in `js/products.js` and the HTML pages keep working. If you change a file's extension or pixel dimensions, update: `js/products.js` (`image` and `imageAlt` for each product), the fallback `<img>` in `product.html`, and the `<img>` tags in `index.html` and `about.html` (`src`, `width`, `height`, `alt`).
3. **Update the alt text** when the subject changes from illustration to photo. The ten product alt texts live in `js/products.js` as `imageAlt` and currently begin with "Illustration of…"; the hero, home halo feature and the two about images have alt text in `index.html` and `about.html`. Describe what is actually visible (product, colour, angle) in a sentence — no "image of".
4. **Keep one visual style across the set:** the same background/light for product squares works best; the hero and about shots are most effective in the warm paper/ink/ember palette.

Current placeholder credits: all product, hero and about illustrations were created for this project (vector sources in `images/source/`).

## Demo behaviour and limits

This is a front-end demonstration storefront, not a working shop:

- There is **no backend, database or payment provider**. Checkout validates the form and shows a simulated order reference; no order is placed and no card data leaves the page.
- The **contact form** validates in the browser and shows a demo success panel; nothing is emailed or stored.
- The **bag** lives only in your browser's `localStorage` (`b-cart-v1`). Clearing site data empties it; it does not sync between devices or tabs in real time.
- Product names, prices, ratings, review counts, the Portland address, `hello@b.supply` and the "B Studio" story are fictional content written for this demo.
- No analytics, cookies, external fonts, CDNs or third-party requests are used. The only outbound links are `mailto:` email links.

## Deployment

- **Live site:** https://nexo186.github.io/b-electronics/
- **Repository:** https://github.com/Nexo186/b-electronics (public, `main` branch)
- **Hosting:** GitHub Pages is configured to deploy from the `main` branch / repository root. Every push to `main` republishes the site automatically in roughly 30–60 seconds; no build step, workflow or configuration is needed.
- **Updating the live site:**

  ```bash
  git add -A
  git commit -m "Describe the change"
  git push
  ```

- **Pages settings (if they ever need re-applying):** **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
- The site uses only relative paths, so the project-page subpath works out of the box. The same folder can also be hosted on any static host or previewed locally with `node serve.mjs`.

Before adding real photos, confirm they are yours to use and compressed to the sizes above.

## Credits

- Fonts: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) and [DM Sans](https://fonts.google.com/specimen/DM+Sans), self-hosted Latin subsets, SIL Open Font License 1.1.
- Design, code, copy and placeholder illustrations: created for the B demo project, 2026.
