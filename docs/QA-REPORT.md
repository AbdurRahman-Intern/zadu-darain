# QA report

Date: 2026-12-07. Tested on the production build (`vite preview`) with headless Chromium (Playwright).

## Verified (automated, passing)

* `npm run typecheck`: no errors; no use of `any`.
* `npm run build`: succeeds; total `dist/` about 1.7 MB including fonts; routes are code-split.
* `npm run check:locales`: en, ar, ps, fa all have the identical 272 keys.
* **Route sweep:** 13 routes (all pages, a course and teacher detail, an unknown URL, an unknown
  course) x 4 languages x 2 viewports (1366 and 390 px wide). For each: no console errors or
  warnings, no uncaught exceptions, `<html dir>`/`lang` correct for the language, no horizontal
  scrolling, exactly one `<h1>`, and no raw translation keys visible.
* **Behaviour:** language switch, persistence after reload, RTL/LTR flip; FAQ accordion and category
  filter; course search, empty state; form validation (empty, invalid phone), `aria-invalid`,
  successful submit, demo-mode notice, prefilled WhatsApp link; `?course=` preselection; simulated
  API failure with retry recovering; not-found course page; mobile menu; skip link.

## Verified by looking at screenshots

Home (English desktop, Arabic desktop, English mobile, Arabic mobile), Pricing, Course detail,
and Contact in Arabic. Defects found this way and fixed: mobile header overflow, cropped skyline
shapes, letterboxed teacher avatars, footer skyline overlapping content, squashed plan icon,
leaf decoration over titles, unbalanced programs grid.
I did not visually review every page in every language: Pashto and Dari were checked by the
automated sweep only (direction, overflow, errors), not by eye.

## Not done: please be aware

* **No automated accessibility audit** (axe or Lighthouse) was run. Semantic markup, labels, focus
  styles, skip link and ARIA were built in and spot-checked, but contrast and screen-reader behaviour
  are unmeasured. Gold text on light backgrounds uses a darker gold (`gold-700`) for contrast.
* **No performance measurement** (Lighthouse). The main JS chunk is about 590 KB (190 KB gzip)
  because all four translation files and the shared libraries load up front; lazy-loading
  locales is a sensible next optimisation.
* **No unit or end-to-end test suite and no ESLint** are committed; the checks above were scripts.
* **Real devices and other browsers** (Safari, Firefox, actual phones) were not tested.
* **Translations are machine-drafted** and need native review (Pashto and Dari especially).
* **Link previews:** social crawlers do not run JavaScript, so Open Graph tags set per page will
  not show on shared links. Add prerendering or server-side rendering before relying on them.
* **Sitemap/robots** use `example.org`; replace with the real domain. The sitemap lists only
  static pages, not course or teacher URLs.
* **Artwork:** original SVG illustrations are simpler than the reference boards; swap in
  commissioned art and real teacher photos when available (`photoUrl` on a teacher shows a photo).
* **Backend not built**, so the form sends nothing; the UI says so.
