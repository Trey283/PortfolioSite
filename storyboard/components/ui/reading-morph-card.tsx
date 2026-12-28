"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./reading-morph-card.css";
import { mobileSrcSet } from "@/lib/utils";

export interface ReadingStat {
  value: string;
  label: string;
  /** Omit this metric from the expanded face while retaining it at rest. */
  restOnly?: boolean;
}
export interface ReadingScene {
  src: string;
  alt: string;
  caption?: string;
}
export interface ReadingMorphCardProps {
  title?: string;
  author?: string;
  synopsis?: string;
  stats?: ReadingStat[];
  /** The first scene is the cover; remaining scenes join the carousel. */
  scenes?: ReadingScene[];
  resumeLabel?: string;
  onResume?: () => void;
  /** A native project link supports browser history, context menus, and new tabs. */
  resumeHref?: string;
  resumeTarget?: React.HTMLAttributeAnchorTarget;
  /** Controlled face. Omit to use hover, keyboard focus, and touch toggles. */
  open?: boolean;
  /** Definite dimensions; percentages require a sized parent. */
  width?: string;
  height?: string;
  /** Pass null when the host app supplies its own font styles. */
  fontHref?: string | null;
  className?: string;
  roleDescription?: string;
}

const BASE = "https://kedhar-components.pages.dev/reading-morph-card/";
const DEFAULT_SCENES: ReadingScene[] = [
  {
    src: BASE + "scene-1.webp",
    alt: "A traveller on a wet shore before a canyon filled with ember fog",
  },
  {
    src: BASE + "scene-2.webp",
    alt: "A lantern-bearer crossing a stone causeway over fog",
  },
  {
    src: BASE + "scene-3.webp",
    alt: "A boat beneath a stone arch on a dark lake",
  },
  {
    src: BASE + "scene-4.webp",
    alt: "Lanterns across drifts of ash toward a lighthouse",
  },
  { src: BASE + "scene-5.webp", alt: "Ember light falling into a sea cave" },
];
const DEFAULT_STATS: ReadingStat[] = [
  { value: "38%", label: "Progress" },
  { value: "31 min", label: "Avg. Session" },
  { value: "164", label: "Pages Read" },
  { value: "Yesterday", label: "Last Read", restOnly: true },
];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export function seg(x: number, a: number, b: number) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
/** An exact critically damped spring step: reversible without overshooting. */
export function springStep(
  x: number,
  v: number,
  target: number,
  omega: number,
  dt: number,
) {
  const d = x - target,
    c = v + omega * d,
    e = Math.exp(-omega * dt);
  return [target + (d + c * dt) * e, (c - omega * (d + c * dt)) * e];
}
export function ringOffset(j: number, s: number, n: number) {
  return j + n * Math.round((s - j) / n) - s;
}
export const lead = (p: number, k: number) => 1 - Math.pow(1 - clamp01(p), k);
export function inkCut(y: number, h: number, frameBottom: number) {
  const cut = Math.min(Math.max(frameBottom - y, 0), h);
  return [h - cut, cut];
}

type Box = { x: number; y: number; w: number; h: number };
type Pair = [Box, Box];
type Geo = {
  frame: Pair;
  title: Pair;
  author: Pair;
  btn: Pair;
  stats: Pair[];
  dividers: Box[];
  synopsis: Box;
};
type Live = {
  frame: HTMLDivElement | null;
  scrim: HTMLDivElement | null;
  ctl: HTMLDivElement | null;
  title: HTMLDivElement | null;
  author: HTMLDivElement | null;
  btn: HTMLButtonElement | HTMLAnchorElement | null;
  btnShadow: HTMLDivElement | null;
  glass: HTMLSpanElement | null;
  solid: HTMLSpanElement | null;
  labelL: HTMLSpanElement | null;
  labelD: HTMLSpanElement | null;
  syn: HTMLParagraphElement | null;
  slides: (HTMLImageElement | null)[];
  stats: (HTMLDivElement | null)[];
  dividers: (HTMLDivElement | null)[];
};

/** The supplied two-face morph, adapted for project content and nested window
 * reveals. Ghost layouts are measured only on resize/font/content changes;
 * spring frames update DOM refs without putting animation state into React. */
