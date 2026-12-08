"use client";

import { useRef, useState, useCallback, useSyncExternalStore } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import projectData from "./projectData";
import { scatterLayout, bentoLayout } from "./animations";
import HeroText from "./HeroText";
import FloatingCard from "./FloatingCard";
import BentoGrid from "./BentoGrid";

function useIsMobile(breakpoint = 768) {
  const subscribe = useCallback(
    (callback: () => void) => {
      const mql = window.matchMedia(`(max-width: ${breakpoint}px)`);
      mql.addEventListener("change", callback);
      return () => mql.removeEventListener("change", callback);
    },
    [breakpoint],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(`(max-width: ${breakpoint}px)`).matches,
    () => false,
  );
}

export default function Projects() {
  const [featured, setFeatured] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const isMobile = useIsMobile();

  // Scroll progress across the tall sticky container (0 -> 1)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Smooth spring for motion feel
  const progress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    mass: 0.5,
  });

  // Hero text fades + subtly shrinks as cards converge
  const textOpacity = useTransform(progress, [0, 0.3, 0.55], [1, 0.8, 0]);
  const textScale = useTransform(progress, [0, 0.55], [1, 0.9]);

  // Floating cards hold until just before the bento forms, then fade
  const floatingOpacity = useTransform(progress, [0, 0.7, 0.85], [1, 1, 0]);

  // Bento grid fades up and in
  const gridOpacity = useTransform(progress, [0.6, 0.78], [0, 1]);
  const gridY = useTransform(progress, [0.55, 0.78], [80, 0]);

  // Section progress counter (01 -> 02)
  const progressIndicatorOpacity = useTransform(
    progress,
    [0.05, 0.7, 0.9],
    [1, 1, 0],
  );

  // MOBILE FALLBACK (stacked layout, no sticky scroll)
  if (isMobile) {
    return (
      <section
        id="projects"
        className="projects-stage px-5 py-20"
        aria-labelledby="projects-heading-mobile"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[rgba(25,27,28,0.6)]">
              Projects
            </span>
            <h2
              id="projects-heading-mobile"
              className="mt-4 font-display text-[#191b1c] text-4xl leading-tight"
            >
              Explore What I&rsquo;ve Built
            </h2>
            <p className="mt-3 italic text-[#345c7d] text-xl font-serif">
              Ideas. Design. Code. Experiences.
            </p>
            <div className="mt-5 mx-auto h-px w-20 bg-[#191b1c]/20" />
          </div>
          <BentoGrid
            projects={projectData}
            featured={featured}
            setFeatured={setFeatured}
          />
        </div>
      </section>
    );
  }

  // DESKTOP / TABLET STICKY SCROLL EXPERIENCE
  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative motion-reduce:h-auto"
      style={{ height: "260vh" }}
      aria-labelledby="projects-heading"
    >
      {/* Sticky stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden projects-stage">
        {/* Soft decorative radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.6),transparent_60%)]"
        />

        {/* Stage 1+2: scattered floating cards converging to bento positions */}
        <motion.div
          style={{ opacity: floatingOpacity }}
          className="absolute inset-0 z-20 motion-reduce:hidden"
          aria-hidden="true"
        >
          {projectData.map((project, i) => (
            <FloatingCard
              key={project.id}
              project={project}
              progress={progress}
              from={scatterLayout[i % scatterLayout.length]}
              to={bentoLayout[i % bentoLayout.length]}
              index={i}
            />
          ))}
        </motion.div>

        {/* Top-left editorial breadcrumb */}
        <motion.div
          style={{ opacity: progressIndicatorOpacity }}
          className="absolute top-8 left-8 md:top-12 md:left-12 z-30 flex items-start gap-4 text-[rgba(25,27,28,0.7)]"
        >
          <div className="flex flex-col">
            <span className="font-display text-sm tracking-wider">
              Projects
            </span>
            <div className="mt-2 h-px w-8 bg-current origin-left" />
          </div>
          <span className="text-[10px] tracking-[0.3em] mt-0.5">
            01
          </span>
        </motion.div>

        {/* Centered editorial text */}
        <HeroText opacity={textOpacity} scale={textScale} />

        {/* Stage 4: real interactive bento grid */}
        <motion.div
          style={{ opacity: gridOpacity, y: gridY }}
          className="absolute inset-0 z-30 flex items-center justify-center px-6 md:px-12"
        >
          <div className="w-full max-w-6xl">
            <div className="mb-6 flex items-end justify-between">
              <h2
                id="projects-heading"
                className="font-display text-[#191b1c] text-2xl md:text-3xl"
              >
                Selected Work
              </h2>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[rgba(25,27,28,0.6)]">
                {projectData.length} Projects
              </span>
            </div>
            <BentoGrid
              projects={projectData}
              featured={featured}
              setFeatured={setFeatured}
            />
            <p className="mt-4 text-right text-[10px] tracking-[0.25em] uppercase text-[rgba(25,27,28,0.45)]">
              Click any card to expand
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
