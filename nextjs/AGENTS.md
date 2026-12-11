# AGENTS.md: running race website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a mountain trail race or other yearly outdoor sports event, with the course, race categories, entry rules and results history. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i`/`--n` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- `components/ui/NavigationBar.tsx` is the top bar and the phone menu overlay. It needs `.nav__bar`, `.nav__overlay`, `.nav__menu`, `.nav__close` and the `is-hidden` and `is-open` classes, and it calls `window.motionKit.wheel` to pause smooth scrolling while the menu is open.
- Selectors the scene scripts in `lib/motion/scenes.js` use:
  - course: `.course__track` `.course__part` `.part__alt`
  - races: `.races__deck` `.race`
  - kit: `.kit__list`
  - editions: `.editions__sky` `.ed__layer` `.ed__word` `.ed__year` `.ed__table` `.ed__day` `data-sky`
  - trail day: `.td__line`
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `First light` is 11, `to last light` is 13, `Long` is 4, `Half` is 4, `Vertical` is 8, `Clear` is 5, `One` is 3, `day` is 3, `Solsta` is 6. Update it when the words change: the two headline lines on the first screen, the race names, the two words "One day" and the footer wordmark. The editions scene rewrites its own word's `--len`.
- The course scene reads the altitude from the `value` attribute of each data element with the class `part__alt` (a plain number of metres), not from the visible text; keep both in step. It measures the part tiles, so tiles can be added or removed (no CSS rule counts them).
- Each table row in the editions section has a `data-sky` value (clear, fog, snow, wind, heat, none or storm) that must match one of the seven sky layers in the held tile; the scene copies the weather word and the year from the row.
- The three race cards sit on a three-column grid. The sky tiles of the first screen, the race cards and the contact tile take their colours from their own `--hour` value (the contact scene animates it from .6 to .78; the editions tile is covered by its `data-sky` layers). The kit scene reads its list items, so items can be added.
- The night photo in the finish village section is six tiles of one image, each placed by its `--c` and `--r` values; the motion CSS times them in pairs by `:nth-of-type`, so keep six tiles.
- Colours and fonts are variables in the tokens file in `styles/`: `--color-1` #111111 (page ground, text on lime buttons and badges, borders and hard shadows), `--color-2` #ececea (body text on the black ground, the light cards and part of the fog, storm and not-run skies), `--color-3` #ff4a14 (orange: the light that crosses photos, the button sweep, the heat sky, the glow behind the contact cards), `--color-4` #c2f47c (lime: buttons, badges, link underlines, course part numbers, kit boxes, focus outline, hover colour), `--color-5` #8e6cf5 (violet: ends of the sky gradient, snow, wind and storm skies), `--color-6` #f6b5e3 (pink in the sky gradient and the wind and storm skies), `--color-7` #c9f2e3 (mint: base of the sky tiles, clear and snow skies), `--color-8` #ffc58c (peach in the sky gradient and the clear and heat skies), `--color-9` #a3a3a3 (grey for labels, course facts, table heads, hairlines, quote credit), `--color-10` #ffffff (white in the sky gradient and skies, form field background), `--color-11` #241a4a (deep violet of the night over the contact tile), `--color-12` #1d1d1d (dark card surfaces). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image` from `app/layout.tsx`, set `twitter:card` to `summary`).
- Enter the ballot buttons (top bar and overlay in `components/ui/NavigationBar.tsx`, first screen in `Start.tsx`): now `#entry`; owner's target: your registration or ballot page.
- See how the course spends them link on the first screen: now `#course`; keep, or point at a course page.
- Download the GPX of the Long link (`Course.tsx`): now `solsta-2027-long.gpx` (the file is not in the project; the link has the `download` attribute); put your own GPX file in `public/` and link it, or remove the link.
- Volunteer in 2027 link (`Crew.tsx`): now `#contact`; your volunteer sign-up page.
- Get the ballot reminder button (`Entry.tsx`): now `#contact`; your reminder or mailing-list sign-up.
- Ask the office link (`Faq.tsx`): now `#contact`; keep, or your contact page.
- Send to the office button of the race office form (`Contact.tsx`): the form posts to a `mailto:` address as plain text; it opens the visitor's mail program and does nothing in a browser without one. Replace it with your form handler (Formspree, Netlify Forms or your own endpoint: post `new FormData(form)` from a client component), or remove the form and keep the email and phone. Fields: `name`, `email`, `topic`, `message`.
- Instagram, YouTube and Strava club links (`Footer.tsx`): now the home pages of those sites; your own profile and club addresses.
- Race rules and Privacy links in the footer: now `#contact`; your rules and privacy pages.
- The name SOLSTA (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (13, Unsplash: course 5, crew 4, kit 1, orvalle 1, trailday 2): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Date and daylight: Saturday 19 June 2027, first light 04:50, last light 21:40, "sixteen hours and fifty minutes" of sun, the page title and meta description (opening, races, FAQ).
- Course: 58 km, five parts with distances, climbs and altitudes (1,310, 1,890, 2,610, 2,742 and 1,040 m), eleven tops above 2,400 m, 3,900 m up, 2,700 m down, the place names Orvalle, Pra Bas, Sella, Kessel Tor, Kessel Hut.
- Races: Long 58 km, Half 27 km, Vertical 6 km, start times 04:50, 09:30, 17:40, and 900, 700 and 300 places.
- Fees and what they include: €145, €95, €45, the bus at 03:30, aid stations, a seat at the long table, dinner at Kessel Hut.
- Dates of the ballot: 11 to 31 January, the draw on 8 February, pay by 1 March, book the trail day by 15 April, transfers until 1 May.
- Rules and cut-offs: no qualifying race but a 40 km mountain race asked of Long runners, poles allowed, cut-offs at the col 12:30, Kessel Tor 15:40, finish 21:40, Half 14:00 and 19:30, Vertical 20:10, the 2,000 m lower route, the 03:00 forecast.
- Results history: ten editions from 2017 to 2026 with weather notes, fastest names and times, finisher counts, the cancelled 2020 and the stopped 2019.
- Crew: "212 people", six aid stations, two radio posts, a kitchen at 2,100 m, four named volunteers and the quote by Marta Albi.
- Kit list: ten required items, the 1.4 kg total, "one litre of water", a blanket of at least 1.4 × 2 metres, aid stations up to 9 km apart.
- The village: 640 people, 1,900 seats, long table from 19:00, band until 01:00, 300 beds, school gym at €18 with breakfast at 03:30, train and post bus of 40 minutes.
- Trail day: one day of trail work in May per place, 07:30 to 15:30, any Saturday in May or two weekday mornings, a stone numbered with the bib instead of a medal.
- Contact: the address, hours (Monday to Friday 09:00 to 12:00, race week 07:00 to 21:40), answers within two working days or within the hour in race week; the email, phone and footer social profiles are placeholders.
- Organisation: "SOLSTA Mountain Race Association" and the year 2027 (footer), the first edition in 2017 with 212 starters, nine editions run and one cancelled.

## Known limits
- Without JavaScript the menu button cannot open the overlay, and below 1081 px the seven top-bar links are hidden; the footer links and the Enter the ballot button remain. The page still reads in full: the course row is a plain grid and every box in the kit list is ticked.
- The race office form posts to a `mailto:` address as plain text and does nothing on devices without a mail program.
- The Download the GPX link points at a file that is not in the project, so it fails until you add the file.
- The course is held while its row slides sideways, about one and a half to two screens of scroll on a laptop or a phone, and its tiles are lifted by up to 30% of the screen height, so on short windows the highest tiles can reach the top edge and be cut off.
- Without scroll-driven animation support (Firefox today) the page shows its finished layout: the course row is a plain grid, the race cards sit in their row, every kit box is ticked, the night photo is whole, the editions tile keeps its first sky and the wheel scrolls natively; only the first screen load-in plays. With reduced motion on, that stops too; hovers and the top bar sliding away on scroll still run.
- The fonts are variable (TikTok Sans for display and Google Sans for text) loaded from Google; the widening words depend on the display font having a width axis, and a fallback font will not widen.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and SOLSTA left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #111111, `neutral` or `on-surface` #ececea, `secondary` #ff4a14, `primary` #c2f47c, `tertiary` #8e6cf5, `sky-pink` #f6b5e3, `sky-mint` #c9f2e3, `sky-peach` #ffc58c, `caption` #a3a3a3, `white` #ffffff, `night` #241a4a, `card-dark` #1d1d1d. Fonts: `font-tiktok-sans`, `font-google-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`, `.m-btn-2__label`, `.m-btn-3__bars`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3` (inside: `.m-surface-3__sky`);
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
