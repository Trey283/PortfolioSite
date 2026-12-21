import type { WindowItem } from "@/components/ui/window-grid";

export const directions = [
  { id: "fieldwork", name: "Fieldwork", subtitle: "Human. Hands-on. Built to last.", color: "#276253", description: "Closest to the reference: generous space, confident type, and your real teams at the heart of the page." },
  { id: "systems", name: "Systems", subtitle: "Engineering, in full view.", color: "#d7ef73", description: "A deeper, more technical direction. Large robotics imagery and a strong contrast between machine and maker." },
  { id: "studio", name: "Studio", subtitle: "Hardware meets software.", color: "#304fe8", description: "A brighter, more expressive direction connecting robotics, NablaNotes, and the people behind the work." },
  { id: "portfolio", name: "Journey", subtitle: "The timeline, and all the work.", color: "#236b63", description: "Your experience timeline stays in place, followed by three rows of project cards further down. Project links jump to the matching cards, with full details one click away." },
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
  { ...scenes[0], image: "troy-working.jpg", name: "The opening", title: "Meet Troy. Explore the work.", note: "Your workshop photo with the saw and your name lead the page, followed by a personal introduction and the RoboSub, RoboBoat, and NablaNotes photos with roles, results, and direct project links.", timing: "Workshop photo visible immediately · featured windows open together" },
  { ...scenes[2], name: "Experience timeline", title: "Follow the journey. Jump into the work.", note: "The dated timeline stays above the project library. Click RoboSub, RoboBoat, or another milestone to jump to its matching project card further down the page.", timing: "Window reveals · direct project anchors" },
  { ...scenes[1], name: "Project library", title: "Three rows of work. More behind each card.", note: "Nine projects form three aligned rows on desktop. The selected morph cards open into concise project stories and captioned image galleries, while roles, results, and project links stay visible. Additional projects are one click away.", timing: "Morph cards · manual image galleries · direct project links" },
  { ...scenes[3], name: "Contact", title: "A clear close, after the work.", note: "The project library sits near the bottom, followed by a workshop photo, direct email, LinkedIn, and the existing résumé.", timing: "Immediate contact actions" },
] as const;
export const teamPhotos: WindowItem[] = [
  { src: "./images/robosub-team.jpg", alt: "Team Inspiration RoboSub group with their competition banner and awards", title: "RoboSub · Team Inspiration", href: "#case-study" },
  { src: "./images/roboboat-crew.jpg", alt: "Team Inspiration RoboBoat crew together at the competition", title: "RoboBoat · Team Inspiration", href: "#work" },
  { src: "./images/zip-launchpad.jpg", alt: "The SDSU ZIP Launchpad group posing outdoors", title: "SDSU ZIP Launchpad · NablaNotes", href: "#work" },
];
export const projects: WindowItem[] = [
  { src: "./images/onyx-cad.jpg", alt: "ONYX autonomous underwater vehicle CAD with labeled mechanical subsystems", title: "RoboSub / Mechanical design & integration", href: "#case-study" },
  { src: "./images/nablanotes.webp", alt: "NablaNotes on an iPad solving a handwritten STEM equation", title: "NablaNotes / Co-founder & full-stack", href: "https://apps.apple.com/app/nablanotes-math-stem-notes/id6804858781" },
  { src: "./images/roboboat.jpg", alt: "Team Inspiration autonomous boat during testing on the water", title: "RoboBoat / Design, assembly & field testing" },
  { src: "./images/opensim.png", alt: "OpenSim browser workspace showing an electrical circuit", title: "OpenSim / Browser circuit simulator", href: "https://github.com/Trey283/me230-bench" },
];
