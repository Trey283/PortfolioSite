"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { mobileSrcSet } from "@/lib/utils";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  type CSSProperties,
  type HTMLAttributeAnchorTarget,
  type ReactNode,
  useRef,
} from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type WindowItem = {
  src: string;
  alt: string;
  title: string;
  href?: string;
  id?: string;
};
type Props = {
  items: WindowItem[];
  /** Initial share of the full frame. The supplied design uses 0.26. */
  start?: number;
  /** Window opening duration in seconds. */
  duration?: number;
  className?: string;
  /** Keep the supplied collage by default, or let a host's regular grid align
   * every card while reusing the same window-opening animation. */
  layout?: "staggered" | "aligned";
  /** Turn off the reveal when comparing a different interaction on this grid. */
  animated?: boolean;
  reveal?: "scroll" | "entrance";
  /** Auto-height preview iframes need a refresh even for height-only resizes,
   * which ScrollTrigger may otherwise ignore on mobile. */
  refreshOnResize?: boolean;
  itemClassName?: string;
  linkTarget?: HTMLAttributeAnchorTarget;
  /** Custom captions sit outside the image link, so they can include their own
   * links. Apply captionId to the title to label the focusable project target. */
  renderCaption?: (
    item: WindowItem,
    index: number,
    captionId?: string,
  ) => ReactNode;
  /** Optional interactive contents, such as a morph card. Its own controls
   * handle navigation, so this content is never wrapped in an outer link. */
  renderWindow?: (item: WindowItem, index: number) => ReactNode;
};
type Place = {
  col: number;
  width: number;
  align: "start" | "end";
  drop: number;
  corner: "left" | "right";
};

// Preserve the supplied wide / narrow / wide columns and alternating row shapes.
const THREE: Place[] = [
  { col: 1, width: 100, align: "start", drop: 0, corner: "right" },
  { col: 2, width: 100, align: "end", drop: 0, corner: "left" },
  { col: 3, width: 100, align: "start", drop: 0, corner: "left" },
  { col: 1, width: 72.4, align: "start", drop: 0, corner: "left" },
  { col: 2, width: 100, align: "start", drop: 18.8, corner: "right" },
  { col: 3, width: 100, align: "start", drop: 4.5, corner: "left" },
];
const TWO: Place[] = [
  { col: 1, width: 100, align: "start", drop: 0, corner: "right" },
  { col: 2, width: 100, align: "start", drop: 12, corner: "left" },
];
const ONE: Place[] = [
  { col: 1, width: 100, align: "start", drop: 0, corner: "right" },
  { col: 1, width: 78, align: "start", drop: 0, corner: "left" },
];

