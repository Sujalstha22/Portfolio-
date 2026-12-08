"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

const layoutClasses: Record<string, string> = {
  large: "md:col-span-2 md:row-span-2",
  wide: "md:col-span-2 md:row-span-1",
  normal: "md:col-span-1 md:row-span-1",
};

export interface ProjectCardData {
  id: string;
  order?: string;
  slug?: string;
  title: string;
  category: string;
  projectType?: "Internship Project" | "Personal Project";
  status?: string;
  year?: string;
  image: string;
  description: string;
  techTags?: string[];
  tech?: string | string[];
  liveUrl?: string;
  featured?: boolean;
}

interface ProjectCardProps {
  project: ProjectCardData;
  layout?: "large" | "wide" | "normal";
  featured?: boolean;
  index?: number;
  onSelect?: () => void;
}

export default function ProjectCard({
  project,
  layout = "normal",
  featured = false,
  index = 0,
  onSelect,
}: ProjectCardProps) {
  const effectiveLayout = featured ? "large" : layout;
  const techList =
    project.techTags ||
    (Array.isArray(project.tech) ? project.tech : []);
  const href = project.slug ? `/projects/${project.slug}` : "#";
  const isInternship = project.projectType === "Internship Project";

  return (
    <motion.article
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
        delay: Math.min(index * 0.06, 0.24),
      }}
      whileHover={{ y: -6 }}
      onClick={onSelect}
      className={`group relative flex min-h-[430px] flex-col justify-end overflow-hidden rounded-[32px] border border-black/5 bg-white p-6 text-[#191b1c] shadow-sm transition-shadow duration-300 hover:shadow-xl md:min-h-[230px] ${
        layoutClasses[effectiveLayout] || layoutClasses.normal
      }`}
    >
      <img
        src={project.image}
        alt={`${project.title} preview`}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        loading="lazy"
        decoding="async"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#f3f3f1] via-[#f3f3f1]/80 to-[#f3f3f1]/15" />

      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 bg-[#345c7d]/10" />
        <div className="absolute inset-0 rounded-[32px] ring-1 ring-inset ring-[#345c7d]/25" />
      </div>

      {/* Stretched link to the project slug page */}
      <Link
        href={href}
        aria-label={`View ${project.title} project details`}
        className="absolute inset-0 z-10 rounded-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#345c7d] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f3f3f1]"
      />

      <div className="pointer-events-none relative z-20 mb-auto flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {project.projectType && (
            <span
              className={`rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur-sm ${
                isInternship
                  ? "border-[#345c7d]/20 bg-[#345c7d]/15 text-[#23435d]"
                  : "border-black/10 bg-white/80 text-[#4f555b]"
              }`}
            >
              {project.projectType}
            </span>
          )}

          <span className="rounded-full border border-black/5 bg-white/75 px-3 py-1 text-xs font-medium text-[#345c7d] shadow-sm backdrop-blur-sm">
            {project.category}
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.title} live website`}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/10 bg-white/85 px-3.5 text-xs font-medium text-[#191b1c] shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#345c7d]/40 hover:bg-white hover:text-[#345c7d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#345c7d]"
            >
              <span>Live</span>
              <ExternalLink size={13} />
            </a>
          )}

          <span
            aria-hidden="true"
            className="pointer-events-none grid h-10 w-10 place-items-center rounded-full border border-black/5 bg-white/80 text-[#191b1c] shadow-sm backdrop-blur-sm transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-[#191b1c] group-hover:text-white"
          >
            <ArrowUpRight size={18} />
          </span>
        </div>
      </div>

      <div className="pointer-events-none relative z-20 pt-10">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-2xl font-semibold tracking-[-0.03em] text-[#191b1c]">
            {project.title}
          </h3>
          {project.year && (
            <span className="shrink-0 text-xs font-medium text-[#5f6870]">
              {project.year}
            </span>
          )}
        </div>

        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5f6870]">
          {project.description}
        </p>

        {techList.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {techList.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-black/5 bg-white/75 px-3 py-1 text-xs font-medium text-[#666] shadow-sm backdrop-blur-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}
