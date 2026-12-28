# Competition results used in this preview

Checked against the linked public pages on December 20, 2026; RoboBoat’s detailed scoresheet rechecked on December 21, 2026. Team results describe the whole team; role descriptions describe Troy's contribution. No unsupported claims about beating named universities were added.

| Project | Displayed result | Supporting source |
|---|---|---|
| RoboSub 2026 | 9th worldwide, 3rd among U.S. teams | [Team Inspiration's 2026 account](https://www.teaminspiration.global/about-meet-the-team-2026-1) |
| RoboSub 2026 | 58 teams from nine countries; Community & Outreach Award | [RoboNation's official final standings](https://robosub.org/2026/07/17/robosub-2026-final-standings/) |
| RoboBoat 2026 | 4th in design documentation (775.70 points), ahead of MIT in 5th (773.90 points) | [Official Rankings and Master Scores](https://docs.google.com/spreadsheets/d/e/2PACX-1vQLiFbLctgG0U4ZMvnqNTb2GUzzpS4zY3eA-EO8HtmFG_Mwtzlhm8dOcira6pTObx25pDxqcpDh9A4V/pubhtml?gid=1886309266&single=true) |
| RoboBoat 2026 | 7th overall | [Team Inspiration's 2026 account](https://www.teaminspiration.global/about-meet-the-team-2026-1) |
| RoboBoat 2026 | Top Website tied with MIT; 37 teams from ten countries; Act Local & Global Award | [RoboNation's official final standings](https://roboboat.org/2026/02/25/roboboat-2026-final-standings/) |

The original portfolio snapshot said RoboSub finished seventh and listed university comparisons. The team's published account says ninth worldwide, so this preview now uses ninth and omits the unsupported comparisons. The preview also replaces RoboBoat's unverified third-place technical report and “40+ teams” claims with the results above. The original static site’s corresponding labels were also aligned with these verified results during the final commit review.

The RoboBoat Website metric is shown as `1st=` to indicate the tie. The header and project preview explicitly say Team Inspiration outperformed MIT in design documentation (4th versus 5th), as verified in the detailed scoresheet. The Rankings tab lists ASTA fourth and MITB fifth; Master Scores maps those codes to Advancing Science, Technology & Art and Massachusetts Institute of Technology. Their website scores are both 180.00, so that award remains a tie. RoboBoat's seventh place is attributed to the team's own account; it is not presented as an independently verified ranking from RoboNation's awards table.

Other project metrics, including NablaNotes' 21-of-220 selection claim and OpenSim's test count, are retained from the user's existing project content. Those claims were not independently audited in this task.

Implementation: `project-previews.ts`, `components/experience-timeline.tsx`, `project-content.json`, and the shared alternate-concept RoboSub outcome in `main.tsx`.

## Recheck, December 28, 2026

Both RoboNation pages were reread. Neither publishes an overall ranking, so 9th (RoboSub) and 7th (RoboBoat) remain attributed to Team Inspiration's own account. Confirmed and now shown as highlighted trophy badges (`awards` in `project-previews.ts`, rendered by `components/award-badges.tsx`) on the featured cards, timeline, library cards, and project pages: RoboBoat #1 Website, the Act Local & Global Award (previously only on the project page), and design documentation ahead of MIT (scoresheet above). RoboSub's award uses its full official name, Community & Outreach & City of Irvine Award.

Still omitted, because no source supports them: "Beat CMU, Cornell & Duke" and "outperformed IIT Bombay" (RoboSub): none of those schools appear in an overall RoboSub ranking, and IIT Bombay placed 5th in Autonomy and tied for 3rd in Design Documentation. "3rd Place TDR" (RoboBoat): the official design documentation 3rd place went to the University of Michigan; Team Inspiration was 4th. Stanford appears on neither results page and was never claimed in the original site.

Per Troy (December 28, 2026), RoboBoat's website award was not shared, so the site now says "#1 Website" with no tie. Note: RoboNation's public final-standings page lists the TOP Website award as a tie between Advancing Science Technology & Art and MIT, and the scoresheet shows both at 180.00 points. If anyone cites that page, it may be worth asking RoboNation to correct it.

Overall vs. MIT (rechecked December 28, 2026 in the scoresheet's Rankings tab): ASTA is listed in "Rankings after both Semi-Finals" (10th of 13, 245 points) and 2nd in "Rankings after Third-Chance" (452 points); MITB appears in neither, so the site says Team Inspiration outperformed MIT overall. Duke: none of the 37 RoboBoat 2026 team codes is Duke University, so no Duke comparison is shown for RoboBoat.
