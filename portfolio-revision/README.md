# Portfolio revision — design preview

**Archived design study.** The approved Journey design, restored timeline, and finished morph-card gallery are in [`../storyboard/`](../storyboard/README.md). This earlier revision is retained for reference; the notes below describe that historical iteration.

This is a working design prototype. The live portfolio and its hosting configuration have not been changed or published.

This folder is independent of the earlier `storyboard/` directory, which was being edited simultaneously. It preserves the revised project library without allowing those edits to restore the removed timeline.

## Open the preview

- Full page: <http://127.0.0.1:4181/preview.html?direction=portfolio&flow=all>
- Project-library storyboard: <http://127.0.0.1:4181/?direction=portfolio&scene=work>

```sh
cd portfolio-revision
npm install
npm run build
npm run preview -- --port 4181
```

For development, use `npm run dev -- --port 4182`. In this workspace, an ignored `node_modules` symlink reuses the installed dependencies from the earlier preview. A fresh checkout can install from the included lockfile normally.

## Current direction

The active concept is **Portfolio**. The page runs opening → featured RoboSub story → project library → contact. There is no experience timeline or chronological chapter strip. Fieldwork, Systems, and Studio remain available as earlier design examples.

The opening retains the RoboSub, RoboBoat, and ZIP Launchpad group photos and the supplied WindowGrid reveal. The library shows nine cards in three desktop rows. Each **View more** link opens that project's own detail page. **Show more projects** expands the collection to all 17 existing projects; **Show fewer projects** returns to nine.

Header photos link to their matching cards. Keyboard navigation moves focus to the destination. Embedded detail links open separately so the storyboard remains available; standalone detail pages return to the full page's project library.

## Files

- `main.tsx`: portfolio and storyboard views.
- `data.ts`: the four concepts and story-frame descriptions.
- `components/project-library.tsx`: cards, expansion, project anchors, and detail pages.
- `project-content.json`: a content snapshot from the original site's 17 cards and 32 detail sections.
- `components/ui/window-grid.tsx`: the supplied corner-opening component.
- `styles.css` and `project-library.css`: visual system, card grid, and responsive layouts.
- `project.html`: individual project entry point.
- `components.json`, `tsconfig.json`, and `vite.config.ts`: shadcn-compatible aliases, TypeScript, Tailwind, and React/Vite setup.
- `public/portfolio-prompt.md`: the latest reusable brief.
- `review/`: screenshots and browser-check evidence.

## Assets and facts

All project descriptions, accomplishments, resource links, photographs, and the résumé come from the existing portfolio. Card descriptions are shortened for browsing. Project details were read as literal data from `script.js`, without executing the site script, and rendered as plain React text. No new claims or dates were added.

The three header photos come from `images/featured/` in the original repository. Project images in `public/images/projects/` are unchanged copies of the original card images and retain their filenames. Existing fonts are self-hosted, with their licenses in `public/fonts/`.

See `DESIGN.md` for the current visual rules and `PORTFOLIO.md` for this revision's scope.
