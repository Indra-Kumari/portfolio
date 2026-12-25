# Portfolio

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Supabase, Resend.

## Run locally

    npm install
    cp .env.example .env.local
    npm run dev

Without Supabase variables the site shows the CV projects in `data/projects.json`.
Personal details (name, about, experience, education, skills, links) are in `lib/site.ts`.

## Supabase setup (manual steps)

1. **Create a project** at https://supabase.com/dashboard > New project. Pick a region near your visitors and save the database password.
2. **Create the database and storage.** SQL Editor > New query, paste all of `supabase/schema.sql`, Run.
   Then run `supabase/seed.sql` the same way to add the six projects from your CV.
3. **Create the admin user.** Authentication > Users > Add user > Create new user. Enter your email and a strong password, and tick "Auto Confirm User".
4. **Make that user the admin.** SQL Editor, paste `supabase/make-admin.sql`, replace `you@example.com`, Run. The result must show your email.
5. **Turn off sign-ups.** Authentication > Sign In / Providers: switch off "Allow new users to sign up" and keep the Email provider enabled.
6. **Copy the keys.** Project Settings > Data API for the Project URL, and Project Settings > API Keys for the publishable key. Put both in `.env.local`. Never use the secret or service_role key in this app.
7. **Check the bucket.** Storage should list `project-images`, marked Public.
8. Restart `npm run dev`, open `/admin`, sign in and add a project.

## Editing your details

Run `supabase/content.sql` once in the SQL Editor. Then use the **Site content** tab in `/admin` to change your profile,
photo, experience, education, skills and contact links. Until you save there, the values in `lib/site.ts` are shown.

## Resend setup

1. Sign up at https://resend.com and create an API key.
2. Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in `.env.local`.
3. With the default `onboarding@resend.dev` sender, mail can only go to the address of your Resend account.
   To send elsewhere, verify a domain in Resend and set `CONTACT_FROM_EMAIL`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On https://vercel.com choose Add New > Project and import it.
3. Add every variable from `.env.example` under Environment Variables, with `NEXT_PUBLIC_SITE_URL` set to your real address.
4. Deploy. `NEXT_PUBLIC_*` values are built into the site, so redeploy after changing them.

## Notes

- The home page revalidates every 60 seconds; saving in `/admin` refreshes it straight away.
- Route protection lives in `proxy.ts` (Next.js 16's name for middleware).
- The contact form has a honeypot but no rate limit. Add one if you get spam.
