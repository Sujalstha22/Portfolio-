"use client";

import { motion } from "framer-motion";
import ProjectCard, { ProjectCardData } from "./ProjectCard";
import { stagger } from "./animations";

interface BentoGridProps {
  projects: ProjectCardData[];
  featured: number;
  setFeatured: (index: number) => void;
}

export default function BentoGrid({
  projects,
  featured,
  setFeatured,
}: BentoGridProps) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[140px] sm:auto-rows-[160px] md:auto-rows-[170px] max-w-5xl mx-auto"
    >
      {projects.map((project, i) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={i}
          featured={i === featured}
          onSelect={() => setFeatured(i === featured ? -1 : i)}
        />
      ))}
    </motion.div>
  );
}
