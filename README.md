# Omar Mohamed Portfolio

Production-ready Next.js App Router portfolio for Omar Mohamed.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Edit portfolio content

All personal, skill, experience, project, social, photo, and CV content is in:

```text
src/content/content.ts
```

Missing details are clearly marked `[PLACEHOLDER]`. Add projects as objects in
the `projects` array. Project filtering is generated from each project's
`technologies` array.

## Contact email setup

The contact form posts to `/api/contact`. The API route validates the request,
blocks honeypot submissions, applies a basic in-memory IP rate limit, and sends
email through Resend.

Only you can complete these steps:

1. Create or sign in to a Resend account.
2. Create an API key and add it to `.env.local` as `RESEND_API_KEY`.
3. Set `CONTACT_TO_EMAIL=mindgames765@gmail.com`.
4. For production, verify your domain in Resend and set
   `RESEND_FROM_EMAIL` to a sender on that domain. The Resend test sender
   `onboarding@resend.dev` is suitable only for limited testing and may have
   recipient restrictions.
5. Set `NEXT_PUBLIC_SITE_URL` to your final production URL.
6. Deploy on Vercel and add the same environment variables in Vercel.
7. Submit the contact form and confirm that the test email arrives at
   mindgames765@gmail.com.

The contact form is not fully verified until you receive that test email.

## Quality commands

```bash
npm run lint
npm run typecheck
npm run build
```

Use `npm run dev` for local browser testing at 360px and desktop widths.