export default function ReadingMorphCard({
  title = "Cinderwake",
  author = "by Tamsin Ardell",
  synopsis = "A ferrywoman carries the last lantern across an ash coast toward a shore that remembers everyone who failed to cross.",
  stats = DEFAULT_STATS,
  scenes = DEFAULT_SCENES,
  resumeLabel = "Resume Reading",
  onResume,
  resumeHref,
  resumeTarget,
  open,
  width = "460px",
  height = "544px",
  fontHref = "https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500&display=swap",
  className = "",
  roleDescription = "book card",
}: ReadingMorphCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null),
    ghostA = React.useRef<HTMLDivElement>(null),
    ghostB = React.useRef<HTMLDivElement>(null);
  const live = React.useRef<Live>({
    frame: null,
    scrim: null,
    ctl: null,
    title: null,
    author: null,
    btn: null,
    btnShadow: null,
    glass: null,
    solid: null,
    labelL: null,
    labelD: null,
    syn: null,
    slides: [],
    stats: [],
    dividers: [],
  });
  const geo = React.useRef<Geo | null>(null);
  const anim = React.useRef({
    m: open ? 1 : 0,
    mv: 0,
    s: 0,
    sv: 0,
    raf: 0,
    last: 0,
    reduced: false,
  });
  const target = React.useRef({ m: open ? 1 : 0, s: 0 });
  const [hovered, setHovered] = React.useState(false),
    [focusOpen, setFocusOpen] = React.useState(false),
    [tapped, setTapped] = React.useState(false),
    [index, setIndex] = React.useState(0);
  // Opening once prepares the other scenes, including hidden slides, so the
  // next carousel step need not wait for lazy-loading visibility heuristics.
  const [loadedScenes, setLoadedScenes] = React.useState(false);
  const [pendingIndex, setPendingIndex] = React.useState<number | null>(null);
  const [mediaError, setMediaError] = React.useState<string | null>(null);
  const pending = React.useRef<number | null>(null);
  const requested = React.useRef(0);
  const displayed = React.useRef(0);
  const failedImages = React.useRef(new Set<number>());
  const errorTarget = React.useRef<number | null>(null);
  const gesture = React.useRef<{
    id: number;
    x: number;
    y: number;
    open: boolean;
  } | null>(null);
  const isOpen = open ?? (hovered || focusOpen || tapped);
  const n = Math.max(scenes.length, 1),
    shownStats = stats.filter((stat) => !stat.restOnly);

  const slideIndex = (value: number) => ((value % n) + n) % n;
  const commitSlide = React.useCallback((next: number) => {
    displayed.current = next;
    pending.current = null;
    errorTarget.current = null;
    setPendingIndex(null);
    setMediaError(null);
    setIndex(next);
  }, []);
  // Retain the current picture until the requested image is ready. Fast arrow
  // presses replace the pending destination instead of exposing a blank frame.
  const requestSlide = React.useCallback(
    (next: number) => {
      requested.current = next;
      const j = ((next % n) + n) % n;
      const image = live.current.slides[j];
      if (failedImages.current.has(j)) {
        pending.current = null;
        errorTarget.current = next;
        setPendingIndex(null);
        setMediaError("This image couldn't load.");
      } else if (image?.complete && image.naturalWidth > 0) {
        commitSlide(next);
      } else {
        pending.current = next;
        errorTarget.current = null;
        setPendingIndex(next);
        setMediaError(null);
        setLoadedScenes(true);
      }
    },
    [n, commitSlide],
  );

  // Read layout in measure(), then only write styles here. The changing frame
  // dimensions and font size preserve the supplied sharp-text morph inside a
  // contained card; positioning and the outer window use transforms.
  const draw = React.useCallback(() => {
    const g = geo.current,
      L = live.current;
    if (!g || !cardRef.current) return;
    const m = seg(anim.current.m, 0, 1),
      mf = lead(m, 1.5),
      mt = lead(m, 2.4),
      mb = lead(m, 3);
    const at = (pair: Pair, t: number): Box => ({
      x: lerp(pair[0].x, pair[1].x, t),
      y: lerp(pair[0].y, pair[1].y, t),
      w: lerp(pair[0].w, pair[1].w, t),
      h: lerp(pair[0].h, pair[1].h, t),
    });
    const place = (element: HTMLElement, box: Box) => {
      element.style.transform = `translate3d(${box.x}px,${box.y}px,0)`;
    };
    // Split identical light/dark text at the moving image edge, keeping each
    // part legible as it travels from the photo onto the light card surface.
    const ink = (element: HTMLElement, box: Box, bottom: number) => {
      const cut = inkCut(box.y, box.h, bottom),
        light = element.children[0] as HTMLElement,
        dark = element.children[1] as HTMLElement;
      if (light) light.style.clipPath = `inset(0 -40px ${cut[0]}px -40px)`;
      if (dark) dark.style.clipPath = `inset(${cut[1]}px -40px 0 -40px)`;
    };
    const frame = at(g.frame, mf),
      bottom = frame.y + frame.h;
    if (L.frame) {
      place(L.frame, frame);
      L.frame.style.width = frame.w + "px";
      L.frame.style.height = frame.h + "px";
      L.frame.style.borderRadius = lerp(23, 15, mf) + "px";
    }
    if (L.scrim) L.scrim.style.opacity = String(1 - seg(m, 0, 0.5));
    const controls = seg(m, 0.9, 1);
    if (L.ctl) {
      L.ctl.style.opacity = String(controls);
      L.ctl.style.pointerEvents = controls > 0.6 ? "auto" : "none";
    }
    L.slides.forEach((image, j) => {
      if (!image) return;
      const offset = ringOffset(j, anim.current.s, n),
        near = Math.abs(offset) < 0.999;
      image.style.transform = `translate3d(${near ? offset * frame.w : 2 * frame.w}px,0,0)`;
      image.style.visibility = near ? "visible" : "hidden";
    });
    const titleBox = at(g.title, mt);
    if (L.title) {
      place(L.title, titleBox);
      L.title.style.width = titleBox.w + 1 + "px";
      L.title.style.fontSize = lerp(25, 29, mt) + "px";
      ink(L.title, titleBox, bottom);
    }
    const authorBox = at(g.author, mt);
    if (L.author) {
      place(L.author, authorBox);
      L.author.style.width = authorBox.w + 1 + "px";
      ink(L.author, authorBox, bottom);
    }
    const button = at(g.btn, mb),
      cut = inkCut(button.y, button.h, bottom);
    if (L.btn) {
      place(L.btn, button);
      L.btn.style.width = button.w + "px";
      L.btn.style.height = button.h + "px";
    }
    if (L.btnShadow) {
      place(L.btnShadow, button);
      L.btnShadow.style.width = button.w + "px";
      L.btnShadow.style.height = button.h + "px";
      L.btnShadow.style.opacity = String(cut[1] / Math.max(button.h, 1));
    }
    const top = `inset(0 0 ${cut[0]}px 0)`,
      lower = `inset(${cut[1]}px 0 0 0)`;
    if (L.glass) L.glass.style.clipPath = top;
    if (L.labelL) L.labelL.style.clipPath = top;
    if (L.solid) L.solid.style.clipPath = lower;
    if (L.labelD) L.labelD.style.clipPath = lower;
    g.stats.forEach((pair, i) => {
      const element = L.stats[i];
      if (!element) return;
      const box = at(pair, m);
      place(element, box);
      element.style.opacity = String(
        stats[i]?.restOnly ? 1 - seg(m, 0, 0.25) : 1,
      );
      ink(element, box, bottom);
    });
    g.dividers.forEach((box, i) => {
      const element = L.dividers[i];
      if (!element) return;
      place(element, box);
      element.style.height = box.h + "px";
      element.style.opacity = String(1 - seg(m, 0, 0.2));
    });
    const synopsisProgress = seg(m, 0.84, 1);
    if (L.syn) {
      L.syn.style.transform = `translate3d(${g.synopsis.x}px,${g.synopsis.y + (1 - synopsisProgress) * 8}px,0)`;
      L.syn.style.width = g.synopsis.w + "px";
      L.syn.style.opacity = String(synopsisProgress);
    }
  }, [n, stats]);

  const measure = React.useCallback(() => {
    const card = cardRef.current,
      A = ghostA.current,
      B = ghostB.current;
    if (!card || !A || !B || !card.offsetWidth || !card.offsetHeight) return;
    const cr = card.getBoundingClientRect();
    // WindowGrid counter-scales its contents. Normalize visual rectangles back
    // to the card's own layout coordinates before interpolating the two faces.
    const sx = cr.width / card.offsetWidth,
      sy = cr.height / card.offsetHeight;
    const box = (element: Element | null): Box => {
      if (!element) return { x: 0, y: 0, w: 0, h: 0 };
      const r = element.getBoundingClientRect();
      return {
        x: (r.left - cr.left) / sx,
        y: (r.top - cr.top) / sy,
        w: r.width / sx,
        h: r.height / sy,
      };
    };
    const one = (root: HTMLElement, selector: string) =>
      box(root.querySelector(selector));
    const many = (root: HTMLElement, selector: string) =>
      Array.from(root.querySelectorAll(selector)).map(box);
    const statsA = many(A, ".rmc-gs"),
      statsB = many(B, ".rmc-gs");
    let bi = 0;
    const pairs: Pair[] = statsA.map((a, i) => {
      if (stats[i]?.restOnly) {
        const prev = statsB[Math.max(bi - 1, 0)] || a,
          prevA = statsA[Math.max(i - 1, 0)];
        return [a, { x: prev.x + (a.x - prevA.x), y: prev.y, w: a.w, h: a.h }];
      }
      return [a, statsB[bi++] || a];
    });
    geo.current = {
      frame: [
        { x: -1, y: -1, w: card.offsetWidth + 2, h: card.offsetHeight + 2 },
        one(B, ".rmc-gframe"),
      ],
      title: [one(A, ".rmc-t"), one(B, ".rmc-t")],
      author: [one(A, ".rmc-a"), one(B, ".rmc-a")],
      btn: [one(A, ".rmc-gbtn"), one(B, ".rmc-gbtn")],
      stats: pairs,
      dividers: many(A, ".rmc-gdiv"),
      synopsis: one(B, ".rmc-syn"),
    };
    draw();
  }, [draw, stats]);

  // Preserve velocity when the target changes: moving the pointer away midway
  // reverses the current spring rather than starting a second animation.
  const kick = React.useCallback(() => {
    const state = anim.current;
    if (state.raf) return;
    state.last = 0;
    const step = (now: number) => {
      const dt = state.last
        ? Math.min((now - state.last) / 1000, 1 / 30)
        : 1 / 60;
      state.last = now;
      if (state.reduced) {
        state.m = target.current.m;
        state.mv = 0;
        state.s = target.current.s;
        state.sv = 0;
      } else {
        [state.m, state.mv] = springStep(
          state.m,
          state.mv,
          target.current.m,
          6,
          dt,
        );
        [state.s, state.sv] = springStep(
          state.s,
          state.sv,
          target.current.s,
          7.5,
          dt,
        );
      }
      const settled =
        Math.abs(state.m - target.current.m) < 5e-4 &&
        Math.abs(state.mv) < 5e-3 &&
        Math.abs(state.s - target.current.s) < 5e-4 &&
        Math.abs(state.sv) < 5e-3;
      if (settled) {
        state.m = target.current.m;
        state.mv = 0;
        state.s = target.current.s;
        state.sv = 0;
      }
      draw();
      state.raf = settled ? 0 : requestAnimationFrame(step);
    };
    state.raf = requestAnimationFrame(step);
  }, [draw]);
  React.useEffect(() => {
    target.current.m = isOpen ? 1 : 0;
    if (isOpen) {
      setLoadedScenes(true);
      requestSlide(requested.current);
    } else {
      // Closing cancels a queued slide; its download may still finish in cache.
      pending.current = null;
      requested.current = displayed.current;
      setPendingIndex(null);
    }
    kick();
  }, [isOpen, kick, requestSlide]);
  React.useEffect(() => {
    target.current.s = index;
    kick();
  }, [index, kick]);
  React.useLayoutEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)"),
      state = anim.current;
    const onMedia = () => {
      state.reduced = media.matches;
    };
    onMedia();
    media.addEventListener("change", onMedia);
    measure();
    const observer = new ResizeObserver(measure);
    if (cardRef.current) observer.observe(cardRef.current);
    for (const ghost of [ghostA.current, ghostB.current])
      ghost
        ?.querySelectorAll(
          ".rmc-t,.rmc-a,.rmc-gbtn,.rmc-gs,.rmc-syn,.rmc-gframe",
        )
        .forEach((element) => observer.observe(element));
    let alive = true;
    const onFonts = () => {
      if (alive) measure();
    };
    document.fonts.ready.then(onFonts);
    document.fonts.addEventListener("loadingdone", onFonts);
    return () => {
      alive = false;
      observer.disconnect();
      media.removeEventListener("change", onMedia);
      document.fonts.removeEventListener("loadingdone", onFonts);
      if (state.raf) cancelAnimationFrame(state.raf);
      state.raf = 0;
    };
  }, [measure]);
  React.useEffect(() => {
    if (!tapped) return;
    const outside = (event: PointerEvent) => {
      if (cardRef.current && !cardRef.current.contains(event.target as Node))
        setTapped(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [tapped]);
  const go = (delta: number) => {
    if (n > 1) requestSlide(requested.current + delta);
  };
  const goTo = (j: number) => {
    const value = requested.current;
    let delta = j - slideIndex(value);
    if (delta > n / 2) delta -= n;
    if (delta < -n / 2) delta += n;
    requestSlide(value + delta);
  };
  const imageLoaded = (j: number) => {
    failedImages.current.delete(j);
    const next = pending.current;
    if (next !== null && slideIndex(next) === j) commitSlide(next);
    else if (
      errorTarget.current !== null &&
      slideIndex(errorTarget.current) === j
    ) {
      errorTarget.current = null;
      setMediaError(null);
    }
  };
  const imageFailed = (j: number) => {
    failedImages.current.add(j);
    const next = pending.current;
    if (
      (next !== null && slideIndex(next) === j) ||
      (next === null && slideIndex(displayed.current) === j)
    ) {
      errorTarget.current = next ?? displayed.current;
      pending.current = null;
      setPendingIndex(null);
      setMediaError("This image couldn't load.");
    }
  };
  const retryImage = () => {
    const next = errorTarget.current ?? requested.current;
    const j = slideIndex(next),
      image = live.current.slides[j];
    if (!image || !scenes[j]) return;
    failedImages.current.delete(j);
    requested.current = next;
    pending.current = next;
    setPendingIndex(next);
    setMediaError(null);
    image.removeAttribute("src");
    image.src = scenes[j].src;
  };
  const closeCard = () => {
    setFocusOpen(false);
    setTapped(false);
    setHovered(false);
  };
  const current = ((index % n) + n) % n,
    L = live.current;
  const statBlock = (stat: ReadingStat) => (
    <>
      <span className="rmc-sv">{stat.value}</span>
      <span className="rmc-sl">{stat.label}</span>
    </>
  );
  const stop = (event: React.SyntheticEvent) => event.stopPropagation();

  const actionContents = (
    <>
      <span
        className="rmc-glass"
        ref={(element) => {
          L.glass = element;
        }}
      />
      <span
        className="rmc-solid"
        ref={(element) => {
          L.solid = element;
        }}
      />
      <span
        className="rmc-bl rmc-bl-l"
        ref={(element) => {
          L.labelL = element;
        }}
      >
        {resumeLabel}
      </span>
      <span
        className="rmc-bl rmc-bl-d"
        ref={(element) => {
          L.labelD = element;
        }}
        aria-hidden="true"
      >
        {resumeLabel}
      </span>
    </>
  );

  return (
    <div
      ref={cardRef}
      className={`rmc-card ${className}`}
      style={
        {
          width,
          height,
          "--rmc-stat-count": Math.max(stats.length, 1),
        } as React.CSSProperties
      }
      tabIndex={0}
      role="group"
      aria-roledescription={roleDescription}
      aria-label={`${title}, ${author}`}
      data-open={isOpen ? "true" : "false"}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHovered(false);
      }}
      onPointerDown={(event) => {
        if (!event.isPrimary) {
          gesture.current = null;
          return;
        }
        if (
          event.pointerType === "mouse" ||
          (event.target as Element).closest("button,a")
        )
          return;
        gesture.current = {
          id: event.pointerId,
          x: event.clientX,
          y: event.clientY,
          open: isOpen,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerCancel={() => {
        gesture.current = null;
      }}
      onPointerUp={(event) => {
        const start = gesture.current;
        gesture.current = null;
        if (!start || start.id !== event.pointerId) return;
        const dx = event.clientX - start.x,
          dy = event.clientY - start.y;
        if (
          start.open &&
          Math.abs(dx) > 40 &&
          Math.abs(dx) > Math.abs(dy) * 1.5
        ) {
          setTapped(true);
          go(dx < 0 ? 1 : -1);
        } else if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
          // A touch can dismiss a card opened by keyboard focus as well.
          if (start.open) closeCard();
          else setTapped(true);
        }
      }}
      onFocus={(event) => {
        if ((event.target as Element).matches(":focus-visible"))
          setFocusOpen(true);
      }}
      onBlur={(event) => {
        if (!cardRef.current?.contains(event.relatedTarget as Node))
          setFocusOpen(false);
      }}
      onKeyDown={(event) => {
        // Leave browser shortcuts and modified link activation intact.
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "Escape") {
          cardRef.current?.focus({ preventScroll: true });
          closeCard();
          event.preventDefault();
          return;
        }
        if (
          event.target === cardRef.current &&
          (event.key === "Enter" || event.key === " ")
        ) {
          event.preventDefault();
          if (isOpen) closeCard();
          else setFocusOpen(true);
          return;
        }
        if (!isOpen) return;
        if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          goTo(event.key === "Home" ? 0 : n - 1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(-1);
        }
      }}
    >
      {fontHref ? <link rel="stylesheet" href={fontHref} /> : null}
      <div ref={ghostA} className="rmc-ghost rmc-ghost-a" aria-hidden="true">
        <div className="rmc-head">
          <div className="rmc-headtxt">
            <span className="rmc-t" style={{ fontSize: 25 }}>
              {title}
            </span>
            <span className="rmc-a">{author}</span>
          </div>
          <span className="rmc-gbtn">{resumeLabel}</span>
        </div>
        <div className="rmc-gstats">
          {stats.map((stat, i) => (
            <div key={i} style={{ position: "relative" }}>
              {i > 0 ? (
                <span
                  className="rmc-gdiv"
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 2,
                    bottom: 2,
                    width: 1,
                  }}
                />
              ) : null}
              <div className="rmc-gstat">
                <span className="rmc-gs">{statBlock(stat)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div ref={ghostB} className="rmc-ghost rmc-ghost-b" aria-hidden="true">
        <div className="rmc-gframe" />
        <div className="rmc-body">
          <span className="rmc-t" style={{ fontSize: 29 }}>
            {title}
          </span>
          <span className="rmc-a">{author}</span>
          <p className="rmc-syn">{synopsis}</p>
          <div className="rmc-foot">
            <div className="rmc-gstats">
              {shownStats.map((stat, i) => (
                <div className="rmc-gstat" key={i}>
                  <span className="rmc-gs">{statBlock(stat)}</span>
                </div>
              ))}
            </div>
            <span className="rmc-gbtn">{resumeLabel}</span>
          </div>
        </div>
      </div>
      <div
        className="rmc-frame"
        role={n > 1 ? "region" : undefined}
        aria-roledescription={n > 1 ? "carousel" : undefined}
        aria-label={n > 1 ? `${title} images` : undefined}
        aria-busy={pendingIndex !== null}
        ref={(element) => {
          L.frame = element;
        }}
      >
        {scenes.map((scene, j) => (
          <img
            key={scene.src + j}
            ref={(element) => {
              L.slides[j] = element;
            }}
            className="rmc-slide"
            src={j === 0 || loadedScenes ? scene.src : undefined}
            srcSet={
              j === 0 || loadedScenes ? mobileSrcSet(scene.src) : undefined
            }
            sizes="(max-width: 639px) 90vw, 33vw"
            alt={j === current ? scene.alt : ""}
            aria-hidden={j === current ? undefined : true}
            width={1536}
            height={1024}
            loading={loadedScenes ? "eager" : "lazy"}
            decoding="async"
            onLoad={() => imageLoaded(j)}
            onError={() => imageFailed(j)}
            draggable={false}
            style={{ maxWidth: "none", width: "100%", height: "100%" }}
          />
        ))}
        {(pendingIndex !== null || mediaError) && (
          <div className="rmc-media-feedback">
            <div>
              <p>{mediaError ?? "Loading image…"}</p>
              {mediaError && (
                <button
                  type="button"
                  className="rmc-retry"
                  onClick={retryImage}
                  onPointerUp={stop}
                >
                  Try again
                </button>
              )}
            </div>
          </div>
        )}
        <div
          className="rmc-scrim"
          ref={(element) => {
            L.scrim = element;
          }}
        />
        <div
          className="rmc-ctl"
          ref={(element) => {
            L.ctl = element;
          }}
          style={{ opacity: 0 }}
          aria-hidden={!isOpen}
        >
          {n > 1 && (
            <>
              <button
                type="button"
                className="rmc-arrow"
                style={{ left: 10 }}
                aria-label="Previous image"
                tabIndex={isOpen ? 0 : -1}
                onClick={() => go(-1)}
                onPointerUp={stop}
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                className="rmc-arrow"
                style={{ right: 10 }}
                aria-label="Next image"
                tabIndex={isOpen ? 0 : -1}
                onClick={() => go(1)}
                onPointerUp={stop}
              >
                <ChevronRight />
              </button>
            </>
          )}
          <div className="rmc-carousel-footer">
            <p
              className="rmc-photo-caption"
              title={scenes[current]?.caption ?? scenes[current]?.alt}
              aria-hidden="true"
            >
              <span className="rmc-photo-count">
                {current + 1} / {scenes.length}
              </span>
              <span>{scenes[current]?.caption ?? scenes[current]?.alt}</span>
            </p>
            {n > 1 && (
              <div className="rmc-dots">
                {scenes.map((scene, j) => (
                  <button
                    key={scene.src + j}
                    type="button"
                    className="rmc-dot"
                    aria-label={`Show image ${j + 1} of ${n}: ${scene.caption ?? scene.alt}`}
                    aria-current={j === current ? "true" : "false"}
                    tabIndex={isOpen ? 0 : -1}
                    onClick={() => goTo(j)}
                    onPointerUp={stop}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <span
        className="rmc-sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {isOpen
          ? (mediaError ??
            (pendingIndex !== null
              ? "Loading image"
              : `Image ${current + 1} of ${scenes.length}. ${scenes[current]?.caption ?? scenes[current]?.alt ?? ""}`))
          : ""}
      </span>
      <div
        className="rmc-live rmc-ink"
        ref={(element) => {
          L.title = element;
        }}
        style={{ zIndex: 2 }}
      >
        <span className="rmc-inkl">
          <span className="rmc-t" style={{ fontSize: "inherit" }}>
            {title}
          </span>
        </span>
        <span className="rmc-inkd" aria-hidden="true">
          <span className="rmc-t" style={{ fontSize: "inherit" }}>
            {title}
          </span>
        </span>
      </div>
      <div
        className="rmc-live rmc-ink"
        ref={(element) => {
          L.author = element;
        }}
        style={{ zIndex: 2 }}
      >
        <span className="rmc-inkl">
          <span className="rmc-a" style={{ marginTop: 0 }}>
            {author}
          </span>
        </span>
        <span className="rmc-inkd" aria-hidden="true">
          <span className="rmc-a" style={{ marginTop: 0 }}>
            {author}
          </span>
        </span>
      </div>
      <p
        className="rmc-live rmc-syn"
        ref={(element) => {
          L.syn = element;
        }}
        style={{ margin: 0, opacity: 0, zIndex: 1 }}
        aria-hidden={!isOpen}
      >
        {synopsis}
      </p>
      {stats.map((stat, i) => (
        <div
          key={i}
          className="rmc-live rmc-ink"
          aria-hidden={isOpen && stat.restOnly ? true : undefined}
          ref={(element) => {
            L.stats[i] = element;
          }}
          style={{ zIndex: 2 }}
        >
          <span className="rmc-inkl">{statBlock(stat)}</span>
          <span className="rmc-inkd" aria-hidden="true">
            {statBlock(stat)}
          </span>
        </div>
      ))}
      {stats.slice(1).map((_, i) => (
        <div
          key={i}
          className="rmc-live rmc-div"
          ref={(element) => {
            L.dividers[i] = element;
          }}
          style={{ width: 1, zIndex: 2 }}
          aria-hidden="true"
        />
      ))}
      <div
        className="rmc-btnshadow"
        ref={(element) => {
          L.btnShadow = element;
        }}
        aria-hidden="true"
      />
      {resumeHref ? (
        <a
          href={resumeHref}
          target={resumeTarget}
          rel={resumeTarget === "_blank" ? "noopener noreferrer" : undefined}
          className="rmc-btn"
          ref={(element) => {
            L.btn = element;
          }}
          onClick={() => onResume?.()}
          onPointerUp={stop}
          aria-label={`${resumeLabel}: ${title}`}
        >
          {actionContents}
        </a>
      ) : (
        <button
          type="button"
          className="rmc-btn"
          ref={(element) => {
            L.btn = element;
          }}
          onClick={() => onResume?.()}
          onPointerUp={stop}
          aria-label={resumeLabel}
        >
          {actionContents}
        </button>
      )}
    </div>
  );
}
