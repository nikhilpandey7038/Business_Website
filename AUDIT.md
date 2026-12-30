# Accessibility & Performance Audit — Juniper Mill Bakehouse

**Project:** InternCircle Fullstack Web Development — Project 10 (Accessible Multi-Page Business Website)  
**Business (Fictional):** Juniper Mill Bakehouse (`24 Willowbrook Lane, Cedar Market District, Meadowfield 400099`)  
**Standard:** WCAG 2.2 Level AA  
**Tools Used:** Google Lighthouse `13.9.1` (headless Chromium), custom WCAG luminance contrast verifier, automated Chrome DevTools Protocol (CDP) keyboard & DOM test suite, and visual inspection across `1440×1080` desktop and `390×844` mobile viewports.

---

## Final Lighthouse 13.9.1 Scores

All five pages exceed the Project 10 target of **95+ Accessibility** — achieving **100 Accessibility, 100 Best Practices, 100 SEO, and 0 CLS** across the entire site.

| Page | Performance | Accessibility | Best Practices | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|---:|
| [Home (`index.html`)](index.html) | **100** | **100** | **100** | **100** | 0.9 s | 0 |
| [Services (`services.html`)](services.html) | **100** | **100** | **100** | **100** | 1.1 s | 0 |
| [About (`about.html`)](about.html) | **100** | **100** | **100** | **100** | 0.9 s | 0 |
| [Gallery (`gallery.html`)](gallery.html) | **98** | **100** | **100** | **100** | 2.3 s | 0 |
| [Contact (`contact.html`)](contact.html) | **100** | **100** | **100** | **100** | 0.9 s | 0 |

Full interactive Lighthouse HTML and JSON reports are saved in `audit/lighthouse-final/` (baseline Round 1 reports are preserved in `audit/lighthouse/`).

---

## Issues Found & Fixes Documented

### Pass 1 → Pass 2 (Real Lighthouse & Visual Audit Findings)

1. **Page: Home (`index.html`) & About (`about.html`)**  
   - **Issue:** Mobile navigation caused a **Cumulative Layout Shift of `0.128`** (Lighthouse `cumulative-layout-shift` score `0.82`, WCAG 2.2 visual stability & usability impact). Because `js/main.js` loaded with `defer`, the `<html class="no-js">` fallback temporarily rendered the nav links wrapped across multiple rows before JS swapped `no-js` → `js` and collapsed the links into the `Menu` toggle button.  
   - **Fix:** Added a lightweight synchronous `<script>document.documentElement.classList.replace("no-js","js");</script>` in `<head>` of all five pages before the stylesheet renders. The mobile header now paints at its exact final height (`76px`) on frame 1.  
   - **Result:** CLS dropped from **`0.128` → `0.000`** on both pages; Performance rose from **96 → 100** (`index.html` LCP improved from **`1.0 s` → `0.9 s`**; `about.html` LCP held at `0.9 s`).

2. **Page: Gallery (`gallery.html`)**  
   - **Issue:** Lighthouse `lcp-discovery-insight` flagged `fetchpriority=high should be applied` on the first gallery image (`hero-bakery.webp`), delaying Largest Contentful Paint discovery and holding Performance at **92**.  
   - **Fix:** Added `fetchpriority="high"` alongside `loading="eager"` on the first photograph and matched explicit `width`/`height` attributes to the optimized asset dimensions (`960×600`).  
   - **Result:** `gallery.html` LCP improved from **`3.4 s` → `2.3 s`** and Performance rose from **92 → 98**.

3. **Pages: All Pages (`assets/images/*.webp`)**  
   - **Issue:** Lighthouse `image-delivery-insight` identified oversized image byte payloads across the eight photographs (total `625.1 KB`, led by `hero-bakery.webp` at `155.7 KB` and `pastries-display.webp` at `112.4 KB`).  
   - **Fix:** Resized and re-encoded all eight WebP assets with Pillow (`hero-bakery.webp` to `960×600` q=72; card/gallery images to `800×600` q=70–74) and updated matching `width`/`height` attributes in HTML.  
   - **Result:** Total image payload dropped from **`625.1 KB` → `326.9 KB` (−47.7%)**, improving load speed on every page while preserving crisp visual quality (`services.html` and `contact.html` Performance both rose from **99 → 100**).

4. **Page: Home (`index.html`) — Code Quality / Separation of Concerns**  
   - **Issue:** Two inline `style` attributes remained in the dark call-to-action band (`btn-secondary` color override and `.compact-table` text color).  
   - **Fix:** Replaced inline styles with reusable classes (`.btn-outline-light` and `.dark-band table { color: var(--ink); }`) inside `css/styles.css`.  
   - **Result:** Consistent maintainability and clean theme token usage across all pages.

5. **Pages: All Pages — Shared Footer Contact Details Consistency**  
   - **Issue:** After contact details were updated in `contact.html` (`+91 976-975-6759` and `junipermill@shop.com`), the shared footer across all five HTML pages and `README.md` still displayed the previous placeholder values (`+91 000-014-2890` and `hello@junipermill.example`).  
   - **Fix:** Updated the footer `<address>` across all five pages and synced `README.md` so contact details match consistently site-wide.  
   - **Note:** Before final submission, confirm whether you want to keep these values or revert to clearly synthetic placeholders (e.g., `000` prefix and `.example` domain) as recommended by the Project 10 guide.

6. **Pages: All Pages — Pre-Audit Image & Alt-Text Accuracy Check**  
   - **Issue:** During stock asset sourcing, visual inspection caught mismatched image content and generic draft `alt` text before the final audit.  
   - **Fix:** Visually verified all eight downloaded photographs using an image viewer, replaced off-topic candidates, and rewrote every `alt` attribute and `<figcaption>` so screen-reader descriptions accurately match what is shown in each photograph.

