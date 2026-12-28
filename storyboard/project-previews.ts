import projects from "@/project-content.json";
import imageAliases from "@/project-image-aliases.json";
import type {
  ReadingScene,
  ReadingStat,
} from "@/components/ui/reading-morph-card";

type Preview = {
  title?: string;
  role: string;
  synopsis?: string;
  gallery?: string[];
  stats: ReadingStat[];
  highlights: string[];
  /** Competition results, shown as highlighted trophy badges (AwardBadges). */
  awards?: string[];
  source?: string;
};
const stat = (value: string, label: string): ReadingStat => ({ value, label });

/** Competition results are team outcomes, separate from Troy's personal role.
 * Sources for the corrected 2026 standings are documented in RESULTS.md. */
const details: Record<string, Preview> = {
  nablanotes: {
    synopsis:
      "An iPad app that solves, graphs, and explains equations beside a student's handwritten STEM notes.",
    role: "Co-founder & full-stack builder",
    stats: [
      stat("iPad", "Platform"),
      stat("21/220", "Selected"),
      stat("Live", "App Store"),
    ],
    highlights: [
      "Selected for SDSU ZIP Launchpad: 21 of 220 teams",
      "Launched on the App Store for iPad",
    ],
  },
  robosub: {
    synopsis:
      "Co-led mechanical design, organized the lab, and integrated vehicle subsystems for poolside AUV testing.",
    role: "Mechanical co-lead & lab manager",
    gallery: [
      "./images/projects/header.jpg",
      "./images/details/robosub/main.jpg",
      "./images/details/robosub/main-2.jpg",
      "./images/details/robosub/elec-2.png",
    ],
    stats: [stat("9th", "Worldwide"), stat("3rd", "U.S."), stat("58", "Teams")],
    awards: [
      "9th worldwide",
      "3rd among U.S. teams",
      "Community & Outreach + City of Irvine Award",
    ],
    highlights: ["58 teams from nine countries"],
    source: "https://www.teaminspiration.global/about-meet-the-team-2026-1",
  },
  roboboat: {
    synopsis:
      "Designed, assembled, wired, and field-tested an autonomous boat, from its CAD model to the water.",
    role: "Mechanical design & integration",
    stats: [
      stat("7th", "Worldwide"),
      stat("#1", "Website"),
      stat("37", "Teams"),
    ],
    awards: [
      "#1 Website",
      "Outperformed MIT overall & in design documentation",
      "Act Local & Global Award",
      "7th overall",
    ],
    highlights: ["37 teams from ten countries"],
    source:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vQLiFbLctgG0U4ZMvnqNTb2GUzzpS4zY3eA-EO8HtmFG_Mwtzlhm8dOcira6pTObx25pDxqcpDh9A4V/pubhtml?gid=1886309266&single=true",
  },
  me230bench: {
    synopsis:
      "Built a browser circuit simulator that opens original Multisim files and runs SPICE in WebAssembly.",
    title: "OpenSim",
    role: "Main contributor · browser circuit simulation",
    stats: [
      stat("390", "Tests"),
      stat("3.3 MB", "Bundle"),
      stat("Offline", "Mode"),
    ],
    highlights: ["390 automated tests", "Real SPICE simulation in the browser"],
  },
  monkeybot: {
    synopsis:
      "Built a custom chassis, wired the electronics, and developed obstacle-course navigation in a three-person team.",
    role: "Chassis, wiring & navigation software",
    stats: [
      stat("3", "Team"),
      stat("Pi 4", "Compute"),
      stat("OpenCV", "Vision"),
    ],
    highlights: [
      "Custom chassis and sensor integration",
      "Autonomous obstacle-course navigation",
    ],
  },
  battlebot: {
    synopsis:
      "Captained a three-pound combat robot build, combining CAD, wiring, parts planning, and competition strategy.",
    title: "BattleBot",
    role: "Team captain · mechanical & electrical",
    stats: [
      stat("3 lb", "Class"),
      stat("CAD", "Design"),
      stat("Wiring", "Build"),
    ],
    highlights: [
      "Led a three-pound combat robot build",
      "CAD, electronics, and competition preparation",
    ],
  },
  trapbar: {
    synopsis:
      "A custom steel trap bar with dual-height handles and a reinforced welded frame.",
    role: "Mechanical design & metal fabrication",
    stats: [
      stat("Steel", "Material"),
      stat("Welded", "Build"),
      stat("2", "Grips"),
    ],
    highlights: ["Dual-handle design and welded structure"],
  },
  tensile: {
    synopsis:
      "MATLAB software for stress–strain analysis, specimen elongation, and fracture detection.",
    title: "Tensile Tester",
    role: "MATLAB analysis & testing software",
    stats: [
      stat("MATLAB", "Analysis"),
      stat("Stress", "Measure"),
      stat("Strain", "Measure"),
    ],
    highlights: ["Stress–strain analysis and fracture detection"],
  },
  leadership: {
    synopsis:
      "Led hands-on workshops, engineering projects, student panels, and outreach at San Diego Mesa College.",
    title: "Mesa & SHPE",
    role: "Engineering Club & SHPE leadership",
    stats: [
      stat("1 yr", "Term"),
      stat("Mesa", "Campus"),
      stat("SHPE", "Chapter"),
    ],
    highlights: ["Hands-on workshops, competitions, and outreach"],
  },
  southcoast: {
    title: "AI Automation",
    role: "AI Automations Engineer",
    synopsis:
      "Turned documented staff procedures into guided AI workflows for accounting intake, onboarding, and document processing.",
    stats: [
      stat("AI", "Tools"),
      stat("Intake", "Workflow"),
      stat("Docs", "Systems"),
    ],
    highlights: ["Guided tools built around staff expertise"],
  },
  dumbrack: {
    synopsis:
      "Designed and welded a compact dumbbell rack from recycled steel for a home gym.",
    title: "Dumbbell Rack",
    role: "Design, upcycling & fabrication",
    stats: [
      stat("Steel", "Material"),
      stat("Welded", "Build"),
      stat("Custom", "Design"),
    ],
    highlights: ["Space-saving storage using recycled steel"],
  },
  sled: {
    synopsis:
      "Built a steel training sled with a weight-loading pin for outdoor conditioning.",
    title: "Training Sled",
    role: "Custom fitness equipment fabrication",
    stats: [
      stat("Steel", "Frame"),
      stat("Custom", "Build"),
      stat("Push", "Training"),
    ],
    highlights: ["Designed and fabricated for repeated training"],
  },
  rowmachine: {
    synopsis:
      "Designed and fabricated a chest-supported row machine for back training.",
    title: "Row Machine",
    role: "Mechanical design & fabrication",
    stats: [
      stat("Steel", "Frame"),
      stat("Custom", "Build"),
      stat("Row", "Training"),
    ],
    highlights: ["A custom chest-supported training machine"],
  },
  bench: {
    synopsis:
      "Designed an adjustable weight-bench support with multiple angles and locking pins.",
    title: "Weight Bench",
    role: "Adjustable equipment design",
    stats: [
      stat("Steel", "Frame"),
      stat("Adjust", "Design"),
      stat("Welded", "Build"),
    ],
    highlights: ["Custom supports and adjustable geometry"],
  },
  vintage: {
    synopsis:
      "Co-founded a three-person shop that turns reclaimed textiles into curated streetwear.",
    title: "Vintage Store",
    role: "Co-founder · sustainable fashion",
    stats: [stat("3", "Team"), stat("5.0", "Rating"), stat("Reuse", "Focus")],
    highlights: ["A collaborative upcycling venture"],
  },
  shirt: {
    synopsis:
      "Reworked reclaimed textiles into a custom dress shirt, from pattern to stitching.",
    title: "Dress Shirt",
    role: "Upcycling & garment construction",
    stats: [
      stat("Reuse", "Textiles"),
      stat("Sewn", "Build"),
      stat("Custom", "Design"),
    ],
    highlights: ["Reworked textiles into a finished garment"],
  },
  hoodie: {
    synopsis: "Designed and sewed an upcycled hoodie using reclaimed textiles.",
    title: "Upcycled Hoodie",
    role: "Sustainable fashion design",
    stats: [
      stat("Reuse", "Textiles"),
      stat("Sewn", "Build"),
      stat("Custom", "Design"),
    ],
    highlights: ["A wearable design made from reclaimed textiles"],
  },
};

