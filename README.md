# Monca Solutions — Website

The official website for **Monca Solutions**, an AI solutions agency helping local businesses and startups grow with:

1. **AI Marketing** — Google & Meta ads, AI-written creative, review management
2. **AI Agents & Automation** — chatbots, lead follow-up, booking agents, workflow automation
3. **Web & App Development** — business websites, custom web/mobile apps, hosting and maintenance

Built with **Next.js (App Router)**, **React**, **TypeScript** and **Tailwind CSS v4**, deployed on **Vercel**.

## Features

- Single-page, fully static site (fast and free to host)
- Responsive layout with a mobile menu
- Brand theme: navy `#0B1B3A` with volt green `#C6FF00`, Michroma headings and Inter body text via `next/font`
- Favicon, Apple touch icon and social share image generated from the logo
- All content (email, booking link, services, portfolio) in one editable file

## Getting started

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Editing content

Almost everything you'll want to change lives in **`lib/site.ts`**:

| What | Where |
| --- | --- |
| Contact email | `site.email` |
| Calendly booking link | `site.calendlyUrl` |
| Live domain (used for share previews) | `site.url` |
| Services and bullet points | `services` |
| Portfolio projects | `projects` (set `placeholder: false` and add a `link` for real work) |
| "How it works" steps | `steps` |

Colors and fonts are defined in the `@theme` block of `app/globals.css`.

## Project structure

```
app/
  layout.tsx            fonts, page title, SEO and share metadata
  page.tsx              assembles the page sections
  globals.css           Tailwind import + brand theme
  icon.svg              favicon
  apple-icon.png        iPhone home-screen icon
  opengraph-image.png   image shown when the link is shared
components/             Navbar, Hero, Services, Process, Portfolio, Contact, Footer
lib/site.ts             all editable content
public/logo.svg         logo for dark backgrounds
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Sign in at [vercel.com](https://vercel.com) with GitHub and click **Add New → Project**.
3. Import `moncasolutions-website`. Vercel detects Next.js automatically; keep the defaults and click **Deploy**.
4. Every push to `main` redeploys the site automatically.
5. To use a custom domain, open the project's **Settings → Domains** in Vercel and follow the DNS steps.

## License

© Monca Solutions. All rights reserved. Code is public for portfolio purposes; logo and brand assets may not be reused.
