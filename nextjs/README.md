# Solsta: running race website template for Next.js

A one-page website for a mountain trail race or another yearly outdoor sports event: the course, the race categories, entry rules, the finish village, the trail day and a results history. It is a Next.js project (App Router, TypeScript, React 19) with no UI or animation libraries. The scroll motion is CSS scroll-driven animations plus a small motion kit. It looks and behaves exactly like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot, at desktop and phone widths.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

`next.config.mjs` sets `output: 'export'`, so the build is plain HTML, CSS and JS in `out/`: upload it to any static host (Netlify, Cloudflare Pages, GitHub Pages, S3) or deploy the project to Vercel. To add server features (a form handler, API routes), remove `output: 'export'` and deploy to a Node host or Vercel.

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Title, description, Open Graph, fonts, the motion switch |
| `app/page.tsx` | The page: sections in order |
| `components/sections/` | One component per section: `A` (the skip link), `Navigation`, `Start`, `Course`, `Races`, `Crew`, `Kit`, `Orvalle`, `Editions`, `Entry`, `Trailday`, `Faq`, `Contact`, `Footer` |
| `components/ui/NavigationBar.tsx` | The interactive part: the top bar that slides away on scroll and the phone menu overlay |
| `styles/` | The design as plain CSS: colours, fonts and sizes in the tokens file (start there to restyle), then each section and its scroll animation |
| `lib/motion/` | The motion kit and the per-section scene scripts (course, races, kit, editions, trail day) |

Text lives in the section components as plain JSX: edit it there. To drop a section, remove it from `app/page.tsx` and its links in `NavigationBar.tsx`.

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (Chrome, Edge, Safari 26+) and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. On a mouse or trackpad the wheel scrolls smoothly; touch scrolling is native.

The motion kit changes the DOM after the page loads: it adds `is-in` to revealed elements, splits `data-8b-split` text into letters and numbers `data-8b-items` groups. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-surface`, `font-tiktok-sans`, `font-google-sans`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (dates, distances, fees, places, names), the contact details and the Open Graph image (`data-8b-placeholder` marks them). The race office form (`components/sections/Contact.tsx`) posts to a `mailto:` address as plain text: connect it to a form service or remove it. The Download the GPX link points at a file that is not in the package. See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
