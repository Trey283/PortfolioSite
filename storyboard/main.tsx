import { createRoot } from "react-dom/client";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Monitor,
  Pause,
  Play,
  RotateCcw,
  Smartphone,
} from "lucide-react";
import { WindowGrid } from "@/components/ui/window-grid";
import {
  ProjectLibrary,
  ProjectPage,
  isProjectId,
  type ProjectTarget,
} from "@/components/project-library";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { ProfileIntro } from "@/components/profile-intro";
import { FeaturedProjects } from "@/components/featured-projects";
import { MobileDock } from "@/components/mobile-dock";
import { mobileSrcSet } from "@/lib/utils";
import WindowGridDemo from "@/components/demo";
import ReadingMorphDemo from "@/components/reading-morph-demo";
import { getGalleryMode, isGalleryMode } from "@/gallery-options";
import {
  directions,
  scenes,
  portfolioScenes,
  teamPhotos,
  projects,
  type Direction,
  type Scene,
} from "@/data";
import "./styles.css";
import "./project-library.css";
import "./journey.css";
import "./profile.css";
import "./morph-projects.css";
import "./gallery-comparison.css";
import "./mobile.css";

const params = new URLSearchParams(location.search);
// The public entry always shows the complete approved portfolio. The review
// board and its single-scene previews keep their own explicit HTML entries.
const isPortfolioHome =
  location.pathname.endsWith("/") || location.pathname.endsWith("/index.html");
const requestedDirection =
  params.get("direction") === "timeline"
    ? "portfolio"
    : params.get("direction");
const initialDirection: Direction =
  isPortfolioHome
    ? "portfolio"
    : directions.find((d) => d.id === requestedDirection)?.id ?? "portfolio";
const initialScene: Scene =
  scenes.find((s) => s.id === params.get("scene"))?.id ?? "intro";
const embedded = params.get("embedded") === "1";
const initialGallery = getGalleryMode(params.get("gallery"));

