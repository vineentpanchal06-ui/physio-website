# MoveCare Physiotherapy

A mobile-first, multi-page website for a home-visit physiotherapy practice in
Delhi and Gurugram. Built with Next.js (App Router), React, TypeScript and
Tailwind CSS, designed for Vercel.

**Status:** three public pages are built: Home, About & Services, and Contact &
Book Appointment. The private admin dashboard, analytics and email notifications
are intentionally not built yet.

---

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Other scripts:

```bash
npm run build   # production build (also runs TypeScript checks)
npm run start   # serve the production build
npm run lint    # ESLint
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used for canonical links, sitemap and origin checks. |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public Supabase key (reserved for the future admin login). |
| `SUPABASE_SERVICE_ROLE_KEY` | **Secret.** Server-only key used to save enquiries. Never expose it to the browser. |
| `LEAD_HASH_SALT` | **Secret.** Long random string used to hash visitor IPs. Generate with `openssl rand -hex 32`. |

### Supabase setup (before launching)

1. Create a project at <https://supabase.com> (free tier is enough).
2. Open the SQL Editor and run `supabase/migrations/0001_leads.sql`.
3. Copy the project URL, anon key and service role key into `.env.local`
   (and into Vercel's environment variables for production).
4. When the admin dashboard is built, create an admin user in Supabase
   Authentication and add their user id to `public.admin_users`
   (the SQL file ends with an example).

Without Supabase configured:

- **Development:** enquiries are appended to `.data/leads.ndjson` (gitignored),
  so the form can be reviewed locally.
- **Production:** the API returns a clear error and asks the visitor to call or
  WhatsApp instead. No lead is silently lost.

## Project structure

```
app/
  api/enquiry/route.ts   Enquiry API: validation, spam checks, rate limiting
  layout.tsx             Root layout, fonts, header/footer, sticky call bar
  page.tsx               Home + LocalBusiness/FAQ structured data
  about/page.tsx         About & Services (combined public page)
  contact/page.tsx       Contact & Book Appointment (combined public page)
  not-found.tsx          Branded 404 for unknown URLs
  robots.ts, sitemap.ts
components/
  forms/                 Enquiry form and reusable enquiry panel
  layout/                Header, footer, mobile call bar
  sections/              Home, About & Services, and Contact sections
  seo/                   JSON-LD helper
  ui/                    Buttons, logo, headings, icons
content/                 All copy and business details (single source of truth)
lib/                     Validation, phone helpers, Supabase server client
supabase/migrations/     SQL schema, indexes, RLS policies
```

## Placeholders to replace before launch

All placeholder values live in `content/site.ts` unless noted. Search the
project for `[placeholder]` and `example.com`.

- [ ] Business name (`MoveCare Physiotherapy` / `MoveCare`) — use only if it is
      not already taken in your area.
- [ ] Physiotherapist name (`[Your Name]`) and qualifications.
- [ ] Registration number (`[Add registration number]`).
- [ ] Phone number (`+91 98765 43210`) and WhatsApp Business number.
- [ ] Email address (`hello@example.com`).
- [ ] Clinic/base address and pincode, if you want a full postal address in the schema.
- [ ] Final domain (`https://www.example.com` and `NEXT_PUBLIC_SITE_URL`).
- [ ] Opening hours and the service areas in `content/areas.ts` (currently Delhi and Gurugram).
- [ ] Confirm the services and treatment descriptions in `content/services.ts`
      match your actual practice.
- [ ] Add a real photo of the physiotherapist to replace the initials panel in
      `components/sections/AboutSection.tsx`.
- [ ] Add Privacy Policy / Terms pages before collecting enquiries publicly, and
      link them from the footer.
- [ ] Review the FAQ answers in `content/faqs.ts` for clinical accuracy.

The phone number, WhatsApp number and email are repeated nowhere else, so
updating `content/site.ts` updates the whole site.

## Enquiry API behaviour

`POST /api/enquiry` accepts JSON and:

- validates every field with Zod (Indian mobile numbers normalised to 10 digits);
- rejects unknown services/areas;
- uses a hidden honeypot and a minimum form-fill time;
- checks the request origin;
- rate limits to 5 enquiries per IP per 10 minutes (database-backed when
  Supabase is configured);
- stores a hashed IP, UTM parameters, landing page, referrer and user agent;
- never logs patient names, phone numbers or messages.

## SEO

- Per-page metadata, canonical URL, Open Graph and Twitter cards.
- Dynamic OG image at `/opengraph-image`.
- `MedicalBusiness` and `FAQPage` JSON-LD on the homepage; breadcrumb and page
  JSON-LD on About and Contact.
- Only three public pages are linked: `/`, `/about` and `/contact`. Services and
  locations are sections on those pages, never separate routes.
- The private admin dashboard will live at `/admin` and is intentionally absent
  from public navigation.
- `robots.txt` disallows `/api/` and `/admin/`; previews are noindexed when
  `VERCEL_ENV=preview`.
- `app/sitemap.ts` lists the three public pages.

## Deploy to Vercel

1. Push the project to a Git repository and import it into Vercel.
2. Add the environment variables above (Production and Preview).
3. Deploy, then set `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy.
4. Test one real enquiry and confirm the row appears in Supabase.
