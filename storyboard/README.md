# Portfolio application and design review

The approved Journey design is the public portfolio. Netlify builds this directory using the root repository's `netlify.toml` and publishes `dist` when changes reach `main`. The previous static portfolio remains in the repository as an archive.

## Preview

```sh
cd storyboard
npm install
npm run dev -- --port 4175
```

Open <http://127.0.0.1:4175/> for the full public portfolio. Open <http://127.0.0.1:4175/storyboard.html> for design review: choose Fieldwork, Systems, Studio, or Journey; select one of four story frames; switch to mobile size; or play the optional looping sequence. Interacting with the embedded portfolio pauses playback. **Open full concept** shows the complete scrolling page in a separate tab.

Journey opens with Troy's name and existing workshop photograph, followed by linked RoboSub, RoboBoat, and NablaNotes photographs. It keeps the experience timeline and places the project library below it: opening → experience timeline → project library → contact. Nine aligned cards form three desktop rows, with alternate styles available in a collapsed comparison above them, with individual **View more** links and **Show more projects** for the remaining work. RoboSub, RoboBoat, and the other linked photographs/milestones jump to the matching card. Hidden targets expand automatically; keyboard jumps move focus to the destination. On `preview.html`, use `?direction=portfolio&scene=case-study` for the timeline, `?direction=portfolio&scene=work` for the grid, or `?direction=portfolio&flow=all` for the whole page. Older `direction=timeline` preview links also open Journey. The homepage always shows the complete approved Journey design.

The current briefs are [public/portfolio-prompt.md](public/portfolio-prompt.md) and [public/timeline-prompt.md](public/timeline-prompt.md). Both preserve the timeline with the project library further down the page.

```sh
npm run build
npm run preview -- --port 4176
```

The production preview is at <http://127.0.0.1:4176>. The build is self-contained in `dist/`. Fonts, photography, and the existing résumé are local. Do not open the source HTML directly with `file://`; it needs Vite to compile TypeScript. Review screenshots and browser-check results are in `review/`.

## Component integration

The parent repository retains the previous static HTML/CSS/JavaScript site. Production now uses this Vite application with React, TypeScript, Tailwind CSS 4, GSAP, `@gsap/react`, and Lucide icons. The root Netlify configuration builds this directory, publishes only `dist`, and applies the local-asset content security policy. Same-origin framing permits the separate review board to show its previews.

- Reusable components: `components/ui/window-grid.tsx`, plus `components/ui/reading-morph-card.tsx` and its adjacent CSS.
- Selected card design and interaction notes: [MORPH-CARDS.md](MORPH-CARDS.md).
- Standalone demos: `demo.html` (nine-image WindowGrid) and `morph-demo.html` (ReadingMorphCard). Their local Unsplash assets are documented in [DEMOS.md](DEMOS.md).
- Featured project cards: `components/featured-projects.tsx`.
- Shared roles, results, metrics, and carousel scenes: `project-previews.ts`.
- Integration styles: `morph-projects.css`.
- Main views and storyboard controls: `main.tsx`.
- Personal opening and portrait layout: `components/profile-intro.tsx` and `profile.css`.
- Project cards and individual project pages: `components/project-library.tsx`.
- Dated experience timeline and project links: `components/experience-timeline.tsx` and `journey.css`.
- Three-row grid, details, and responsive layout: `project-library.css`.
- Existing project content snapshot: `project-content.json`, sourced from the root `index.html` cards and `script.js` detail data.
- Individual project entry point: `project.html`.
- Public homepage: `index.html`; separate review board: `storyboard.html`; single-scene design previews: `preview.html`.
- Content and `WindowItem[]` props: `data.ts`.
- Styling and local font faces: `styles.css`.
- Shared class utility: `lib/utils.ts`.
- shadcn configuration: `components.json`; `@/` resolves to this folder.

