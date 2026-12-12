# Hamna Zahid — Personal Portfolio

A responsive Next.js portfolio inspired by the editorial structure and systems-focused presentation of abiaryan.com, rewritten for Hamna Zahid's professional profile.

## Run locally

Requirements: Node.js 20+

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm start
```

## Deploy

1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Keep the default Next.js build settings.
4. Add `hamnazahid.com` in Vercel project settings and point the domain DNS records to Vercel.
5. Verify the domain in Google Search Console and submit `https://hamnazahid.com/sitemap.xml` after deployment.

## Personalization checklist before publishing

- Confirm the headline and professional positioning.
- Replace generic social profile links in `app/page.tsx` with your actual LinkedIn and GitHub URLs.
- Replace `hello@hamnazahid.com` with an email address you actively use.
- Add public GitHub/demo links and verified case studies to the Selected Work section.
- Add article URLs when research notes are published.
- Review all role dates and descriptions.
- Add a professional portrait only if you want one; the current layout intentionally follows the reference's typography-led, no-hero-photo approach.

## Content accuracy

The page uses known career history and areas of work. It intentionally avoids inventing public case-study links, client names, testimonials, certifications or project metrics.
