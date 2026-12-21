# Standalone component demos

Open `http://127.0.0.1:4176/demo.html` for nine WindowGrid images or `http://127.0.0.1:4176/morph-demo.html` for an isolated ReadingMorphCard. The development server uses the same routes at port 4175. The portfolio itself uses original project images; these stock photographs are only demonstration material.

The demo implementations are `components/demo.tsx`, `components/reading-morph-demo.tsx`, and their shared `components/demo-images.ts` data. They use the existing local font and do not inject Google Fonts. The original morph component still accepts `fontHref` for use elsewhere; pass `null` to use the app's font.

The nine images below were downloaded successfully, checked visually, and cached unchanged under `public/images/window-grid-demo/`. Each URL used the parameters `auto=format&fit=crop&w=900&q=80`.

| Local image | Unsplash source |
|---|---|
| circuits.jpg | [Circuit board](https://images.unsplash.com/photo-1518770660439-4636190af475) |
| robot.jpg | [Humanoid robot](https://images.unsplash.com/photo-1485827404703-89b55fcc595e) |
| laptop.jpg | [Laptop with code](https://images.unsplash.com/photo-1517694712202-14dd9538aa97) |
| workshop.jpg | [Engineering workshop](https://images.unsplash.com/photo-1581091226825-a6a2a5aee158) |
| collaboration.jpg | [Laptop discussion](https://images.unsplash.com/photo-1516321318423-f06f85e504b3) |
| workspace.jpg | [Office corridor](https://images.unsplash.com/photo-1497366754035-f200968a6e72) |
| studio.jpg | [Office table](https://images.unsplash.com/photo-1497366811353-6870744d04b2) |
| fabrication.jpg | [Steel grinding](https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122) |
| engineering.jpg | [Video production control room](https://images.unsplash.com/photo-1581092795360-fd1ca04f0952) |

These files are not representations of Troy's work. Preserve that distinction when reusing the demos.
