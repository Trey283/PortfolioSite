import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import projectContent from "@/project-content.json";
import type { Direction } from "@/data";
import { NablaNotesVideo } from "./nablanotes-video";
import "@/nablanotes-media.css";

type Project = typeof projectContent[number];
const initialCount = 9;
export type ProjectTarget = { id: string; keyboard: boolean };

export function isProjectId(id: unknown): id is string {
  return typeof id === "string" && projectContent.some(project => project.id === id);
}

export function ProjectLibrary({ direction, embedded = false, targetProject = null }: { direction: Direction; embedded?: boolean; targetProject?: ProjectTarget | null }) {
  const [expanded, setExpanded] = useState(false);
  const handledTarget = useRef<ProjectTarget | null>(null);
  const visible = expanded ? projectContent : projectContent.slice(0, initialCount);

  useEffect(() => {
    if (!targetProject || handledTarget.current === targetProject) return;
    const index = projectContent.findIndex(project => project.id === targetProject.id);
    if (index < 0) return;
    // A deep link may target a card beyond the first three rows. Reveal it
    // before scrolling, then let this effect run again after React renders it.
    if (index >= initialCount && !expanded) { setExpanded(true); return; }
    const card = document.getElementById(`project-${targetProject.id}`);
    if (!card) return;
    handledTarget.current = targetProject;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ behavior: targetProject.keyboard || reduced ? "instant" : "smooth", block: "start" });
    // Keyboard users should continue at the destination instead of tabbing
    // through the opening links after the viewport has moved away from them.
    if (targetProject.keyboard) card.focus({ preventScroll: true });
  }, [expanded, targetProject]);

  return <section id="work" className="project-library">
    <div className="library-heading"><h2>More things<br/><span>I've brought to life.</span></h2><p>Robotics, software, fabrication, and a few creative detours. Pick a project to see how it came together.</p></div>
    <div id="project-library-grid" className="library-grid">
      {visible.map((project, index) => {
        const href = `./project.html?direction=${direction}&id=${project.id}`;
        const target = embedded ? "_blank" : undefined;
        return <article className="library-card" key={project.id} id={`project-${project.id}`} tabIndex={-1} aria-labelledby={`project-title-${project.id}`}>
          <a className={`library-card-photo photo-${project.id}`} href={href} target={target} rel={embedded ? "noreferrer" : undefined} aria-label={`Explore ${project.title}`}><img src={project.image} alt={project.alt} loading={index < 3 ? "eager" : "lazy"} decoding="async" width="640" height="400"/></a>
          <div className="library-card-body"><h3 id={`project-title-${project.id}`}>{project.title}</h3><p className="library-category">{project.category}</p><p className="library-description">{project.summary}</p><a href={href} target={target} rel={embedded ? "noreferrer" : undefined} className="library-more" aria-label={`View more about ${project.title}`}>View more <ArrowUpRight size={16}/></a></div>
        </article>;
      })}
    </div>
    <div className="library-pagination"><p aria-live="polite">Showing {visible.length} of {projectContent.length} projects</p><button className="primary-action" type="button" aria-expanded={expanded} aria-controls="project-library-grid" onClick={() => setExpanded(value => !value)}>{expanded ? "Show fewer projects" : "Show more projects"}<ArrowDown size={16} className={expanded ? "arrow-up" : ""}/></button></div>
  </section>;
}

function ProjectSection({ section, projectId }: { section: Project["sections"][number]; projectId: string }) {
  return <section id={section.id} className="project-detail-section"><h2>{section.name}</h2><div>{projectId === "nablanotes" && section.id === "features" && <NablaNotesVideo kind="matrix"/>}{section.body.split(/\n\n/).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}{section.highlights.length > 0 && <ul className="project-detail-highlights">{section.highlights.map((point, index) => <li key={index}><h3>{point.title}</h3><p>{point.text}</p></li>)}</ul>}</div></section>;
}

export function ProjectPage({ direction }: { direction: Direction }) {
  const id = new URLSearchParams(location.search).get("id");
  const project = projectContent.find(item => item.id === id);
  const back = `./preview.html?direction=${direction}&flow=all#work`;
  useEffect(() => { document.title = project ? `${project.title} — Troy Prado Jr.` : "Project preview — Troy Prado Jr."; }, [project]);
  return <div className={`portfolio theme-${direction} project-page`}>
    <a href="#project-main" className="skip-link">Skip to project</a>
    <header className="portfolio-header"><a href={back} className="wordmark">Troy Prado Jr.<span>Engineer & builder</span></a><nav aria-label="Project navigation"><a href={back}>All projects <ArrowUpRight size={14}/></a><a href="mailto:troy.prado.jr@gmail.com" className="contact-nav">Let's talk <ArrowUpRight size={14}/></a></nav></header>
    <main id="project-main" className="project-detail">
      <a href={back} className="back-link"><ArrowLeft size={15}/> Back to projects</a>
      {project ? <>
        <div className="project-detail-heading"><div><h1>{project.title}</h1><p>{project.category}</p></div><p>{project.summary}</p></div>
        {project.id === "nablanotes" ? <NablaNotesVideo kind="full"/> : <figure className={`project-detail-hero photo-${project.id}`}><img src={project.image} alt={project.alt} width="1280" height="800"/><figcaption>{project.fullTitle}</figcaption></figure>}
        {project.sections.length > 1 && <nav aria-label="Project sections" className="project-section-links">{project.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.name}</a>)}</nav>}
        <div className="project-detail-body">{project.sections.map(section => <ProjectSection key={section.id} section={section} projectId={project.id}/>)}</div>
        {project.resources.length > 0 && <section className="project-resources"><h2>Explore further</h2><div>{project.resources.map(resource => <a href={resource.href} target="_blank" rel="noreferrer" className="text-link" key={resource.href}>{resource.label || "Project resource"}<ArrowUpRight size={15}/></a>)}</div></section>}
        <div className="project-detail-close"><a href={back} className="primary-action"><ArrowLeft size={16}/> Back to all projects</a><a href="mailto:troy.prado.jr@gmail.com" className="text-link">Talk about this project <ArrowUpRight size={16}/></a></div>
      </> : <div className="project-not-found"><h1>This project isn't in the preview.</h1><p>Return to the project library to explore the available work.</p><a href={back} className="primary-action">Browse projects <ArrowUpRight size={16}/></a></div>}
    </main>
    <footer className="portfolio-footer"><span>Troy Prado Jr.</span><span>San Diego, California</span><a href="./index.html?direction=portfolio">Design preview <ArrowUpRight size={14}/></a></footer>
  </div>;
}
