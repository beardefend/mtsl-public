# MTSL website – developer handover

Company website for **Metro Trading Syndicate Limited (MTSL)**, an agricultural commodity trading and export company in Mombasa, Kenya.

| | |
|---|---|
| Live domain | https://www.mtslglobal.com |
| Hosting | GitHub Pages (static, deployed from a branch) |
| Stack | Plain HTML + CSS, one small vanilla JS file. No framework, no build step, no package manager |
| Pages | Home, About Us, Products, Quality & Logistics, Contact, plus a 404 page |
| Handover date | 16 December 2026 |

---

## 1. Repository structure

```
/
├── index.html            Home: 4-slide hero slider, the two divisions, product grid, "How we work", contact band
├── about.html            Company background, values, "Why Mombasa"
├── products.html         8 products in two divisions, each with image, origin label, spec grid and enquiry buttons
├── quality.html          Order-to-vessel steps, export documents, packing and shipment terms
├── contact.html          Two division contact cards, head office, "When you write to us"
├── 404.html              Not-found page (uses root-absolute paths so it works at any URL depth)
├── CNAME                 Custom domain for GitHub Pages: www.mtslglobal.com
├── .nojekyll             Tells GitHub Pages to serve files as-is (no Jekyll processing)
├── robots.txt            Allows all crawlers and points to the sitemap
├── sitemap.xml           The 5 public pages
├── README.md             This file
└── assets/
    ├── css/site.css      All styles (single file, about 200 lines)
    ├── js/site.js        Hero slider and mobile menu (about 40 lines)
    └── img/              Logo, favicon, 4 hero images, 8 product images, 1 logistics image
```

All internal links and asset paths are relative (`about.html`, `assets/css/site.css`), except in `404.html`, which uses root-absolute paths (`/assets/...`) because GitHub Pages serves it for missing URLs at any depth. This assumes the site is served from the domain root, which is the case with the custom domain.

---

## 2. Deploying to GitHub Pages

### 2.1 Create the repository and publish

1. Create a repository on GitHub, for example `mtsl-website`, under the company's GitHub account or organisation.
2. Upload the **contents** of this folder to the root of the `main` branch. `index.html` must be at the top level, not inside a subfolder. Also upload the hidden `.nojekyll` file. With the web uploader, drag the files in. If using git:
   ```bash
   git init
   git add .
   git commit -m "MTSL website v1.0"
   git branch -M main
   git remote add origin https://github.com/<ACCOUNT>/mtsl-website.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages**.
   - **Source:** Deploy from a branch
   - **Branch:** `main`, folder `/ (root)` → **Save**
4. After a minute or two, the site is live at `https://<ACCOUNT>.github.io/mtsl-website/`. Use this address to test before switching DNS.

> **Note on the test URL:** at `<ACCOUNT>.github.io/mtsl-website/`, all pages work because their links are relative. Only `404.html` won't find its CSS and images at that address, because of its root-absolute paths. It works correctly once the custom domain is live.

### 2.2 Connect www.mtslglobal.com

Follow this order. GitHub recommends adding the domain in GitHub **before** changing DNS, to prevent someone else claiming it.

1. **Verify the domain** (recommended, prevents takeover): on GitHub, open **Profile/Organisation Settings → Pages → Add a domain**, enter `mtslglobal.com`, and add the TXT record GitHub shows you at your DNS provider. Wait until GitHub shows it as verified.
2. **Repository → Settings → Pages → Custom domain:** enter `www.mtslglobal.com` → **Save**. The `CNAME` file in this repo already contains this value.
3. **At the DNS provider for mtslglobal.com**, create:

   | Type | Host / Name | Value |
   |---|---|---|
   | CNAME | `www` | `<ACCOUNT>.github.io` (account or organisation name only, **no** repository name) |
   | A | `@` (apex) | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA (optional, IPv6) | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |

   With both the apex and `www` records set, GitHub redirects `mtslglobal.com` to `www.mtslglobal.com` automatically.
   - Remove any old A/CNAME records for `@` and `www` that point to a previous host.
   - **Do not** create a wildcard record (`*.mtslglobal.com`).
   - **Email:** do not touch the MX, SPF, DKIM or DMARC records. `exim@mtslglobal.com` depends on them.
4. Wait for DNS to propagate (up to 24 hours, often less). Check it on Windows with `Resolve-DnsName www.mtslglobal.com` in PowerShell, or with `dig www.mtslglobal.com +short` on Mac/Linux.
5. Back in **Settings → Pages**, tick **Enforce HTTPS** once it becomes available. The certificate can take up to 24 hours to issue.