`components/ui` is the common destination for reusable primitives, matching the supplied import path and shadcn's configured `ui` alias. The folder and aliases already exist here. For future shadcn components, run `npx shadcn@latest add button` **from this preview directory**, then review the generated change. Neither component needs a context provider or global state store. Tailwind uses the official Vite plugin; TypeScript and the Vite alias are already configured. References: [shadcn's Vite setup](https://ui.shadcn.com/docs/installation/vite), [Tailwind's Vite setup](https://tailwindcss.com/docs/installation/using-vite).

The supplied WindowGrid remains in the header, timeline, and standalone demo. Header photos open together once; timeline photos reveal on scroll in the full concept and use entrance mode in embedded previews. The lower library keeps an equal-column CSS grid and offers three comparison choices: the chosen morph cards (default), the first prompt's window reveal, and a still reference. The two animated effects run separately. Roles/results and direct project links remain visible. See [GALLERY-COMPARISON.md](GALLERY-COMPARISON.md) for direct preview links and implementation details. The first nine projects form three aligned rows on desktop, two columns on tablets, and one on phones. All people and technical diagrams remain visible without cropping. Reduced motion disables the remaining window transforms and makes project jumps immediate.

## Content and assets

Personal contributions and project descriptions come from the existing portfolio. Competition outcomes were checked against RoboNation and Team Inspiration; see [RESULTS.md](RESULTS.md) for the corrections and exact sources. Copy is shortened for storyboard use; proposed headlines are design examples. No new employers, awards, launch claims, availability, or performance figures have been invented. The existing résumé is copied unchanged.

| Local asset | Original source in this repository |
|---|---|
| `public/images/robosub-team.jpg` | `images/featured/robosub-team.jpg` |
| `public/images/roboboat-crew.jpg` | `images/featured/roboboat-crew-wide.jpg` |
| `public/images/zip-launchpad.jpg` | `images/featured/zip-launchpad.jpg` |
| `public/images/onyx-cad.jpg` | `images/new-project/header.jpg` |
| `public/images/roboboat.jpg` | `boat-in-water.jpg` |
| `public/images/nablanotes.webp` | `images/nablanotes/solve.webp` |
| `public/images/nablanotes-brand.jpg` | `images/nablanotes/demo-poster.jpg` (unchanged brand artwork for the header) |
| `public/images/opensim.png` | `images/me230/desktop.png` |
| `public/images/troy-working.jpg` | `troy-working.jpg` |
| `public/images/troy-portrait.png` | `profile_picture.png` (optional original headshot, retained) |
| `public/images/details/<project-id>/` | Original image arrays in `script.js` project details |
| `public/images/mesa-team.jpg` | `images/featured/shpe-mesa.jpg` |
| `public/resume.pdf` | `Troy Prado Resume 2026.pdf` |

Manrope and Barlow Condensed are downloaded from Google Fonts and self-hosted. Their OFL licenses are in `public/fonts/`. The supplied component came from the user's message; no upstream license was inferred.

## Design skills

All seven requested starting skills were already installed globally: impeccable, better-layout, better-typography, better-colors, better-ui, animate, and choreograph. No duplicate download was needed. The other design skills named in the request were also found in the global skills directory. The three engineering helpers mentioned in the pasted list were not present in this static repository; globally available vercel-react-best-practices, vercel-composition-patterns, and deslop were consulted for the new React preview.

The Impeccable engine launcher could not load its cache in the sandbox, so project context and the skill's references were read directly. No engine installation or workflow settings were added to the portfolio. The reference's readable page content was inspected, but the direct Chrome capture was blocked by its browser verification page; exact reference motion is unverified.

## Portrait and project depth

Journey is the default concept. Its opening uses the existing workshop photograph with the saw, unchanged, with a personal introduction and résumé link. On mobile the name and portrait precede the longer introduction. The three featured projects, five timeline milestones, and lower three-column project grid remain. Timeline entries now distinguish personal contributions and team results, followed by a short explanation of the working approach.

The project detail data includes 52 existing photographs, CAD views, wiring diagrams, and screenshots from the original project tabs. Assets are copied locally without edits, shown with their original captions and descriptive alt text, and open at full size in a separate tab. Galleries load lazily; the front-page portrait has explicit dimensions and high fetch priority. No new achievement, employer, date, or metric was invented.

## Current project layout

`project-previews.ts` supplies shared role and achievement copy. `ProjectLibrary` renders WindowGrid in its aligned layout with the original 9/17 expansion and stable project anchors. `gallery-options.ts` defines the three choices; `gallery-comparison.css` styles the controls and photo frames. Equal image aspect ratios keep photo edges aligned; stretched grid tracks and flex card bodies align each row and its View more links. Header photo links and captions use the shared project-jump handler.

ReadingMorphCard is the selected default. The optional alternatives are tucked behind Compare gallery styles. Its project-specific synopses, captioned/distinct images, single-image behavior, swipe support, native links, and loading/retry states are documented in MORPH-CARDS.md. The first prompt uses the supplied window animation, and the Still choice runs neither effect. Switching choices preserves expansion, updates a shareable URL, and cleans up the previous animation context. GSAP remains in use for the existing header/timeline window effect and the component demo. No dependency was removed.

React, TypeScript, Tailwind 4, GSAP, `@gsap/react`, and Lucide are already installed; no setup migration is required. See [MOTION-REDUCTION.md](MOTION-REDUCTION.md) for the motion decisions and [VALIDATION.md](VALIDATION.md) for browser evidence.

## Phones (≤639px)

All phone-only layout lives in `mobile.css`, loaded last; desktop and tablet are unchanged. The header menu is hidden and `components/mobile-dock.tsx` shows **Projects · Résumé · Let's talk** at the bottom of the screen once the opening buttons scroll away, hiding again at the contact section (on project pages: **All projects · Let's talk**). The name sits beside a smaller, uncropped workshop photo so both opening actions fit on the first screen. Featured projects become a swipe row. Repeated items are hidden on phones: timeline jump links, contribution lists, the gallery-style switcher, the second workshop photo, and duplicate card titles. The library starts with four cards. The page is about 7,200px tall on a 390px phone, down from about 14,750px.

Cover photos listed in `mobile-images.json` serve a 960px-wide `-960.jpg` through `srcset`, and NablaNotes demos serve a 720p `-720.mp4` below 768px. The 12-second matrix clip loops muted unless reduced motion is on. After adding a cover photo or video, run `npm run mobile-media` (macOS `sips` + `ffmpeg`) and commit the outputs; `npm run build` fails if a listed variant is missing or not smaller than its original.