function Portfolio() {
  const [scene, setScene] = useState<Scene>(initialScene);
  const [projectTarget, setProjectTarget] = useState<ProjectTarget | null>(
    null,
  );
  const direction = initialDirection;
  const all = isPortfolioHome || params.get("flow") === "all";
  const go = (next: Scene, keyboard = false) => {
    setProjectTarget(null);
    if (all) {
      document.getElementById(next)?.scrollIntoView({
        behavior:
          keyboard || matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
      });
      return;
    }
    setScene(next);
    window.scrollTo(0, 0);
    if (embedded)
      window.parent.postMessage(
        { type: "portfolio-scene", scene: next },
        location.origin,
      );
  };
  useEffect(() => {
    if (all && location.hash && !location.hash.startsWith("#project-")) {
      const target = location.hash.slice(1);
      document.fonts.ready.then(() =>
        document
          .getElementById(target)
          ?.scrollIntoView({ behavior: "instant" }),
      );
    }
  }, [all]);
  useEffect(() => {
    // Also handle a pasted project URL and browser Back/Forward navigation.
    const syncProjectHash = () => {
      if (direction !== "portfolio" || !location.hash.startsWith("#project-"))
        return;
      const id = location.hash.slice("#project-".length);
      if (!isProjectId(id)) return;
      setProjectTarget({ id, keyboard: params.get("focus") === "project" });
      if (!all) {
        setScene("work");
        if (embedded)
          window.parent.postMessage(
            { type: "portfolio-scene", scene: "work" },
            location.origin,
          );
      }
    };
    syncProjectHash();
    window.addEventListener("hashchange", syncProjectHash);
    return () => window.removeEventListener("hashchange", syncProjectHash);
  }, [all, direction]);
  useEffect(() => {
    document.title = isPortfolioHome
      ? "Troy Prado Jr. — Engineer & Builder"
      : `Troy Prado Jr. — ${directions.find((d) => d.id === direction)?.name} concept`;
    const pause = () => {
      if (embedded)
        window.parent.postMessage(
          { type: "portfolio-interaction" },
          location.origin,
        );
    };
    document.addEventListener("pointerdown", pause);
    document.addEventListener("focusin", pause);
    return () => {
      document.removeEventListener("pointerdown", pause);
      document.removeEventListener("focusin", pause);
    };
  }, [direction]);
  useEffect(() => {
    if (!embedded) return;
    const measure = () => {
      const last =
        document.querySelector(".portfolio-footer") ??
        document.querySelector("#portfolio-main");
      if (last)
        window.parent.postMessage(
          {
            type: "portfolio-height",
            height: Math.ceil(last.getBoundingClientRect().bottom + scrollY),
          },
          location.origin,
        );
    };
    const observer = new ResizeObserver(measure);
    document
      .querySelectorAll(".portfolio-header, #portfolio-main, .portfolio-footer")
      .forEach((el) => observer.observe(el));
    measure();
    return () => observer.disconnect();
  }, [scene]);
  // Both photo-card buttons and text links share the same destination handling.
  // The board reloads its iframe between scenes, so carry the project through it.
  const selectProject = (id: string, keyboard = false) => {
    if (!isProjectId(id)) return;
    history.pushState(null, "", `#project-${id}`);
    setProjectTarget({ id, keyboard });
    if (!all) {
      setScene("work");
      window.scrollTo(0, 0);
      if (embedded)
        window.parent.postMessage(
          { type: "portfolio-project", project: { id, keyboard } },
          location.origin,
        );
    }
  };
  const followAnchor = (event: MouseEvent<HTMLElement>) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>(
      "a[href^='#']",
    );
    const hash = link?.getAttribute("href");
    if (direction === "portfolio" && hash?.startsWith("#project-")) {
      const id = hash.slice("#project-".length);
      if (!isProjectId(id)) return;
      event.preventDefault();
      selectProject(id, event.detail === 0);
      return;
    }
    const target = scenes.find(
      (s) => `#${s.id}` === link?.getAttribute("href"),
    );
    if (target) {
      event.preventDefault();
      go(target.id, event.detail === 0);
    }
  };
  const intro = (
    <section id="intro" className="intro-section">
      {direction === "portfolio" ? (
        <ProfileIntro />
      ) : (
        <div className="intro-copy">
          <h1 className="hero-title">
            {direction === "systems" ? (
              <>
                Built.
                <br />
                <span>Tested.</span>
                <br />
                In the field.
              </>
            ) : direction === "studio" ? (
              <>
                Good ideas.
                <br />
                <span>Real things.</span>
              </>
            ) : (
              <>
                Ideas are a start.
                <br />
                <span>I make them real.</span>
              </>
            )}
          </h1>
          <div className="hero-summary">
            <p>
              I'm Troy Prado Jr., a mechanical engineer and builder based in San
              Diego. From autonomous robots to STEM software, I turn complex
              problems into things people can use.
            </p>
            <a href="#work" className="primary-action">
              Explore my work <ArrowDown size={17} />
            </a>
          </div>
        </div>
      )}
      {direction === "portfolio" && (
        <div className="profile-team-heading">
          <h2>Good work starts with good people.</h2>
          <p>
            A few projects, and the people behind them. Select one to explore.
          </p>
        </div>
      )}
      <div className="team-composition">
        {direction === "portfolio" ? (
          <FeaturedProjects />
        ) : (
          <WindowGrid
            items={teamPhotos}
            className="header-windows"
            reveal="entrance"
          />
        )}
      </div>
      <div className="intro-foot">
        <span>Mechanical design. Robotics. Product building.</span>
        <a href="#work">
          A few things I've helped bring to life <ArrowDown size={14} />
        </a>
      </div>
    </section>
  );
  const work =
    direction === "portfolio" ? (
      <ProjectLibrary
        direction={direction}
        embedded={embedded}
        targetProject={projectTarget}
      />
    ) : (
      <section id="work" className="work-section">
        <div className="section-heading">
          <h2>
            Made to work.
            <br />
            <span>Built with purpose.</span>
          </h2>
          <p>
            From a sketch to the field.
            <br />A selection of engineering and product work.
          </p>
        </div>
        <WindowGrid
          items={projects}
          className="project-windows"
          duration={1.15}
        />
        <a href="#case-study" className="text-link">
          Inside the RoboSub project <ArrowUpRight size={18} />
        </a>
      </section>
    );
  const caseStudy =
    direction === "portfolio" ? (
      <ExperienceTimeline embedded={embedded} />
    ) : (
      <section id="case-study" className="case-section">
        <a href="#work" className="back-link">
          <ArrowLeft size={15} /> Selected work
        </a>
        <div className="case-heading">
          <h2>
            Engineering
            <br />
            <span>below the surface.</span>
          </h2>
          <p>
            RoboSub · Team Inspiration
            <br />
            Mechanical co-lead & lab manager
          </p>
        </div>
        <div className="case-layout">
          <div className="case-visual">
            <img
              src="./images/onyx-cad.jpg"
              alt="ONYX vehicle configuration showing gripper, hydrophones, DVL, and holonomic thrusters"
              width="1014"
              height="571"
            />
            <p>ONYX · An integrated autonomous underwater vehicle</p>
          </div>
          <div className="case-text">
            <div>
              <h3>The challenge</h3>
              <p>
                Bring mechanical, electrical, and software systems together in
                an autonomous vehicle that can perform in the water.
              </p>
            </div>
            <div>
              <h3>My contribution</h3>
              <p>
                Co-led the campaign, organized the lab and bill of materials,
                and helped design, integrate, and field-test the vehicle with
                Team Inspiration.
              </p>
            </div>
            <div className="outcome">
              <Check size={18} />
              <p>
                <strong>9th worldwide. 3rd among U.S. teams.</strong>
                <br />
                RoboSub 2026 · Community & Outreach Award
              </p>
            </div>
          </div>
        </div>
        <div className="case-next">
          <span>Design → integrate → test → refine</span>
          <a href="#contact" className="text-link">
            Let's build what's next <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    );
  const contact = (
    <section id="contact" className="contact-section" data-dock-stop>
      <div className="contact-copy">
        <h2>
          Something
          <br />
          worth building?
          <br />
          <span>Let's talk.</span>
        </h2>
        <p>
          Engineering, products, and good collaborations.
          <br />
          I'd love to hear what you're working on.
        </p>
        <a href="mailto:troy.prado.jr@gmail.com" className="contact-email">
          troy.prado.jr@gmail.com <ArrowUpRight size={22} />
        </a>
        <div className="contact-links">
          <a
            href="https://www.linkedin.com/in/troypradojr"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ArrowUpRight size={15} />
          </a>
          <a href="./resume.pdf" target="_blank" rel="noreferrer">
            Download résumé <ArrowDown size={15} />
          </a>
        </div>
      </div>
      <figure className="contact-photo">
        <img
          src="./images/troy-working.jpg"
          srcSet={mobileSrcSet("./images/troy-working.jpg")}
          sizes="(max-width: 1023px) 50vw, 40vw"
          loading="lazy"
          alt="Troy in the workshop using a saw to fabricate a component"
          width="1200"
          height="1600"
        />
        <figcaption>Usually making something. Always learning.</figcaption>
      </figure>
    </section>
  );
  const views = { intro, work, "case-study": caseStudy, contact };
  return (
    <div
      className={`portfolio theme-${direction} ${all ? "full-flow" : "single-frame"}`}
    >
      <a href="#portfolio-main" className="skip-link">
        Skip to content
      </a>
      <header className="portfolio-header">
        <a
          href="#intro"
          onClick={(e) => {
            e.preventDefault();
            go("intro", e.detail === 0);
          }}
          className="wordmark"
        >
          Troy Prado Jr.<span>Engineer & builder</span>
        </a>
        <nav aria-label="Portfolio">
          {direction === "portfolio" && (
            <a
              href="#case-study"
              onClick={(e) => {
                e.preventDefault();
                go("case-study", e.detail === 0);
              }}
            >
              Experience
            </a>
          )}
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              go("work", e.detail === 0);
            }}
          >
            {direction === "portfolio" ? "Projects" : "Work"}
          </a>
          <a
            href="./resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="resume-nav"
          >
            Résumé <ArrowUpRight size={13} />
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              go("contact", e.detail === 0);
            }}
            className="contact-nav"
          >
            Let's talk <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>
      <main
        id="portfolio-main"
        onClick={followAnchor}
        key={all ? "all" : scene}
        className={scene === "intro" || all ? "" : "scene-enter"}
      >
        {all ? (
          direction === "portfolio" ? (
            <>
              {intro}
              {caseStudy}
              {work}
              {contact}
            </>
          ) : (
            <>
              {intro}
              {work}
              {caseStudy}
              {contact}
            </>
          )
        ) : (
          views[scene]
        )}
        {isPortfolioHome && (
          <MobileDock
            links={[
              { href: "#work", label: "Projects" },
              { href: "./resume.pdf", label: "Résumé", external: true },
              { href: "#contact", label: "Let's talk", primary: true },
            ]}
          />
        )}
      </main>
      {(all || scene === "contact") && (
        <footer className="portfolio-footer">
          <span>Troy Prado Jr.</span>
          <span>San Diego, California</span>
          <a
            href="#intro"
            onClick={(e) => {
              e.preventDefault();
              go("intro", e.detail === 0);
            }}
          >
            Back to top <ArrowUpRight size={14} />
          </a>
        </footer>
      )}
      {!embedded && !isPortfolioHome && (
        <a
          className="return-to-board"
          href={`./storyboard.html?direction=${direction}`}
        >
          {" "}
          <ArrowLeft size={14} /> Storyboard
        </a>
      )}
    </div>
  );
}