DNS values above are from GitHub's documentation ("Managing a custom domain for your GitHub Pages site"). Re-check them there before you set them, in case GitHub changes them.

### 2.3 Updating the site later

Edit files and push to `main`, or edit directly in the GitHub web editor. GitHub Pages redeploys automatically within a minute or two. There is nothing to build or compile.

---

## 3. Technical notes

### Dependencies
- **Google Fonts** (only external dependency): `Inter` (body, 400–700) and `Inter Tight` (headings, 600–800), loaded in the `<head>` of every page.
- No other CDNs, trackers, cookies or analytics.

### JavaScript (`assets/js/site.js`)
- **Mobile menu:** toggles `nav.open` and `aria-expanded` on the ☰ button (below 900 px width).
- **Hero slider:** a native horizontal scroll-snap track (`#slides`). It has dots, prev/next arrows and keyboard arrow keys, and auto-advances every 6.5 s. Autoplay pauses on hover or focus and is disabled under `prefers-reduced-motion`. To change the interval, edit `6500` in `start()`.
- The pages still read fully without JavaScript. The slider can then be scrolled by swiping.

### CSS (`assets/css/site.css`)
- **Design tokens** are at the top in `:root`:
  - Brand: `--green #576b07`, `--green-d #3f4e05`, `--orange #ea8d0a`, `--brown #7e4c14`
  - Surfaces and text: `--bg`, `--panel`, `--sand`, `--ink`, `--muted`, `--line`, `--head`
  - Fonts: `--display` (Inter Tight)
