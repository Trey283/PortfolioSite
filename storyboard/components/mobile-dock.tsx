import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

type DockLink = { href: string; label: string; primary?: boolean; external?: boolean };

/** Phone-only action bar in the thumb zone; it replaces the header menu.
 *  It appears once [data-dock-start] (the opening actions) has scrolled away
 *  and hides while [data-dock-stop] (the closing actions) is on screen, so it
 *  never duplicates buttons the visitor can already see. Hidden ≥640px in CSS. */
export function MobileDock({ links }: { links: DockLink[] }) {
  const [past, setPast] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    const start = document.querySelector("[data-dock-start]");
    const stop = document.querySelector("[data-dock-stop]");
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === start)
          setPast(!e.isIntersecting && e.boundingClientRect.top < 0);
        else setAtEnd(e.isIntersecting);
      }
    });
    if (start) observer.observe(start);
    if (stop) observer.observe(stop);
    return () => observer.disconnect();
  }, []);
  const shown = past && !atEnd;
  return (
    <nav
      className="mobile-dock"
      data-shown={shown}
      aria-label="Quick actions"
      inert={!shown}
    >
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className={link.primary ? "dock-primary" : undefined}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noreferrer" : undefined}
        >
          {link.label}
          {(link.primary || link.external) && <ArrowUpRight size={14} />}
        </a>
      ))}
    </nav>
  );
}