function Storyboard() {
  const [direction, setDirection] = useState<Direction>(initialDirection);
  const [scene, setScene] = useState<Scene>(initialScene);
  const [gallery, setGallery] = useState(initialGallery);
  const galleryRef = useRef(initialGallery);
  const [previewProject, setPreviewProject] = useState<ProjectTarget | null>(
    () => {
      const id = params.get("project");
      return isProjectId(id) ? { id, keyboard: false } : null;
    },
  );
  const [mobile, setMobile] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(true);
  const [replay, setReplay] = useState(0);
  const [contentHeight, setContentHeight] = useState(900);
  const frame = useRef<HTMLIFrameElement>(null);
  const story = direction === "portfolio" ? portfolioScenes : scenes;
  const current = directions.find((d) => d.id === direction)!;
  const shot = story.find((s) => s.id === scene)!;
  const sceneIndex = story.findIndex((s) => s.id === scene);
  const chooseScene = (next: Scene) => {
    setPlaying(false);
    setPreviewProject(null);
    setScene(next);
  };
  const advance = useCallback(() => {
    setPreviewProject(null);
    const index = story.findIndex((s) => s.id === scene);
    if (index === story.length - 1 && !loop) {
      setPlaying(false);
      return;
    }
    setScene(story[(index + 1) % story.length].id);
  }, [loop, scene, story]);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(advance, 6500);
    return () => clearInterval(timer);
  }, [playing, advance]);
  useEffect(() => {
    const message = (e: MessageEvent) => {
      if (
        e.origin !== location.origin ||
        e.source !== frame.current?.contentWindow
      )
        return;
      if (e.data?.type === "portfolio-interaction") setPlaying(false);
      if (
        e.data?.type === "portfolio-gallery" &&
        isGalleryMode(e.data.gallery)
      ) {
        galleryRef.current = e.data.gallery;
        setGallery(e.data.gallery);
        setPlaying(false);
      }
      if (
        e.data?.type === "portfolio-project" &&
        isProjectId(e.data.project?.id)
      ) {
        setPreviewProject({
          id: e.data.project.id,
          keyboard: e.data.project.keyboard === true,
        });
        setScene("work");
        setPlaying(false);
      }
      if (e.data?.type === "portfolio-height" && Number.isFinite(e.data.height))
        setContentHeight(Math.min(16000, Math.max(240, e.data.height)));
      if (
        e.data?.type === "portfolio-scene" &&
        scenes.some((s) => s.id === e.data.scene)
      ) {
        setScene(e.data.scene);
        setPlaying(false);
      }
    };
    const hide = () => {
      if (document.hidden) setPlaying(false);
    };
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const reduce = () => {
      if (media.matches) setPlaying(false);
    };
    window.addEventListener("message", message);
    document.addEventListener("visibilitychange", hide);
    media.addEventListener("change", reduce);
    return () => {
      window.removeEventListener("message", message);
      document.removeEventListener("visibilitychange", hide);
      media.removeEventListener("change", reduce);
    };
  }, []);
  useEffect(() => {
    history.replaceState(
      null,
      "",
      `?direction=${direction}&scene=${scene}&gallery=${gallery}${scene === "work" && previewProject ? `&project=${previewProject.id}` : ""}`,
    );
  }, [direction, scene, previewProject, gallery]);
  const projectFragment =
    scene === "work" && previewProject
      ? `${previewProject.keyboard ? "&focus=project" : ""}#project-${previewProject.id}`
      : "";
  // A gallery choice updates the existing iframe in place. Rebuild its source
  // only for scene/replay navigation, preserving scroll and expanded projects
  // while the visitor compares styles inside the current frame.
  const source = useMemo(
    () =>
      `./preview.html?direction=${direction}&scene=${scene}&gallery=${galleryRef.current}&embedded=1&replay=${replay}${projectFragment}`,
    [direction, scene, replay, projectFragment],
  );
  return (
    <div className="board">
      <a className="skip-link" href="#preview">
        Skip to preview
      </a>
      <header className="board-header">
        <a className="board-brand" href="./storyboard.html">
          <span className="brand-mark">tp.</span>
          <span>Portfolio studies</span>
        </a>
        <span className="exploration-status">
          <span /> Design preview
        </span>
      </header>
      <main className="board-main">
        <div className="board-intro">
          <h1>
            The work is there.
            <br />
            <span>Let's give it a stage.</span>
          </h1>
          <p>
            Four design previews inspired by{" "}
            <a href="https://thanhvtran.com" target="_blank" rel="noreferrer">
              Thanh Tran's portfolio <ArrowUpRight size={12} />
            </a>
            . Your live portfolio stays as it is while we explore the direction.
          </p>
        </div>
        <div
          className="direction-picker"
          aria-label="Choose a design direction"
        >
          {directions.map((d, i) => (
            <button
              key={d.id}
              aria-pressed={direction === d.id}
              onClick={() => {
                setDirection(d.id);
                setScene("intro");
                setPlaying(false);
              }}
              className={`direction-option direction-${d.id} ${direction === d.id ? "selected" : ""}`}
            >
              <span
                className="direction-swatch"
                style={{ background: d.color }}
              />
              <span>
                <strong>{d.name}</strong>
                <small>{d.subtitle}</small>
              </span>
              <span className="direction-index">
                {String.fromCharCode(65 + i)}
              </span>
            </button>
          ))}
        </div>
        <section
          className="preview-section"
          id="preview"
          aria-label="Interactive concept preview"
        >
          <div className="preview-toolbar">
            <div className="preview-label">
              <span className="preview-dot" />
              {current.name}
              <span className="toolbar-separator">/</span>
              <span>{shot.name}</span>
            </div>
            <div className="preview-tools">
              <div className="device-switch" aria-label="Preview size">
                <button
                  aria-label="Desktop preview"
                  aria-pressed={!mobile}
                  onClick={() => setMobile(false)}
                >
                  <Monitor size={16} />
                </button>
                <button
                  aria-label="Mobile preview"
                  aria-pressed={mobile}
                  onClick={() => setMobile(true)}
                >
                  <Smartphone size={16} />
                </button>
              </div>
              <a
                className="open-preview"
                href={`./preview.html?direction=${direction}&flow=all&gallery=${gallery}`}
                target="_blank"
                rel="noreferrer"
              >
                Open full concept <ExternalLink size={14} />
              </a>
            </div>
          </div>
          <div
            className={`preview-surround ${mobile ? "mobile-view" : ""}`}
            style={
              {
                "--preview-content-height": `${contentHeight}px`,
              } as CSSProperties
            }
          >
            <iframe
              ref={frame}
              src={source}
              title={`${current.name} concept: ${shot.name}`}
              className="preview-frame"
            />
          </div>
          {(mobile || (direction === "portfolio" && scene === "work")) && (
            <p className="preview-scroll-hint">
              {mobile
                ? "Scroll inside the phone preview to explore the frame."
                : "Scroll inside the project library, or open the full concept."}
            </p>
          )}
        </section>
        <div className="story-toolbar">
          <div>
            <h2>A story in four moments</h2>
            <p>Pick a frame, or play the sequence.</p>
          </div>
          <div className="playback">
            <label>
              <input
                type="checkbox"
                checked={loop}
                onChange={(e) => setLoop(e.target.checked)}
              />{" "}
              Loop
            </label>
            <button
              className="replay-button"
              aria-label="Replay current frame"
              onClick={() => {
                setPlaying(false);
                setReplay((r) => r + 1);
              }}
            >
              <RotateCcw size={16} />
            </button>
            <button
              className="play-button"
              aria-pressed={playing}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <Pause size={14} /> : <Play size={14} />}{" "}
              {playing ? "Pause" : "Play storyboard"}
            </button>
          </div>
        </div>
        <div className="story-frames" aria-label="Storyboard frames">
          {story.map((s, i) => (
            <button
              key={s.id}
              className={`story-frame ${scene === s.id ? "active" : ""}`}
              aria-pressed={scene === s.id}
              onClick={() => chooseScene(s.id)}
            >
              <img src={`./images/${s.image}`} alt="" />
              <div>
                <span className="frame-number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <strong>{s.name}</strong>
                <ArrowUpRight size={15} />
              </div>
            </button>
          ))}
        </div>
        <div className="frame-notes" aria-live="polite">
          <div>
            <span className="note-frame">Frame {sceneIndex + 1} of 4</span>
            <h3>{shot.title}</h3>
          </div>
          <div>
            <p>{shot.note}</p>
            <span className="timing-note">{shot.timing}</span>
          </div>
          <div className="frame-arrows">
            <button
              aria-label="Previous frame"
              onClick={() => chooseScene(story[(sceneIndex + 3) % 4].id)}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              aria-label="Next frame"
              onClick={() => chooseScene(story[(sceneIndex + 1) % 4].id)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
        <div className="direction-note">
          <span
            style={{ background: current.color }}
            className="direction-swatch"
          />
          <p>
            <strong>Why {current.name}?</strong> {current.description}
          </p>
        </div>
      </main>
      <footer className="board-footer">
        <span>Four directions. One engineer. Design review workspace.</span>
        <a href="./">Open portfolio</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  location.pathname.endsWith("morph-demo.html") ? (
    <ReadingMorphDemo />
  ) : location.pathname.endsWith("demo.html") ? (
    <WindowGridDemo />
  ) : location.pathname.endsWith("project.html") ? (
    <ProjectPage
      direction={requestedDirection ? initialDirection : "portfolio"}
    />
  ) : isPortfolioHome || location.pathname.endsWith("preview.html") ? (
    <Portfolio />
  ) : (
    <Storyboard />
  ),
);
