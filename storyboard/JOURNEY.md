# Journey: timeline and project library

The experience timeline stays in place. Three rows of project cards sit further down the same page, before contact. Header and timeline links jump to the matching project card, and View more opens that project's existing details. Both `direction=timeline` and `direction=portfolio` open Journey.

An additional example alongside Fieldwork, Systems, and Studio. The current portfolio remains unchanged.

The reusable prompt addition is [public/timeline-prompt.md](public/timeline-prompt.md); it describes this direction while retaining the original component and storyboard requirements.

Open the board at `http://127.0.0.1:4176/?direction=timeline&scene=work`, or the full scrolling concept at `http://127.0.0.1:4176/preview.html?direction=timeline&flow=all`.

## Four frames

1. **The opening:** the workshop/saw portrait and RoboSub, RoboBoat, and NablaNotes featured cards, followed by an invitation to explore the timeline.
2. **Experience timeline:** alternating dated milestones around a shared line, with project links to the cards below. Each entry explains the role, contribution, and existing result.
3. **Project library:** nine cards form three aligned desktop rows. View more opens each project's details; Show more projects reveals the rest of the collection. A link to a hidden card reveals it before scrolling.
4. **The next chapter:** a direct invitation to contact Troy and view the résumé.

The reference's timeline structure informs the composition. Its own employers, logos, dates, and personal history are not reused.

## Content evidence

| Milestone | Displayed date | Existing evidence |
|---|---|---|
| NablaNotes | On the App Store | Current portfolio and NablaNotes project content; no launch date inferred. |
| RoboSub | July 2026 | `script.js`, RoboSub overview. |
| RoboBoat | 2026 | Existing project title and description. |
| Mesa Engineering Club presidency | Early 2025 | `script.js`, leadership overview; existing one-year term. |
| South Coast Accounting | 2024 – Present | Existing work-experience category in `script.js`. |

The timeline presents recent highlights before earlier experience. Concurrent roles are not presented as consecutive employment. Compact project links and linked headings/photos jump directly to matching cards in the lower grid.

Photographs and product images are local, copied unchanged from the portfolio. Milestones reuse the matching project library's image and alt text. Project content and asset provenance are documented in `PORTFOLIO.md`.

## Motion timeline

| Element | Role | Starts | Duration | Motion | Relationship |
|---|---|---|---|---|---|
| Three header photos | Support | Mount | 1.4 seconds | Existing corner reveal | Together, one composition |
| Milestone photo | Lead | Enters the scroll viewport | 1.4 seconds | Existing WindowGrid reveal | One window per milestone |
| Date, role, description | Static | Immediately | — | None | Readable throughout |
| Timeline line and markers | Static | Immediately | — | None | Stable orientation |
| Project navigation | Static | Immediately | — | None | Anchors to matching project cards |

The full concept uses the supplied scroll-triggered replay. Embedded storyboard photos use the existing entrance variant to avoid leaving off-screen frames closed when the review board changes its iframe height. Reduced motion shows complete images without transforms. No additional animation library is introduced. Featured photos retain their opening window reveal; the lower gallery uses aligned, equal-width cards with visible role/result bullets and a choice between the two supplied animations or a still reference. See GALLERY-COMPARISON.md. Competition-result sources and corrections are in RESULTS.md.

Feel check: follow an image across the lower viewport boundary and return upward. Its window should restart while the caption, date, and role remain still. Rapid frame changes must clear the old GSAP context.
