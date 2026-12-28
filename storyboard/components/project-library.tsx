import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUpRight, RotateCcw } from "lucide-react";
import projectContent from "@/project-content.json";
import type { Direction } from "@/data";
import { NablaNotesVideo } from "./nablanotes-video";
import { MobileDock } from "./mobile-dock";
import { AwardBadges } from "./award-badges";
import "@/nablanotes-media.css";
import { projectPreviews } from "@/project-previews";
import {
  galleryOptions,
  getGalleryMode,
  type GalleryMode,
} from "@/gallery-options";
import { WindowGrid, type WindowItem } from "@/components/ui/window-grid";
import ReadingMorphCard from "@/components/ui/reading-morph-card";

type Project = (typeof projectContent)[number];
// Phones start with four cards (one column) so the library stays a short,
// scannable list; "Show more projects" reveals the rest.
const initialCount = matchMedia("(max-width: 639px)").matches ? 4 : 9;
export type ProjectTarget = { id: string; keyboard: boolean };

export function isProjectId(id: unknown): id is string {
  return (
    typeof id === "string" &&
    projectContent.some((project) => project.id === id)
  );
}

export function ProjectLibrary({
  direction,
  embedded = false,
  targetProject = null,
}: {
  direction: Direction;
  embedded?: boolean;
  targetProject?: ProjectTarget | null;
}) {
  const [expanded, setExpanded] = useState(false);
  const [mode, setMode] = useState(() =>
    getGalleryMode(new URLSearchParams(location.search).get("gallery")),
  );
  const [replay, setReplay] = useState(0);
  const handledTarget = useRef<ProjectTarget | null>(null);
  const visible = useMemo(
    () => (expanded ? projectPreviews : projectPreviews.slice(0, initialCount)),
    [expanded],
  );

  // Stable image props keep focus jumps from resetting all the window tweens.
  const items = useMemo<WindowItem[]>(
    () =>
      visible.map((project) => ({
        id: `project-${project.id}`,
        src: project.image,
        alt: project.alt,
        title: project.title,
        href: `./project.html?direction=${direction}&gallery=${mode}&id=${project.id}`,
      })),
    [visible, direction, mode],
  );
  const choice = galleryOptions.find((option) => option.id === mode)!;
  const chooseMode = (next: GalleryMode) => {
    if (next === mode) return;
    setMode(next);
    const url = new URL(location.href);
    url.searchParams.set("gallery", next);
    history.replaceState(null, "", url);
    if (embedded)
      window.parent.postMessage(
        { type: "portfolio-gallery", gallery: next },
        location.origin,
      );
  };

  useEffect(() => {
    if (!targetProject || handledTarget.current === targetProject) return;
    const index = projectContent.findIndex(
      (project) => project.id === targetProject.id,
    );
    if (index < 0) return;
    // A deep link may target a card beyond the first three rows. Reveal it
    // before scrolling, then let this effect run again after React renders it.
    if (index >= initialCount && !expanded) {
      setExpanded(true);
      return;
    }
    const card = document.getElementById(`project-${targetProject.id}`);
    if (!card) return;
    handledTarget.current = targetProject;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({
      behavior: targetProject.keyboard || reduced ? "instant" : "smooth",
      block: "start",
    });
    // Keyboard users should continue at the destination instead of tabbing
    // through the opening links after the viewport has moved away from them.
    if (targetProject.keyboard) card.focus({ preventScroll: true });
  }, [expanded, targetProject]);

  return (
    <section id="work" className="project-library">
      <div className="library-heading">
        <h2>
          More things
          <br />
          <span>I've brought to life.</span>
        </h2>
        <p>
          Robotics, software, fabrication, and a few creative detours. Pick a
          project to see how it came together.
        </p>
      </div>
      <div className="gallery-comparison">
        <p className="gallery-description" aria-live="polite">
          {choice.description}
        </p>
        <details className="gallery-style-options">
          <summary>Compare gallery styles</summary>
          <div className="gallery-comparison-bar">
            <div
              className="gallery-choices"
              role="group"
              aria-label="Gallery style"
            >
              {galleryOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={mode === option.id}
                  aria-controls="project-library-grid"
                  onClick={() => chooseMode(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {mode === "windows" && (
              <button
                type="button"
                className="gallery-replay"
                onClick={() => setReplay((value) => value + 1)}
              >
                <RotateCcw size={15} /> Replay reveal
              </button>
            )}
          </div>
        </details>
      </div>
      {/* Each mode gets a fresh animation context. The aligned layout and the
          visible captions remain the same; effects never run together. */}
      <div id="project-library-grid" data-gallery={mode}>
        <WindowGrid
          key={`${mode}-${replay}`}
          items={items}
          layout="aligned"
          animated={mode === "windows"}
          refreshOnResize={embedded}
          className={`library-grid library-window-grid gallery-mode-${mode}`}
          itemClassName="library-card"
          linkTarget={embedded ? "_blank" : undefined}
          renderWindow={
            mode === "morph"
              ? (item, index) => {
                  const project = visible[index];
                  return (
                    <ReadingMorphCard
                      title={project.preview.title ?? project.title}
                      author={project.preview.role}
                      synopsis={project.preview.synopsis ?? project.summary}
                      stats={project.preview.stats}
                      scenes={project.scenes}
                      resumeHref={item.href}
                      resumeTarget={embedded ? "_blank" : undefined}
                      resumeLabel="View project"
                      roleDescription="project card"
                      width="100%"
                      height="100%"
                      fontHref={null}
                      className="project-morph-card"
                    />
                  );
                }
              : undefined
          }
          renderCaption={(item, index, titleId) => {
            const project = visible[index];
            const target = embedded ? "_blank" : undefined;
            const rel = embedded ? "noreferrer" : undefined;
            return (
              <div className="library-card-body">
                <h3 id={titleId}>
                  <a href={item.href} target={target} rel={rel}>
                    {project.title}
                  </a>
                </h3>
                <p className="library-category">{project.preview.role}</p>
                <AwardBadges awards={project.preview.awards} />
                <ul className="project-preview-points">
                  {project.preview.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <a
                  href={item.href}
                  target={target}
                  rel={rel}
                  className="library-more"
                  aria-label={`View more about ${project.title}`}
                >
                  View more <ArrowUpRight size={16} />
                </a>
              </div>
            );
          }}
        />
      </div>
      <div className="library-pagination">
        <p aria-live="polite">
          Showing {visible.length} of {projectContent.length} projects
        </p>
        <button
          className="primary-action"
          type="button"
          aria-expanded={expanded}
          aria-controls="project-library-grid"
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? "Show fewer projects" : "Show more projects"}
          <ArrowDown size={16} className={expanded ? "arrow-up" : ""} />
        </button>
      </div>
    </section>
  );
}

function ProjectSection({
  section,
  projectId,
}: {
  section: Project["sections"][number];
  projectId: string;
}) {
  return (
    <section id={section.id} className="project-detail-section">
      <h2>{section.name}</h2>
      <div>
        {projectId === "nablanotes" && section.id === "features" && (
          <NablaNotesVideo kind="matrix" />
        )}
        {section.body
          .split(/\n\n/)
          .filter(Boolean)
          .map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        {section.highlights.length > 0 && (
          <ul className="project-detail-highlights">
            {section.highlights.map((point, index) => (
              <li key={index}>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>
        )}
        {section.images.length > 0 && (
          <ul
            className={`project-detail-media ${section.images.length === 1 ? "media-single" : ""}`}
            aria-label={`${section.name} images`}
          >
            {section.images.map((image) => (
              <li key={image.src}>
                <figure>
                  <a
                    href={image.src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open full image: ${image.caption}`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      width="960"
                      height="660"
                    />
                  </a>
                  <figcaption>
                    {image.caption}
                    <br />
                    <a href={image.src} target="_blank" rel="noreferrer">
                      Open full image <ArrowUpRight size={12} />
                    </a>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function ProjectPage({ direction }: { direction: Direction }) {
  const id = new URLSearchParams(location.search).get("id");
  const project = projectContent.find((item) => item.id === id);
  const gallery = getGalleryMode(
    new URLSearchParams(location.search).get("gallery"),
  );
  const back = direction === "portfolio"
    ? `./?gallery=${gallery}#work`
    : `./preview.html?direction=${direction}&flow=all&gallery=${gallery}#work`;
  useEffect(() => {
    document.title = project
      ? `${project.title} — Troy Prado Jr.`
      : "Project not found — Troy Prado Jr.";
  }, [project]);
  return (
    <div className={`portfolio theme-${direction} project-page`}>
      <a href="#project-main" className="skip-link">
        Skip to project
      </a>
      <header className="portfolio-header">
        <a href={back} className="wordmark">
          Troy Prado Jr.<span>Engineer & builder</span>
        </a>
        <nav aria-label="Project navigation">
          <a href={back}>
            All projects <ArrowUpRight size={14} />
          </a>
          <a href="mailto:troy.prado.jr@gmail.com" className="contact-nav">
            Let's talk <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>
      <main id="project-main" className="project-detail">
        <a href={back} className="back-link" data-dock-start>
          <ArrowLeft size={15} /> Back to projects
        </a>
        {project ? (
          <>
            <div className="project-detail-heading">
              <div>
                <h1>{project.title}</h1>
                <p>{project.category}</p>
              </div>
              <p>{project.summary}</p>
              <AwardBadges
                awards={
                  projectPreviews.find((item) => item.id === project.id)
                    ?.preview.awards
                }
              />
            </div>
            {project.id === "nablanotes" ? (
              <NablaNotesVideo kind="full" />
            ) : (
              <figure className={`project-detail-hero photo-${project.id}`}>
                <img
                  src={project.image}
                  alt={project.alt}
                  width="1280"
                  height="800"
                />
                <figcaption>{project.fullTitle}</figcaption>
              </figure>
            )}
            {project.sections.length > 1 && (
              <nav
                aria-label="Project sections"
                className="project-section-links"
              >
                {project.sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`}>
                    {section.name}
                  </a>
                ))}
              </nav>
            )}
            <div className="project-detail-body">
              {project.sections.map((section) => (
                <ProjectSection
                  key={section.id}
                  section={section}
                  projectId={project.id}
                />
              ))}
            </div>
            {project.resources.length > 0 && (
              <section className="project-resources">
                <h2>Explore further</h2>
                <div>
                  {project.resources.map((resource) => (
                    <a
                      href={resource.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                      key={resource.href}
                    >
                      {resource.label || "Project resource"}
                      <ArrowUpRight size={15} />
                    </a>
                  ))}
                </div>
              </section>
            )}
            <div className="project-detail-close" data-dock-stop>
              <a href={back} className="primary-action">
                <ArrowLeft size={16} /> Back to all projects
              </a>
              <a href="mailto:troy.prado.jr@gmail.com" className="text-link">
                Talk about this project <ArrowUpRight size={16} />
              </a>
            </div>
          </>
        ) : (
          <div className="project-not-found">
            <h1>Project not found.</h1>
            <p>Return to the project library to explore the available work.</p>
            <a href={back} className="primary-action">
              Browse projects <ArrowUpRight size={16} />
            </a>
          </div>
        )}
        <MobileDock
          links={[
            { href: back, label: "All projects" },
            {
              href: "mailto:troy.prado.jr@gmail.com",
              label: "Let's talk",
              primary: true,
            },
          ]}
        />
      </main>
      <footer className="portfolio-footer">
        <span>Troy Prado Jr.</span>
        <span>San Diego, California</span>
        <a href="./">
          Home <ArrowUpRight size={14} />
        </a>
      </footer>
    </div>
  );
}