---

## Color Contrast Verification (WCAG 2.2 SC 1.4.3 & 1.4.11)

Verified programmatically using the W3C relative luminance formula:

| Element / Pairing | Foreground | Background | Ratio | Status |
|---|---|---|---:|---|
| Body copy on cream page | `#231a14` | `#fbf7f0` | **16.00:1** | PASS (AAA) |
| Secondary text on cream page | `#514034` | `#fbf7f0` | **9.22:1** | PASS (AAA) |
| Secondary text on parchment surface | `#514034` | `#f3ece0` | **8.39:1** | PASS (AAA) |
| Brand link on cream page | `#8c3419` | `#fbf7f0` | **7.50:1** | PASS (AAA) |
| Brand link on parchment surface | `#8c3419` | `#f3ece0` | **6.83:1** | PASS (AA) |
| Primary button text | `#ffffff` | `#8c3419` | **8.01:1** | PASS (AAA) |
| Eyebrow / sage label on cream | `#244a36` | `#fbf7f0` | **9.33:1** | PASS (AAA) |
| Active filter pill | `#ffffff` | `#244a36` | **9.96:1** | PASS (AAA) |
| Footer text on charcoal | `#f7f1e6` | `#1f1813` | **15.59:1** | PASS (AAA) |
| Footer link / accent on charcoal | `#f7c97e` | `#1f1813` | **11.36:1** | PASS (AAA) |
| Form error text on error background | `#991b1b` | `#fef2f2` | **7.60:1** | PASS (AAA) |
| Form success text on success background | `#1b4d32` | `#edf7f1` | **8.90:1** | PASS (AAA) |
| Form input border (non-text 3:1 req) | `#756350` | `#ffffff` | **5.74:1** | PASS (AA) |
| Placeholder text on white | `#6b5b4b` | `#ffffff` | **6.52:1** | PASS (AA) |
| Focus outline on light background | `#8c3419` | `#fbf7f0` | **7.50:1** | PASS (AAA) |
| Focus outline on dark footer | `#f7c97e` | `#1f1813` | **11.36:1** | PASS (AAA) |

---

## Keyboard & Assistive Interaction Testing (Automated CDP + Headless Chrome)

Tested in headless Chromium using real keyboard events and DOM state assertions:

- **Skip to main content link (WCAG 2.4.1):** First focusable element on all 5 pages (`firstFocus = skip-link`). Pressing `Tab` once brings it smoothly on-screen (`top: 16px`) with a high-contrast `3px` focus outline.
- **Heading hierarchy (WCAG 1.3.1):** Verified programmatically on all 5 pages — exactly one `<h1>` per page and zero skipped heading levels (`skips = []`).
- **Mobile navigation menu (`390×844`):** Toggle button sets `aria-expanded="true"` and opens `#primary-navigation`; pressing `Escape` collapses the menu (`aria-expanded="false"`) and returns focus directly to the toggle button. No focus trap.
- **Gallery category filter & lightbox (`gallery.html`):** Clicking `Breads` updates live status region (`role="status" aria-live="polite"`) to *"Showing 3 photographs in breads."*. Opening a photo launches a native `<dialog>` lightbox, `Next photo` advances the counter (`Image 1 of 8` → `Image 2 of 8`), and pressing `Escape` closes the dialog and restores focus directly to the invoking button (`focusRestored: true`).
- **Accessible demonstration contact form (`contact.html`):** Submitting empty triggers an `aria-live="assertive"` error summary with 4 jump links, sets `aria-invalid="true"` on each invalid control, and shows `"Error: ..."` text messages linked via `aria-describedby` (never color alone). Submitting valid entries displays a `role="status"` confirmation message noting no data was transmitted or stored.
- **Responsive layout & console cleanliness:** `desktopOverflow = false` (`1440×900`) and `mobileOverflow = false` (`390×844`) across all 5 pages. `0` JavaScript console errors, `0` failed image loads.

---

## Checklist Before Submission

- [x] All five pages share one consistent header, navigation, and footer
- [x] Skip to main content link and visible `3px` focus outlines exist on every page
- [x] Headings, form labels, required text indicators, and image `alt` text are accurate
- [x] Lighthouse Accessibility score is **100** (target: 95+) on every page
- [x] Keyboard-only navigation & dialog Escape/focus-restoration tests pass
- [x] Real issues found, fixes, and final scores documented in `AUDIT.md`

### Baseline → Final Lighthouse Comparison

| Page | Baseline Perf | Final Perf | Baseline LCP | Final LCP | Baseline CLS | Final CLS | Final A11y |
|---|---:|---:|---:|---:|---:|---:|---:|
| `index.html` | 96 | **100** | 1.0 s | **0.9 s** | 0.128 | **0** | **100** |
| `services.html` | 99 | **100** | 1.1 s | **1.1 s** | 0 | **0** | **100** |
| `about.html` | 96 | **100** | 0.9 s | **0.9 s** | 0.128 | **0** | **100** |
| `gallery.html` | 92 | **98** | 3.4 s | **2.3 s** | 0 | **0** | **100** |
| `contact.html` | 99 | **100** | 0.9 s | **0.9 s** | 0 | **0** | **100** |

## Remaining / Future Improvements

- Add captions and transcripts if promotional or workshop video content is added later.
- Configure HTTP `Cache-Control` headers on the production host (e.g. Netlify or Cloudflare Pages) for even stronger repeat-visit caching.
- If converting the demonstration contact form to a live endpoint in the future, add server-side validation, spam protection, and a clear privacy notice.