- **Light design only:** every visitor sees the same light design, whatever their phone or computer theme. Each page declares `<meta name="color-scheme" content="only light">` and the CSS sets `color-scheme: only light`, which also tells browsers with automatic dark mode (e.g. Chrome's "auto dark mode for web contents") not to recolour the site. There is no dark theme or theme switch. Note: Samsung Internet's own "dark mode" setting may still invert pages on some phones; that is a browser feature the site cannot fully override.
- **Decorative backgrounds** (furrow lines, jute texture, wheat and leaf marks, document stamp) are inline SVG data URIs in the CSS, so there are no extra image requests.
- **Buttons:** `.btn` plus a variant:
  - `.primary`: orange with dark text, for the main call to action
  - `.green`: solid green
  - `.line`: green outline
  - `.ghost`: white outline, used on photos
  
  Buttons without an icon get an arrow automatically (CSS `::after`). Buttons with an inline `<svg>` icon (WhatsApp) don't.
- **Breakpoints:** 900 px (nav collapses), 860 px (two-column layouts stack), 700 px (hero text moves to the bottom), 600 px.

### Accessibility
- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, alt text on content images.
- Visible focus outline (orange), 44–48 px touch targets, motion disabled under `prefers-reduced-motion`.
- The hero slider has carousel and slide roles and labels, and its dots announce the current slide.

### SEO
- Each page has its own `<title>`, meta description, canonical URL (`https://www.mtslglobal.com/...`) and Open Graph title, description and image.
- `sitemap.xml` and `robots.txt` are included. After launch, add the domain to **Google Search Console** and submit `https://www.mtslglobal.com/sitemap.xml`.
- If the domain ever changes, update the canonical and `og:` URLs in all pages, `sitemap.xml`, `robots.txt` and `CNAME`.

### Contact mechanics
There is no contact form, since GitHub Pages can't process form submissions. Enquiries go through:
- **WhatsApp click-to-chat** (`https://wa.me/<number>?text=...`) with a pre-filled message per product or division
- **`tel:` links**
- **`mailto:exim@mtslglobal.com`** with a pre-filled subject on product pages

If a form is wanted later, use a hosted form service (e.g. Formspree, Basin, or Google Forms embed). Point the form's `action` to it. No server code is needed.

---

## 4. Content guide (where to change things)

| To change | Where |
|---|---|
| Phone numbers / WhatsApp | Search all `.html` files for `6580177037` (Rashedul Chowdhury, Animal Feed & Ingredients) and `255693883333` (Mohammad Mebar, Agricultural Products & Others). Each appears in `wa.me/...` and `tel:+...` links, plus the displayed form `+65 8017 7037` / `+255 693 883 333`. Update all three forms. |
| Email | Search for `exim@mtslglobal.com` (all pages, footer and contact page). |
| Address | Footer of every page and `contact.html` (head office card). |
| Product text and specs | `products.html`: one `<article class="prod" id="...">` per product. |
| Product cards (home) | `index.html`, the "Our products" grid (`.pcard` links to `products.html#<id>`). |
| Footer product list | The footer of **every** page, including `404.html`. |
| Hero slides | `index.html`, the four `.slide` blocks (tag, headline, sub-text, background image). |
| Navigation | The `<nav>` block, repeated in every page. |

**Adding a product:**
1. Add an `<article class="prod">` in the right division section of `products.html`, with a new unique `id`.
2. Add a chip link to the sticky sub-navigation (`.subnav`).
3. Add a `.pcard` to the home page grid.
4. Add the product to the footer list on all 6 pages.
5. Add the product to the matching division card's `.chips` list on the home page.

Because the header and footer are repeated in each HTML file (there are no includes on plain GitHub Pages), any nav or footer change must be made in all 6 files. Search and replace across files is the quickest way.

### Images
| File | Use | Size |
|---|---|---|
| `hero-1-commodities.jpg` … `hero-4-quality.jpg` | Home slider and page banners | 1600 × 1067 px, JPEG ~80 % quality, about 240–290 KB |
| Product images (8) and `logistics.jpg` | Product rows, cards and sections | 1200 × 800 px (3:2), JPEG ~80 %, about 150–220 KB |
| `logo.png` | Header and footer | 640 × 190 px transparent PNG |
| `favicon.png` | Browser tab | 64 × 64 px |

Keep replacement images at the **same file names and 3:2 ratio** so no HTML changes are needed. Export as JPEG (not PNG) and keep each under about 300 KB.

**All product and hero photos are AI-generated illustrations** (made with ChatGPT and Canva image generation). They are not photographs of MTSL's own facilities or cargo, and no caption on the site claims they are. Replace them with real photographs when available, starting with:
- **Pigeon peas:** the generated image looks closer to chickpeas.
- **Wheat bran:** the generated flakes look somewhat like oat flakes.

Never present an AI image as MTSL's own warehouse, team or shipment.

---

## 5. Content to confirm with MTSL before launch

Do not go live until the owner has signed these off:

- [ ] **Product specifications** (moisture, protein, fibre, admixture, packing) are typical industry values. They are marked on the site as indicative, and must be checked against MTSL's actual contract specs.
- [ ] **Minimum orders:** wheat bran shows 5 × 40 ft HC containers. The other seven products show one 20 ft container, as does the "Container loads" box on the Quality & Logistics page.
- [ ] **Origin labels:**
  - "Milled in Kenya": wheat bran
  - "East African origin": maize, sunflower meal, cloves
  - "Kenyan origin": black tea, green grams, pigeon peas, cowpeas
  
  Each must match the certificates of origin MTSL actually issues.
- [ ] **Black tea:** confirm MTSL's registration or buying route under Kenya's Tea Act 2020 before tea is advertised.
- [ ] **Desk labels:** "Asia Sales Desk, Singapore" (Rashedul Chowdhury) and "East Africa Desk" (Mohammad Mebar).
- [ ] **A Kenyan office phone number** is recommended for the Contact page and footer. Both current numbers are non-Kenyan (+65, +255).
- [ ] **Company registration number** and export registrations (e.g. KEPHIS, AFA) could be added to the footer or About page to build buyer trust.
- [ ] **Brand guidelines:** `MTSL_Master_Brand_Guidelines.docx` (v1.0, Aug 2026) specifies Inter (followed on the site) but describes an earlier bottle-green and gold logo. The site uses the current olive-green and orange logo and colours. Update the guidelines, or tell the developer if the colours should change.

---

## 6. Launch checklist

- [ ] Section 5 items signed off by MTSL
- [ ] Repo created, files at root, Pages enabled on `main` / root
- [ ] Site checked at the `github.io` test URL (all 5 pages, slider, mobile menu, WhatsApp, call and email links)
- [ ] Domain verified on GitHub, then the custom domain saved in Pages settings
- [ ] DNS records set (www CNAME plus 4 apex A records), with old web records removed and email records untouched
- [ ] `https://www.mtslglobal.com` loads, `mtslglobal.com` redirects to it, and **Enforce HTTPS** is ticked
- [ ] Tested on a phone (Android and iPhone) and on desktop, including with the device set to dark mode (the site should look identical)
- [ ] Sitemap submitted in Google Search Console
- [ ] Google Business Profile created or updated with the Links Road, Mombasa address and the website link (optional, recommended)