// Stable props prevent parent navigation from restarting a card's spring.
export const projectPreviews = projects.map((project) => {
  const scenes: ReadingScene[] = [
    { src: project.image, alt: project.alt, caption: project.title },
    ...project.sections.flatMap((section) =>
      section.images.map((image) => ({
        src: image.src,
        alt: image.alt,
        caption: image.caption,
      })),
    ),
  ];
  // The source site copies some photos under several filenames. Aliases were
  // verified by file contents, so these carousels never repeat the same image.
  const aliases: Record<string, string> = imageAliases;
  const seen = new Set<string>();
  const unique = scenes.filter((scene) => {
    const identity = aliases[scene.src] ?? scene.src;
    if (seen.has(identity)) return false;
    seen.add(identity);
    return true;
  });
  const preview = details[project.id];
  const selected = preview.gallery
    ? preview.gallery
        .map((src) => unique.find((scene) => scene.src === src))
        .filter((scene): scene is ReadingScene => Boolean(scene))
    : unique.slice(0, 4);
  return { ...project, preview, scenes: selected };
});

export const featuredProjects = ["robosub", "roboboat", "nablanotes"].map(
  (id) => {
    const project = projectPreviews.find((item) => item.id === id)!;
    const cover =
      id === "robosub"
        ? {
            src: "./images/robosub-team.jpg",
            alt: "Team Inspiration at RoboSub with their competition banner and awards",
          }
        : id === "roboboat"
          ? {
              src: "./images/roboboat-crew.jpg",
              alt: "Team Inspiration's RoboBoat crew at the competition",
            }
          : {
              src: "./images/nablanotes-brand.jpg",
              alt: "NablaNotes blue app icon and wordmark on a cream notebook grid, with the tagline An iPad notebook that solves what you write",
            };
    return {
      ...project,
      scenes: [
        cover,
        ...project.scenes.filter((scene) => scene.src !== cover.src),
      ].slice(0, 4),
    };
  },
);
