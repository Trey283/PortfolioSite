import { ArrowDown, ArrowUpRight } from "lucide-react";
import { WindowGrid } from "@/components/ui/window-grid";
import projectContent from "@/project-content.json";
import { projectPreviews } from "@/project-previews";
import { AwardBadges } from "@/components/award-badges";

// Dates and contributions come from the existing portfolio. The app launch
// stays a product milestone because its calendar date is not recorded there.
const milestones = [
  {
    id: "nablanotes",
    date: "On the App Store",
    name: "NablaNotes",
    role: "Co-founder & CEO",
    context: "Product milestone",
    description:
      "Co-founded with Jhef. An iPad app that solves, graphs, and explains equations beside your handwritten notes.",
    result: "Selected for SDSU's ZIP Launchpad: 21 teams from 220 applicants.",
  },
  {
    id: "robosub",
    date: "July 2026",
    name: "RoboSub",
    role: "Mechanical co-lead & lab manager",
    context: "Team Inspiration",
    description:
      "Helped design, integrate, and field-test an autonomous underwater vehicle, while organizing the lab, parts, and vehicle subsystems.",
  },
  {
    id: "roboboat",
    date: "2026",
    name: "RoboBoat",
    role: "Mechanical design & integration",
    context: "Team Inspiration",
    description:
      "Designed, assembled, and wired an autonomous boat. Repeated tests on the water shaped the hardware and its reliability.",
  },
  {
    id: "leadership",
    date: "Early 2025",
    name: "Mesa Engineering & SHPE",
    role: "Engineering Club president",
    context: "A one-year leadership term",
    description:
      "Brought engineering students together through hands-on builds, technical workshops, competitions, and community outreach.",
    result: "A place to start building, share knowledge, and work as a team.",
  },
  {
    id: "southcoast",
    date: "2024 – Present",
    name: "South Coast Accounting",
    role: "AI Automations Engineer",
    context: "San Diego, California",
    description:
      "Turned staff procedures into guided, AI-assisted workflows that help non-technical teammates run complex accounting processes.",
    result: "Making institutional knowledge easier to share and use.",
  },
];

const contributions: Record<string, string[]> = {
  nablanotes: [
    "Note canvas, AI integrations, and the full-stack product workflow.",
    "Cloud sync, subscriptions, and native iPad deployment.",
  ],
  robosub: [
    "Parts lists, component tracking, and lab organization.",
    "Vehicle subsystem layouts and poolside integration.",
  ],
  roboboat: [
    "Hull and enclosure modeling, sensor mounts, and assembly.",
    "Electrical integration, waterproofing, and repeated field tests.",
  ],
  leadership: [
    "Python, Arduino, and hands-on engineering workshops.",
    "Student projects, competitions, and collaboration across engineering groups.",
  ],
  southcoast: [
    "Turned staff procedures into documented workflow specifications.",
    "Built guided AI tools for intake, onboarding, and document processing.",
  ],
};

// Stable image props keep project navigation from restarting window animations.
const entries = milestones.map((milestone) => {
  const project = projectContent.find((item) => item.id === milestone.id)!;
  const href = `#project-${milestone.id}`;
  return {
    ...milestone,
    href,
    // RoboSub/RoboBoat results come from project-previews.ts as badges.
    awards: projectPreviews.find((item) => item.id === milestone.id)?.preview
      .awards,
    images: [
      { src: project.image, alt: project.alt, title: project.title, href },
    ],
  };
});

export function ExperienceTimeline({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  return (
    <section
      id="case-study"
      className="journey-section"
      aria-labelledby="journey-heading"
    >
      <div className="journey-heading">
        <h2 id="journey-heading">
          Experience,
          <br />
          <span>one build at a time.</span>
        </h2>
        <p>
          A few moments that shaped the way I work.
          <br />
          Pick a project to explore it below.
        </p>
      </div>
      <nav className="journey-project-links" aria-label="Jump to a project">
        <a href="#project-robosub">
          RoboSub <ArrowDown size={14} />
        </a>
        <a href="#project-roboboat">
          RoboBoat <ArrowDown size={14} />
        </a>
        <a href="#project-nablanotes">
          NablaNotes <ArrowDown size={14} />
        </a>
        <a href="#work">
          All projects <ArrowDown size={14} />
        </a>
      </nav>
      <p className="journey-reading-note">
        Recent highlights, then earlier experience
      </p>
      <ol className="journey-milestones">
        {entries.map((milestone) => {
          const href = milestone.href;
          return (
            <li
              id={`milestone-${milestone.id}`}
              key={milestone.id}
              className="journey-milestone"
            >
              <div className="journey-date" aria-hidden="true">
                <strong>{milestone.date}</strong>
                <span>{milestone.context}</span>
              </div>
              <span className="journey-node" aria-hidden="true" />
              <article className="journey-card">
                <p className="journey-date-inline">{milestone.date}</p>
                <h3>
                  <a href={href}>
                    {milestone.name} <ArrowDown size={18} />
                  </a>
                </h3>
                <p className="journey-role">{milestone.role}</p>
                <p className="journey-description">{milestone.description}</p>
                <p className="journey-contribution-label">My contribution</p>
                <ul className="journey-contributions">
                  {contributions[milestone.id].map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <WindowGrid
                  items={milestone.images}
                  className="journey-window"
                  reveal={embedded ? "entrance" : "scroll"}
                />
                {milestone.awards ? (
                  <AwardBadges awards={milestone.awards} />
                ) : (
                  <p className="journey-result">{milestone.result}</p>
                )}
                <a href={href} className="text-link">
                  Explore {milestone.name} <ArrowUpRight size={15} />
                </a>
              </article>
            </li>
          );
        })}
      </ol>
      <div className="journey-approach">
        <h3>How I work</h3>
        <div>
          <p>
            I work from the requirements through CAD, fabrication, integration,
            and testing. The useful details are often where those disciplines
            meet.
          </p>
          <p>
            Across robotics, software, and fabrication, I document decisions,
            keep parts and systems organized, and iterate from what the tests
            show.
          </p>
        </div>
      </div>
      <a href="#work" className="primary-action">
        See all the projects <ArrowDown size={17} />
      </a>
    </section>
  );
}