/** User-supplied window reveal. Counter-scaling keeps the photo still as its window opens. */
export function WindowGrid({
  items,
  start = 0.26,
  duration = 1.4,
  className = "",
  layout = "staggered",
  animated = true,
  reveal: revealMode = "scroll",
  refreshOnResize = false,
  itemClassName = "",
  linkTarget,
  renderCaption,
  renderWindow,
}: Props) {
  const list = useRef<HTMLUListElement>(null);
  useGSAP(
    () => {
      if (!animated) return;
      const frames = gsap.utils.toArray<HTMLElement>(
        "[data-window]",
        list.current,
      );
      const mm = gsap.matchMedia();
      mm.add(
        {
          three: "(min-width: 1024px)",
          two: "(min-width: 640px) and (max-width: 1023.98px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { three, two, motion } = ctx.conditions as {
            three: boolean;
            two: boolean;
            motion: boolean;
          };
          if (!motion) return;
          const key = three ? "three" : two ? "two" : "one";
          frames.forEach((el) => {
            const origin =
              el.dataset[key] === "right" ? "100% 100%" : "0% 100%";
            const pane = el.firstElementChild as HTMLElement;
            const pic = pane.firstElementChild as HTMLElement;
            gsap.set([pane, pic], { transformOrigin: origin, force3D: true });
            const paneX = gsap.quickSetter(pane, "scaleX");
            const paneY = gsap.quickSetter(pane, "scaleY");
            const picX = gsap.quickSetter(pic, "scaleX");
            const picY = gsap.quickSetter(pic, "scaleY");
            const state = { p: 0 };
            const render = () => {
              const frame =
                Math.max(0.01, Math.min(1, start)) +
                (1 - Math.max(0.01, Math.min(1, start))) * state.p;
              const inner = (1.12 - 0.12 * state.p) / frame;
              paneX(frame);
              paneY(frame);
              picX(inner);
              picY(inner);
            };
            render();
            const reveal = gsap.to(state, {
              p: 1,
              duration,
              ease: "power3.out",
              onUpdate: render,
              paused: true,
            });
            const play = () => {
              reveal.restart();
            };
            const reset = () => {
              reveal.pause(0);
              state.p = 0;
              render();
            };
            if (revealMode === "entrance") {
              play();
              return;
            }
            ScrollTrigger.create({
              trigger: el,
              start: "top 85%",
              end: "bottom 15%",
              onEnter: play,
              onEnterBack: play,
              // A growing iframe can put a window in view without changing its
              // scroll position. Refresh must open that newly visible window too.
              onRefresh: (trigger) => {
                const bounds = el.getBoundingClientRect();
                // In an auto-height iframe, the final card can be fully visible
                // below the 85% line with no remaining inner scroll to cross it.
                const fullyVisible =
                  refreshOnResize &&
                  bounds.top >= 0 &&
                  bounds.bottom <= window.innerHeight;
                if (trigger.isActive || fullyVisible) play();
              },
            });
            ScrollTrigger.create({
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              onLeave: reset,
              onLeaveBack: reset,
            });
          });
        },
      );
      // The review board grows its iframe after measuring its content. Refresh
      // this embedded layout explicitly so lower windows use the new viewport.
      let resizeFrame = 0;
      const refresh = () => {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
      };
      if (refreshOnResize) window.addEventListener("resize", refresh);
      return () => {
        window.removeEventListener("resize", refresh);
        cancelAnimationFrame(resizeFrame);
        mm.revert();
      };
    },
    {
      scope: list,
      dependencies: [
        items,
        start,
        duration,
        revealMode,
        refreshOnResize,
        animated,
        layout,
      ],
      revertOnUpdate: true,
    },
  );

  return (
    <ul
      ref={list}
      className={`${layout === "staggered" ? "grid grid-cols-1 gap-x-[0.65vw] gap-y-[12vw] sm:grid-cols-[7fr_5fr] sm:gap-x-[1.6vw] sm:gap-y-[7vw] lg:grid-cols-[35.65fr_25.8fr_35.65fr] lg:gap-x-[0.65vw] lg:gap-y-[6vw]" : ""} ${className}`}
    >
      {items.map((it, i) => {
        const t = THREE[i % THREE.length],
          w = TWO[i % TWO.length],
          o = ONE[i % ONE.length];
        const vars = {
          "--c1": o.col,
          "--r1": i + 1,
          "--w1": `${o.width}%`,
          "--s1": o.align,
          "--d1": `${o.drop}vw`,
          "--j1": i % 2 ? "end" : "start",
          "--c2": w.col,
          "--r2": Math.floor(i / 2) + 1,
          "--w2": `${w.width}%`,
          "--s2": w.align,
          "--d2": `${w.drop}vw`,
          "--j2": "start",
          "--c3": t.col,
          "--r3": Math.floor(i / 3) + 1,
          "--w3": `${t.width}%`,
          "--s3": t.align,
          "--d3": `${t.drop}vw`,
          "--j3": "start",
        } as CSSProperties;
        const captionId = it.id ? `${it.id}-title` : undefined;
        const target =
          linkTarget ??
          (it.href?.startsWith("https://") ? "_blank" : undefined);
        const picture = (
          <>
            <div
              data-window
              data-one={o.corner}
              data-two={w.corner}
              data-three={t.corner}
              className={`relative w-full ${layout === "staggered" ? "aspect-square" : ""}`}
            >
              <div className="absolute inset-0 overflow-hidden will-change-transform">
                <div className="absolute inset-0 will-change-transform">
                  {renderWindow ? (
                    renderWindow(it, i)
                  ) : (
                    <img
                      src={it.src}
                      srcSet={mobileSrcSet(it.src)}
                      sizes="(max-width: 639px) 80vw, 40vw"
                      alt={it.alt}
                      loading={i < 3 ? "eager" : "lazy"}
                      decoding="async"
                      className="window-image size-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:[@media(hover:hover)]:group-hover:scale-[1.04]"
                    />
                  )}
                </div>
              </div>
            </div>
          </>
        );
        const caption = renderCaption ? (
          renderCaption(it, i, captionId)
        ) : (
          <p
            id={captionId}
            className="window-caption mt-3 text-[13px] leading-5 tracking-[0.01em] text-current/70"
          >
            {it.title}
          </p>
        );
        const body = (
          <>
            {picture}
            {renderCaption ? null : caption}
          </>
        );
        return (
          <li
            key={it.id ?? it.src + i}
            id={it.id}
            tabIndex={it.id ? -1 : undefined}
            aria-labelledby={captionId}
            style={layout === "staggered" ? vars : undefined}
            className={`${layout === "staggered" ? "[align-self:var(--s1)] [grid-column:var(--c1)] [grid-row:var(--r1)] [justify-self:var(--j1)] [margin-top:var(--d1)] [width:var(--w1)] sm:[align-self:var(--s2)] sm:[grid-column:var(--c2)] sm:[grid-row:var(--r2)] sm:[justify-self:var(--j2)] sm:[margin-top:var(--d2)] sm:[width:var(--w2)] lg:[align-self:var(--s3)] lg:[grid-column:var(--c3)] lg:[grid-row:var(--r3)] lg:[justify-self:var(--j3)] lg:[margin-top:var(--d3)] lg:[width:var(--w3)]" : ""} ${itemClassName}`}
          >
            {it.href && !renderWindow ? (
              <a
                href={it.href}
                target={target}
                rel={target === "_blank" ? "noreferrer" : undefined}
                aria-label={renderCaption ? `Explore ${it.title}` : undefined}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
              >
                {body}
              </a>
            ) : (
              <div className="group">{body}</div>
            )}
            {renderCaption ? caption : null}
          </li>
        );
      })}
    </ul>
  );
}
export default WindowGrid;
