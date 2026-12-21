"use client";

import { WindowGrid } from "@/components/ui/window-grid";
import { demoImages } from "@/components/demo-images";

/** Stock imagery belongs only in the isolated demo; project cards use Troy's work. */
export default function Demo() {
  return (
    <main className="portfolio theme-fieldwork window-grid-demo">
      <header>
        <h1>
          Selected studies.
          <br />
          <span>Nine windows into making.</span>
        </h1>
        <p>Scroll down and back up to replay the window reveals.</p>
      </header>
      <WindowGrid items={demoImages} start={0.26} duration={1.4} />
    </main>
  );
}
