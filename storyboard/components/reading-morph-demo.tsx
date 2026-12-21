"use client";

import ReadingMorphCard from "@/components/ui/reading-morph-card";
import { demoImages } from "@/components/demo-images";

/** An independent card makes the two-face interaction easy to inspect. */
export default function ReadingMorphDemo() {
  return (
    <main className="portfolio theme-fieldwork reading-morph-demo">
      <div>
        <h1>From idea to object.</h1>
        <p>Hover, focus, or tap the card. Use the arrows to explore.</p>
        <ReadingMorphCard
          title="A practice of making"
          author="A collection of engineering studies"
          synopsis="From an early circuit to a finished physical object, good work grows through experiments, collaboration, and careful iteration."
          scenes={[demoImages[0], demoImages[3], demoImages[7]]}
          stats={[
            { value: "3", label: "Studies" },
            { value: "Build", label: "Focus" },
            { value: "Explore", label: "Next" },
          ]}
          resumeLabel="See the windows"
          onResume={() => location.assign("./demo.html")}
          fontHref={null}
          className="project-morph-card"
        />
      </div>
    </main>
  );
}
