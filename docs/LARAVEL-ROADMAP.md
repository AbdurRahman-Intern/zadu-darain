# Future system roadmap (not built)

Nothing below exists in the code. It describes how the platform could grow so that today's
public site stays valid.

## Suggested order

1. **Content API and admin:** the endpoints in `API-INTEGRATION.md`, plus an admin panel
   (Laravel Filament or Nova) so staff can edit courses, teachers, FAQs, plans and read inquiries.
2. **Accounts and roles:** Laravel Sanctum + a role system (spatie/laravel-permission).
3. **Enrollment and scheduling.**
4. **Live classes, attendance, progress.**
5. **Payments and notifications.**

## Accounts

| Role | Can do |
|---|---|
| Parent | Manage children's profiles, enroll, see schedules, progress and invoices |
| Student | See own classes, join lessons, view progress (child accounts are created and controlled by a parent) |
| Teacher | See assigned students, mark attendance, write progress notes |
| Admin | Everything above plus content, pricing, assignments, reports |

Frontend: add a `src/features/auth/` feature, protected routes in `app/router.tsx`, and a separate
`/portal` area (the reference design's student dashboard belongs here). Keep the public site
unauthenticated.

## Suggested tables

`users`, `roles`, `students` (belongs to a parent user), `courses`, `teachers`, `enrollments`
(student + course + teacher + plan), `class_sessions` (enrollment, start, end, status, join URL),
`attendance` (session, student, status), `progress_notes`, `plans`, `subscriptions`, `invoices`,
`payments`, `inquiries` (status: new / contacted / enrolled).

## Class scheduling

Recurring weekly slots per enrollment (store the timezone: students are worldwide), generated
into `class_sessions`. Offer teacher availability, rescheduling rules and reminders.

## Live classes

Do not build video infrastructure. Embed or link a provider (Zoom, Google Meet, Jitsi, Daily or
LiveKit); the backend creates the meeting and stores the join URL, and the portal shows a
"Join class" button at the right time.

## Attendance and progress

Teachers mark attendance per session. Progress is recorded as notes and course-specific milestones
(for example Qaida lesson number, Hifz portion, Tajweed rule mastered), then shown to parents.
Do not show invented percentages: derive everything from recorded data.

## Payments

Use a hosted provider (Stripe, or a regional gateway where Stripe is unavailable). Never handle
card data in this code. Support recurring plans, family plans and invoices, and trust webhooks only
after verifying their signature.

## Notifications

Laravel notifications over email and WhatsApp Business API (needs Meta approval and templates):
inquiry received, class reminder, missed class, invoice due. Respect each user's language.

## Privacy for children

Collect the minimum, keep parental consent records, restrict teacher access to assigned
students, log access to child data, and provide data export and deletion. Review local law
(COPPA, GDPR-K or equivalent) before launch.
