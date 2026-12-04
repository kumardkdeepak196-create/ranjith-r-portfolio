# Ranjith R — Digital Marketing & Growth Portfolio

A production-ready personal portfolio website for **Ranjith R** (Digital Marketing Executive | SEO, SEM & SMM Specialist | Performance Marketing | E-Commerce), built with Next.js App Router, React, TypeScript, Tailwind CSS, Motion, GSAP ScrollTrigger, and Lucide icons.

## Visual & Content Architecture

- **Design System**: Warm ivory (`#F7F6F2`) & pure white (`#FFFFFF`) editorial surfaces paired with deep forest green (`#123D32` / `#0B2B23`), soft sage (`#B9D2C0` / `#E8EFE9`), and warm gold (`#B89B68`).
- **Typography**: `Manrope` for headlines, statistics, card titles, and primary branding; `Inter` for body copy, navigation, tags, and supporting metadata.
- **Single Source of Truth**: All profile details, skills, tools, client websites, brand collaborations, work experience, education, and contact visibility settings live in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Phone Privacy Toggle**: Set `contact.showPhone` to `false` in `src/data/portfolio.ts` before public deployment if you prefer not to publish your mobile number.
- **Optional Portrait Swap**: Set `person.portraitUrl` in `src/data/portfolio.ts` (for example `/ranjith-portrait.webp` placed inside `public/`) to replace the editorial workspace visual in the hero section with a verified photograph.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Contact Form Email Configuration

The contact endpoint at `src/app/api/contact/route.ts` enforces server-side validation, rate limiting, and honeypot spam protection. It never simulates a successful delivery when credentials are absent; instead, it returns HTTP `503` so the UI offers a direct `mailto:` fallback.

Copy `.env.example` to `.env.local` and configure **either**:

1. **Resend**: Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL`.
2. **SMTP (Nodemailer)**: Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_TO_EMAIL`.

## Quality & Production Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Deployment

Deploy seamlessly to **Vercel** (or any Node.js host supporting Next.js App Router):

1. Push this repository to GitHub/GitLab.
2. Import the project in Vercel and add the environment variables from `.env.example` (`NEXT_PUBLIC_SITE_URL` + Resend or SMTP credentials).
3. Build command: `npm run build`, Output: Next.js default.
4. After attaching your custom domain, verify `/sitemap.xml`, `/robots.txt`, and `/opengraph-image`.
