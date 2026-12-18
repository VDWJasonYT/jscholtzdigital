# JScholtz Digital: Landing Page

Marketing site for **JScholtz Digital**. Built with React 18, TypeScript, Vite, and Tailwind CSS.
The homepage is a Vite multi-page app. Indexed practice guides stay as static HTML in `public/`.

## Sections

Hero, comparison, AI workforce, technology solutions, how it works, pricing, security, work, industries, about, FAQ, contact.

## Run it locally

Requires Node.js 18+.

```bash
npm install
npm run dev        # start the dev server (http://localhost:5173)
npm run build      # type-check + production build into /dist
npm run preview    # preview the production build
```

## Deploy

The build is a static site in `dist/`. Drop it on any static host:

- **Vercel / Netlify:** connect the repo, framework preset "Vite", build
  command `npm run build`, output directory `dist`.
- **Cloudflare Pages / GitHub Pages:** same build command and `dist` output.

## Things you'll want to edit

| What | Where |
| --- | --- |
| Contact details (email, WhatsApp, LinkedIn) | `src/site.ts` |
| Portfolio, services, prices, FAQ, agents | `src/data.ts` |
| Homepage and page sections | `src/sections/blocks.tsx`, `src/pages/` |
| Headline / hero visual | `src/sections/blocks.tsx`, `src/components/HeroVisual.tsx` |

## Brand tokens

Single electric-blue accent from the logo: no orange anywhere.

- Primary blue `#1A6FD0` · hover `#155BB0`
- Highlight `#4DA3FF` · deep `#0B4F9E`
- Surfaces: `#EFEFEF` (hero), `#FFFFFF` (about), `#F5F5F5` (portfolio/testimonials)
- Ink: `gray-900`

## Notes

- The hero illustration is an original SVG. It does not use a 3D library. Motion stops when the visitor prefers reduced motion.
- The enquiry form opens the visitor's email app or WhatsApp with the details filled in. Nothing is stored on a server. A consent tick is required, and a hidden field is left empty to catch automated submissions.
- AI agents on the site are marked In Development. Do not describe one as ready to deploy.
- `npm run check` reads `dist/` after `npm run build` and confirms sitemap URLs, canonicals, published rand prices, and the agent status line.
