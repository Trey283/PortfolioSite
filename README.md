# Troy Prado Jr. — Portfolio

The portfolio application is in [`storyboard/`](storyboard/README.md): the workshop portrait, experience timeline, and aligned morph-card project gallery. Its component, image, result-source, and validation notes are included alongside the source.

## Run the approved design

Use a current Node.js release supported by Vite 7 (Node 22.12+ is suitable).

```sh
npm ci --prefix storyboard
npm run dev --prefix storyboard -- --port 4175
```

Open <http://127.0.0.1:4175/> for the complete public portfolio. The interactive review board is at `/storyboard.html`. Morph cards are the default; the optional comparison styles stay under **Compare gallery styles**.

```sh
npm run build --prefix storyboard
npm run preview --prefix storyboard -- --port 4176
```

The production output is `storyboard/dist/`. It is generated locally and excluded from Git.

## Publishing

Netlify builds the connected GitHub repository's `main` branch and publishes to <https://troypradojr.com/>. The root `netlify.toml` selects `storyboard` as the base directory, runs `npm run build` with Node 22, and publishes `dist`. Push feature branches for deploy previews; merge the reviewed changes into `main` to update the live site. Verify the production deployment after merging.

The homepage renders the complete approved portfolio without query parameters or review controls. `project.html?id=…` opens project details and returns to the homepage's project library. `/storyboard.html` keeps the design review workspace separate; its previews are excluded from indexing. Fonts, images, résumé, and videos are bundled locally. Only the built output is published.

## Repository layout

- `storyboard/`: production portfolio, reusable components, local assets, and selected final review evidence.
- `index.html`, `script.js`, and `style.css`: previous static portfolio, retained as a source/archive. Production is built from `storyboard/`.
- `portfolio-revision/`: archived earlier design study, retained for reference. The approved timeline and morph gallery are in `storyboard/`.
- `images/`: original project photography, diagrams, screenshots, and product videos.

Application sources must be served through Vite or built before hosting; opening their source HTML directly is not supported. Keep Git and hosting-tool metadata out of published directories.

## Validation and content

Both React applications support `npm run build`; the root script supports `node --check script.js`. Current browser evidence and practical limits are recorded in [`storyboard/VALIDATION.md`](storyboard/VALIDATION.md). Selected current screenshots and reports are versioned; older diagnostic captures stay local.

Competition claims use the documented sources in [`storyboard/RESULTS.md`](storyboard/RESULTS.md). The RoboBoat MIT comparison refers specifically to design documentation (4th versus 5th); the website result is a tie. Project photos and brand artwork are retained unchanged, with asset provenance in the preview documentation.
