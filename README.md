# Juniper Mill Bakehouse — Accessible Multi-Page Business Website

Built for **InternCircle Fullstack Web Development — Project 10**.  
A fast, responsive, five-page website for **Juniper Mill Bakehouse**, a completely **fictional** neighborhood artisan bakery in Meadowfield.

> **Fictional Demo Notice:** The business name, address (`24 Willowbrook Lane, Cedar Market District, Meadowfield 400099`), phone number (`+91 976-975-6759`), email (`junipermill@shop.com`), people, and sample prices are fictional and provided solely for educational demonstration.

---

## Sitemap & Key Messages

```text
Home (index.html)
├── Services (services.html) — Breads, pastries, custom cakes, workshops & price table
├── About (about.html)       — Founding story, values, team & accessibility commitment
├── Gallery (gallery.html)   — Filterable photo gallery with keyboard-accessible lightbox
└── Contact (contact.html)   — Hours, location, access notes, FAQ & demo contact form
```

An XML sitemap is also included at [`sitemap.xml`](sitemap.xml).

---

## Key Accessibility Features (WCAG 2.2 AA)

- **Shared Landmark Layout:** Consistent `<header>`, `<nav aria-label="Primary">` (with `aria-current="page"`), single `<main id="main-content">`, and `<footer>` across all five pages.
- **Skip Link:** `<a class="skip-link" href="#main-content">` is the first focusable element on every page.
- **Visible Focus Indicators:** High-contrast `3px` `:focus-visible` outlines (`7.50:1` on light surfaces, `11.36:1` on the dark footer) — never removed without replacement.
- **Readable Typography & Contrast:** Base font `>= 16px` (`17px` body copy), zero external font latency, and all 18 checked color pairs pass WCAG AA/AAA (`5.74:1` to `16.00:1`).
- **Accessible Tables:** `<caption>`, `<thead>`, `<th scope="col">`, `<th scope="row">`, and keyboard-scrollable `.table-wrap` regions strictly for tabular data.
- **Interactive Controls:** Mobile nav drawer (`aria-expanded`, `Escape` restores focus), gallery category filter (`aria-pressed` + live count), native `<dialog>` lightbox (Arrow keys, `Escape`, focus restoration), and `<details>/<summary>` FAQ accordion.
- **Demonstration Contact Form:** Visible `<label for="...">` elements, text required indicators `(required)`, `aria-describedby` hints and `"Error: ..."` messages, `aria-invalid`, jump-link error summary (`role="alert"`), and polite success notice (`role="status"`). No data is sent or stored.
- **User Preferences:** Honors `@media (prefers-reduced-motion: reduce)`, `@media (forced-colors: active)`, and `@media print`.

---

## Project Structure

```text
Project 10/
├── index.html
├── services.html
├── about.html
├── gallery.html
├── contact.html
├── sitemap.xml
├── AUDIT.md
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   └── images/                # 8 optimized WebP photos (326.9 KB total)
└── audit/
    ├── image_attributions.json
    ├── lighthouse/            # Round 1 Lighthouse JSON/HTML reports
    ├── lighthouse-final/      # Final Lighthouse JSON/HTML reports (100 A11y!)
    └── screenshots/           # Desktop (1440×1080) & mobile (390×844) PNGs
```

---

## Final Lighthouse Scores

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| `index.html` | **100** | **100** | **100** | **100** |
| `services.html` | **100** | **100** | **100** | **100** |
| `about.html` | **100** | **100** | **100** | **100** |
| `gallery.html` | **98** | **100** | **100** | **100** |
| `contact.html` | **100** | **100** | **100** | **100** |

See [`AUDIT.md`](AUDIT.md) for the complete audit report, issues found, fixes applied, and contrast/keyboard test results.

---

## Preview Locally

1. **VS Code Live Server:** Open this folder in VS Code, right-click `index.html`, and select **Open with Live Server**.
2. **Python HTTP Server:**
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000/index.html`.

## Deploy to GitHub Pages

1. Initialize Git and push this folder to a public GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Your live site will be available at `https://<username>.github.io/<repo-name>/`.

---

## Image Attribution

Free stock photographs sourced from [Pexels](https://www.pexels.com/) and optimized locally to WebP (`960×600` hero, `800×600` cards/gallery). Full photo IDs and source URLs are listed in [`audit/image_attributions.json`](audit/image_attributions.json).
