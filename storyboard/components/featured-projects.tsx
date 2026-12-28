import { ArrowDown, ArrowUpRight } from "lucide-react";
import { WindowGrid, type WindowItem } from "@/components/ui/window-grid";
import { featuredProjects } from "@/project-previews";
import { AwardBadges } from "@/components/award-badges";

const items: WindowItem[] = featuredProjects.map((project) => ({
  src: project.scenes[0].src,
  alt: project.scenes[0].alt,
  title: project.title,
  href: `#project-${project.id}`,
}));

/** Featured photos keep one opening reveal; captions and links remain still. */
export function FeaturedProjects() {
  return (
    <WindowGrid
      items={items}
      className="header-windows featured-projects"
      reveal="entrance"
      renderCaption={(item, index) => {
        const project = featuredProjects[index];
        return (
          <div className="featured-project-caption">
            <h3>
              <a href={item.href}>
                {project.title} <ArrowDown size={15} />
              </a>
            </h3>
            <p>{project.preview.role}</p>
            <AwardBadges awards={project.preview.awards} />
            <ul className="project-preview-points">
              {project.preview.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {project.preview.source && (
              <a
                href={project.preview.source}
                target="_blank"
                rel="noreferrer"
                className="results-source"
              >
                Results <ArrowUpRight size={12} />
              </a>
            )}
          </div>
        );
      }}
    />
  );
}
