# SKM Studios — website

A studio-first marketing site for SKM Studios, with **Shore Guide: Tides & Fishing** as the first product on the shelf. Served by GitHub Pages from this repository. No build step, no framework, no third-party requests.

The homepage is the studio and portfolio. Shore Guide's deep-dive lives at `/shore-guide/`, so new products can be added without redesigning the site.

Live: <https://kuanmeng-skm.github.io/>

- Google Play: <https://play.google.com/store/apps/details?id=com.shoreguide.app>
- App Store (iPhone & iPad): <https://apps.apple.com/app/id6833820014>
- Promo film: <https://youtube.com/shorts/TC_P6_vDm0Q>
- All apps on Google Play: <https://play.google.com/store/apps/dev?id=5995933369529198996>
- All apps on the App Store: <https://apps.apple.com/us/developer/kuan-meng-see/id6783845862>

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Studio homepage: studio hero, product shelf, principles, invitation |
| `shore-guide/index.html` | Shore Guide product page at `/shore-guide/` (modes, scoring, accuracy, FAQ, download) |
| `shore-guide/fishing/` | Sitelink landing: Fishing Times |
| `shore-guide/planner/` | Sitelink landing: Beach Day Planner |
| `shore-guide/offline/` | Sitelink landing: Works Offline |
| `shore-guide/privacy/` | Sitelink landing: Privacy First |
| `privacy.html` | Privacy note for the website and the apps |
| `404.html` | Branded not-found page (GitHub Pages uses it automatically) |

## Adding a product

The product shelf on the homepage is rendered from a single data file: `assets/js/products.js`.
Add an object to `window.SKM_PRODUCTS` and the card appears automatically — no HTML changes.

```js
{
  id: "new-app",                    // unique slug
  name: "New App",
  suffix: "What it does",          // optional
  status: "live",                  // "live" ships, "soon" is in progress
  statusLabel: "Out now",
  category: "Coastal",
  description: "One or two sentences.",
  meta: ["Android", "Free to start"],
  motif: "contour",                // artwork: "tide" | "contour" | "moon" | "grid"
  icon: "assets/img/new-app.webp",
  image: "assets/img/device-new-app.webp",  // optional, featured card only
  page: "new-app/",                 // optional product page, links the card
  version: "First release · Month Year",     // optional
  links: {
    primary: "https://play.google.com/store/apps/details?id=…",
    appStore: "https://apps.apple.com/app/id…"   // optional second store button
  },
  featured: true                    // only one product should be featured
}
```

Rules:

- Exactly one `status: "live"` product with `featured: true` gets the large card.
- Everything else becomes a smaller card in the grid; add as many as you like.
- `type: "note"` renders the “More on the bench” style card (keep it last).
- To launch a second app: set its status to `live`, add a store link, an icon and (optionally) a device image.

## Local preview

The site is plain files, so any static server works:

```powershell
python -m http.server 8123
# then open http://127.0.0.1:8123/
```

Opening `index.html` directly with `file://` also works, but a local server is closer to GitHub Pages.

## Design notes

- **Logo:** a crescent-over-water emblem with an SKM serif / STUDIOS mono lockup. Inline SVG in each page's sprite (`#i-mark`) and `favicon.svg`.
- **Type:** Fraunces (display serif), Instrument Sans (UI/body), IBM Plex Mono (labels and numbers). All self-hosted in `assets/fonts/` — no Google Fonts request at runtime.
- **Palette:** deep-water greens and near-black, sea glass (`#8fe6c9`), a warm moon gold (`#e9c187`), and a paper band (`#f5eddf`) used to break the dark page.
- **Glass:** translucent panels use `backdrop-filter` with a low-contrast gradient and a hairline border; effects degrade to opaque surfaces if a browser lacks support.
- **Store buttons:** custom pills using the official coloured Google Play glyph and Apple mark.
- **Motion:** scroll reveals, a slow orbit, floating spec chips and carousel snapping. All disabled under `prefers-reduced-motion: reduce`.
- **Accessibility:** skip link, visible focus rings, semantic landmarks, descriptive alt text, keyboard-operable carousel and mobile menu, 44px+ touch targets.
- **No tracking:** no analytics, cookies, third-party fonts, scripts or images.

## Assets

- App icon and screenshots are the official Shore Guide store assets, cropped and re-encoded to WebP in `assets/img/`.
- `og.png` is the studio social card; `og-shore-guide.png` is the product page card.
- Product artwork is inline SVG generated in `assets/js/site.js` (`motifSVG`).
- The promotional film is linked out to YouTube rather than embedded, so the page keeps its no-third-party-requests promise.

## SEO

In place:

- Homepage targets the studio (`SKM Studios`, independent app studio); `/shore-guide/` targets the app (`tide times`, `best fishing hours`, `offline tide app`). No keyword cannibalisation.
- Descriptive titles and meta descriptions, canonical URLs, explicit `robots` directives, Open Graph + Twitter cards with separate studio and product images.
- JSON-LD: homepage `Organization` / `WebSite` / `CollectionPage` / `ItemList`; product page `MobileApplication` with both store install URLs, screenshots, offer, plus `BreadcrumbList` and `FAQPage`.
- Semantic heading order, descriptive alt text on every screenshot, internal links, privacy page, branded 404.
- Four ad sitelink landing pages under `/shore-guide/` with unique copy and FAQ schema.
- `robots.txt` + `sitemap.xml` + `.nojekyll`.
- Mobile-first layout, explicit image dimensions (no layout shift), lazy images, preloaded self-hosted fonts, no third-party requests.

Publishing step: push, verify the property in Google Search Console, submit `sitemap.xml`, then request indexing. On-page SEO makes the site eligible and clickable; rankings for competitive queries like "tide times" still need content depth, backlinks and time.

## Deploying

Commit to `main`; GitHub Pages serves the repository root. `CNAME` is intentionally absent — this is a user site at `kuanmeng-skm.github.io`.
