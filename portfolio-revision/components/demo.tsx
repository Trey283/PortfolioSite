"use client";

import { WindowGrid } from "@/components/ui/window-grid";
import { teamPhotos } from "@/data";

/** Isolated demo using the three actual teams from the portfolio. */
export default function Demo() {
  return <section className="portfolio theme-fieldwork demo-section"><h1>Built together.</h1><WindowGrid items={teamPhotos} start={0.26} duration={1.4} reveal="entrance" className="header-windows"/></section>;
}
