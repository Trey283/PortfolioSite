import type { WindowItem } from "@/components/ui/window-grid";

export const directions = [
  { id: "fieldwork", name: "Fieldwork", subtitle: "Human. Hands-on. Built to last.", color: "#276253", description: "Closest to the reference: generous space, confident type, and your real teams at the heart of the page." },
  { id: "systems", name: "Systems", subtitle: "Engineering, in full view.", color: "#d7ef73", description: "A deeper, more technical direction. Large robotics imagery and a strong contrast between machine and maker." },
  { id: "studio", name: "Studio", subtitle: "Hardware meets software.", color: "#304fe8", description: "A brighter, more expressive direction connecting robotics, NablaNotes, and the people behind the work." },
  { id: "portfolio", name: "Portfolio", subtitle: "The work, ready to explore.", color: "#236b63", description: "A photo-led opening, a featured project, and three rows of project cards near the bottom. Each card opens the details; Show more projects reveals the rest of your existing work." },
] as const;
export type Direction = typeof directions[number]["id"];
export const scenes = [
  { id: "intro", name: "Introduction", title: "Meet the person. See the proof.", note: "All three teams share the header. The photos open from their corners, while captions stay readable. Your identity and one clear action lead into the work.", image: "robosub-team.jpg", timing: "Window reveal · 1.4 seconds" },
  { id: "work", name: "Selected work", title: "Give the projects room to speak.", note: "A focused image-led collection replaces a wall of badges. The window reveal belongs here too: robotics and software each get a distinctive visual, with a direct route into the project.", image: "roboboat.jpg", timing: "Scroll-triggered windows · replay on return" },
  { id: "case-study", name: "Project story", title: "Show the thinking behind the build.", note: "Role, challenge, process, and outcome sit beside real engineering imagery. The reader can understand your contribution without opening a modal or deciphering a long list of tools.", image: "onyx-cad.jpg", timing: "Calm reading · no repeated text animation" },
  { id: "contact", name: "A clear close", title: "End with a person, not a form.", note: "An inviting final screen returns to the workshop and gives collaborators a direct email link, LinkedIn, and your existing résumé. No invented availability or extra steps.", image: "troy-working.jpg", timing: "Simple transition · immediate actions" },
] as const;
export type Scene = typeof scenes[number]["id"];
export const portfolioScenes = [
  { ...scenes[0], name: "The opening", title: "A person first. Three teams behind the work.", note: "The RoboSub, RoboBoat, and ZIP Launchpad group photos stay together in the opening. This is a design preview; your current portfolio has not been replaced.", timing: "Three windows open together · 1.4 seconds" },
  { ...scenes[2], name: "Featured project", title: "Give one build a closer look.", note: "A focused RoboSub story introduces your contribution and the existing competition result before visitors reach the broader project collection.", timing: "Calm reading · direct project links" },
  { ...scenes[1], name: "Project library", title: "Three rows of work. More behind each card.", note: "Nine cards form three rows on desktop, similar to the current portfolio. View more opens each project's own details. Show more projects reveals the rest of your existing collection.", timing: "Static cards · immediate actions" },
  { ...scenes[3], name: "Contact", title: "A clear close, after the work.", note: "The project library sits near the bottom, followed by a workshop photo, direct email, LinkedIn, and the existing résumé.", timing: "Immediate contact actions" },
] as const;
export const teamPhotos: WindowItem[] = [
  { src: "./images/robosub-team.jpg", alt: "Team Inspiration RoboSub group with their competition banner and awards", title: "RoboSub · Team Inspiration", href: "#case-study" },
  { src: "./images/roboboat-crew.jpg", alt: "Team Inspiration RoboBoat crew together at the competition", title: "RoboBoat · Team Inspiration", href: "#work" },
  { src: "./images/zip-launchpad.jpg", alt: "The SDSU ZIP Launchpad group posing outdoors", title: "SDSU ZIP Launchpad · NablaNotes", href: "#work" },
];
export const portfolioTeamPhotos: WindowItem[] = [
  { ...teamPhotos[0], href: "#project-robosub" },
  { ...teamPhotos[1], href: "#project-roboboat" },
  { ...teamPhotos[2], href: "#project-nablanotes" },
];
export const projects: WindowItem[] = [
  { src: "./images/onyx-cad.jpg", alt: "ONYX autonomous underwater vehicle CAD with labeled mechanical subsystems", title: "RoboSub / Mechanical design & integration", href: "#case-study" },
  { src: "./images/nablanotes.webp", alt: "NablaNotes on an iPad solving a handwritten STEM equation", title: "NablaNotes / Co-founder & full-stack", href: "https://apps.apple.com/app/nablanotes-math-stem-notes/id6804858781" },
  { src: "./images/roboboat.jpg", alt: "Team Inspiration autonomous boat during testing on the water", title: "RoboBoat / Design, assembly & field testing" },
  { src: "./images/opensim.png", alt: "OpenSim browser workspace showing an electrical circuit", title: "OpenSim / Browser circuit simulator", href: "https://github.com/Trey283/me230-bench" },
];
