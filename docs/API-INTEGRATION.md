# Laravel API integration guide

The frontend already speaks the shape of the future API. To connect it:

1. Build the endpoints below in Laravel.
2. Set `VITE_API_MODE=http` and `VITE_API_BASE_URL` in `.env`.
3. Enable CORS for the site origin in Laravel.

No component needs to change: only `src/features/*/services/*Service.ts` choose the data source.

## Endpoints

| Method | Path | Returns | TypeScript type |
|---|---|---|---|
| GET | `/api/v1/courses` | list | `Course[]` |
| GET | `/api/v1/courses/{slug}` | one (404 if missing) | `Course` |
| GET | `/api/v1/teachers` | list | `Teacher[]` |
| GET | `/api/v1/teachers/{slug}` | one (404 if missing) | `Teacher` |
| GET | `/api/v1/pricing-plans` | list | `PricingPlan[]` |
| GET | `/api/v1/testimonials` | list | `Testimonial[]` |
| GET | `/api/v1/programs` | list | `Program[]` |
| GET | `/api/v1/faqs` | list | `Faq[]` |
| POST | `/api/v1/inquiries` | receipt | `InquiryReceipt` |

All types are in `src/types/index.ts`. Family plans are a `PricingPlan` with `kind: "family"`
(the `FamilyPlan` type adds `maxStudents`).

## Response envelope

Use Laravel API Resources, which wrap output in `data` (and `meta` for collections):

```json
{ "data": [ { "id": "1", "slug": "tajweed", "age_groups": ["all"] } ], "meta": { "total": 9 } }
```

Keys may be snake_case: `services/adapters/caseAdapter.ts` converts them to camelCase on the way
in, and converts the inquiry payload to snake_case on the way out.

## Translatable fields

Fields typed `LocalizedString` / `LocalizedList` are objects keyed by language:

```json
{ "title": { "en": "Tajweed", "ar": "التجويد", "ps": "تجوید", "fa": "تجوید" } }
```

`spatie/laravel-translatable` produces exactly this (return all translations, not just the
current locale). Only `en` is required; other languages fall back to English.

## Inquiry request

`POST /api/v1/inquiries` receives (after snake_case conversion):

```json
{
  "contact_name": "…", "phone": "+93…", "country": "…", "preferred_language": "ps",
  "age_group": "children", "course_slug": "tajweed", "preferred_schedule": "evening",
  "message": "…", "consent": true
}
```

Validate again on the server with the same rules as `src/features/inquiries/schema.ts`
(name 2 to 100 chars, phone pattern, message at most 500, consent must be true). Return **201** with
`{ "data": { "id": "…", "received_at": "ISO-8601" } }`, and **422** with Laravel's standard error
body on validation failure. Add rate limiting and a honeypot or CAPTCHA, because this is a public form.

## Errors

Services throw on non-2xx responses. TanStack Query exposes this as `isError`, and `QueryState`
shows a retry panel. A 404 on a detail endpoint is mapped to `data: null`, which renders the
"not found" page.

## Filtering and pagination

The course list currently filters in the browser (9 items). When the catalogue grows, add query
parameters (`?category=quran&q=taj&page=2`), pass them from `CoursesPage` through `useCourses`,
and include them in the query key so results cache correctly.

## Security notes

* `VITE_*` values are public. Keep secrets and API tokens on the server.
* When accounts are added, prefer Laravel Sanctum cookie sessions over tokens in `localStorage`.
  Set `withCredentials: true` in `services/api/client.ts` at that point.
* Store the minimum for children: guardian contact only (already how the form works).
