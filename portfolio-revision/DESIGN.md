# Design notes for the portfolio revision

These are exploratory previews. They do not replace the live portfolio's design system.

## Active direction: Portfolio

The current composition is opening → featured project → three-row project library → contact. The timeline was removed. The library is the main route to the breadth of Troy's work; every View more link opens the matching project's details.

| Role | Value |
|---|---|
| Page | `#f2f6f3` |
| Primary text | `#183c35` |
| Secondary text | `#516b62` |
| Accent and primary actions | `#236b63` |
| Primary-action text | `#ffffff` |
| Structural border | `#d0ded6` |
| Photo surface | `#e8eeea` |
| Card surface | `#ffffff` |

Typography uses the existing local Manrope faces. Large headings are tightly tracked, body copy uses comfortable line spacing, and project descriptions have an explicit route to their complete text. Cards use 13px corners, a single structural border, and 24px desktop grid gaps.

Desktop shows three columns and nine initial cards: three rows. At 640–1000px the grid uses two columns; below 640px it uses one column. Show more expands to all 17 projects. The contact section follows the library. On mobile, detail-page closing actions form a vertical column with a measured 20px gap.

## Photography and motion

RoboSub, RoboBoat, and ZIP Launchpad group photos remain together in the opening, using contain sizing so people remain visible. The existing supplied WindowGrid opens them together over 1.4 seconds. Reduced motion leaves all photos visible without transforms.

The project library stays static during browsing. Headings, metadata, summaries, and actions do not stagger or move. Header photo links navigate to the matching project card; keyboard activation focuses that card. Dedicated project pages use the real project image and original detailed content.

The review board can play four opt-in frames: The opening, Featured project, Project library, Contact. Playback is pausable and stops on interaction. Narrow screens let the embedded preview grow with its content; fixed-size desktop previews provide a scroll hint.

## Earlier options

- Fieldwork: pale green-white, deep green, Manrope, and a photo-led composition.
- Systems: deep petrol, acid yellow, Barlow Condensed plus Manrope.
- Studio: white, cobalt, and heavier Manrope display type.

Those options remain available. Journey's dated timeline is not a current option in this independent revision.

## Proof and limits

All facts and images derive from the original portfolio. New card copy shortens existing descriptions. Preview status is explicit, and the real site's deployment remains unchanged. Physical-phone touch and a complete screen-reader/RTL audit remain outside the checks performed here.
