# Noor Academy: Online Islamic Academy Website

Public, multilingual (English, Arabic, Pashto, Dari) marketing site for an online Islamic academy.
Built with React 19, Vite 8, TypeScript, Tailwind CSS 4, React Router 7, TanStack Query, Axios,
React Hook Form + Zod, i18next and Lucide icons.

**Status:** frontend complete with mock data. No backend, login, payments or live classes exist yet
(see `docs/LARAVEL-ROADMAP.md` for how they would be added).

## Quick start

```bash
npm install
cp .env.example .env     # then edit values
npm run dev              # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run typecheck` | TypeScript check only |
| `npm run build` | Type-check, then production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run check:locales` | Fails if any language is missing a translation key |

## Environment variables (`.env`)

| Variable | Purpose |
|---|---|
| `VITE_API_MODE` | `mock` (default) uses built-in mock data; `http` calls the Laravel API |
| `VITE_API_BASE_URL` | Laravel API base, e.g. `https://api.example.org/api/v1` |
| `VITE_SITE_URL` | Public site URL, used in canonical and Open Graph tags |
| `VITE_WHATSAPP_NUMBER` | Digits only, international format. **Currently a placeholder** |
| `VITE_CONTACT_EMAIL` | Shown in footer and contact page. **Placeholder** |
| `VITE_INTRO_VIDEO_URL` | Optional `.mp4` for the Teaching Method video panel |
| `VITE_MOCK_DELAY_MS` | Fake network delay for mock services (default 450) |

Everything prefixed `VITE_` is public in the browser bundle. Never put secrets in it.

## Renaming the academy

The name is **not final**, so it lives in one place: `src/services/config/brand.ts`.
Translations use `{{brand}}` placeholders instead of the name. Also replace the logo mark in
`src/components/layout/BrandLogo.tsx`, `public/favicon.svg`, `public/og-image.svg` and the
`<title>`/meta defaults in `index.html`.

## Folder architecture

```
src/
  app/                 App shell: providers (React Query, i18n), router (lazy routes)
  pages/               One thin file per route; they only compose feature components
  features/<name>/     components/ hooks/ services/ for each domain
    courses  teachers  testimonials  pricing  programs  faq  inquiries  teaching-method  home
  components/
    ui/                Generic building blocks (Button, Card, Section, Accordion, QueryState)
    layout/            Header, Footer, RootLayout, PageHero
    navigation/        Language switcher, nav item list
    illustrations/     Original SVG artwork (hero, course tiles, avatars, decor)
    shared/            Seo
  services/
    api/               axios client + mock response helper
    adapters/          snake_case <-> camelCase conversion for Laravel
    config/            env + brand
  mocks/               Mock data (only mock services import it)
  locales/{en,ar,ps,fa}/translation.json
  hooks/ lib/ types/ styles/
```

### How data flows

```
CourseCard -> useCourses() -> courseService -> mock (today) | Laravel REST (later)
```

* Components never import mock data or call axios directly.
* Each `*Service` is an interface with a mock and an HTTP implementation, picked by `VITE_API_MODE`.
* Hooks wrap TanStack Query; `QueryState` renders loading, error (with retry), empty and success.
* All responses use `ApiResponse<T> = { data, meta? }`, matching Laravel API Resources.

## Multilingual and RTL

* Interface text: `src/locales/<lang>/translation.json`, used via `t('key')`.
* Content from services (course titles, FAQs...) is a `LocalizedString` `{ en, ar, ps, fa }`
  read through `useLocalized()`; missing languages fall back to English.
* `src/lib/i18n.ts` sets `<html lang>` and `<html dir>` on every change; the choice is saved in
  `localStorage` (`noor.language`).
* Layout uses Tailwind logical utilities (`ps-*`, `me-*`, `start-*`, `text-start`), so RTL needs no
  per-component mirroring. Directional icons use `rtl:rotate-180`.
* Fonts switch by `lang`: Inter and Playfair Display (English), Noto Naskh Arabic (Arabic),
  Noto Sans Arabic (Pashto, Dari). All are self-hosted via Fontsource.

> **Translation review needed.** Arabic, Pashto and Dari text was machine-drafted. Have a native
> speaker review all three before launch, especially Pashto and Dari.

## Mock data and placeholders

All mock content is in `src/mocks/`. Anything that is not real is labelled in the UI:

* Teachers: `isPlaceholder: true` shows a "Sample content" badge and sample notice.
* Testimonials: placeholders with a "Sample content" badge. **No fake reviews or statistics.**
* Pricing: `price: null` shows "Contact us for pricing". Set `price` to show a real amount.
* Contact details: placeholder WhatsApp number and email.
* Course and FAQ text is a reasonable draft; the academy must review it.

To test error states: run `localStorage.setItem('noor.simulateError','1')` in the browser console and reload.

## Inquiry form and WhatsApp

`src/features/inquiries/`: React Hook Form + Zod (`schema.ts`). Error messages are translation keys.
Submitting calls `inquiryService.create()` (mock now; `POST /inquiries` later, converted to
snake_case). "Send via WhatsApp" validates, then opens a prefilled `wa.me` link. For children only
guardian contact details are collected. In mock mode the success screen says nothing was sent.

## Testing done

See `docs/QA-REPORT.md` for exactly what was and was not verified.

## Further documentation

* `docs/API-INTEGRATION.md`: endpoints, JSON shapes, switching to Laravel
* `docs/LARAVEL-ROADMAP.md`: accounts, scheduling, live classes, payments, etc.
