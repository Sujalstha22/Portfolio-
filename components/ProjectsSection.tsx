"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Button from "@/components/Button";
import {
  DEFAULT_PROJECTS,
  PROJECT_CATEGORIES,
  ProjectCategoryGroup,
} from "@/data/projects";

type CategoryFilter = "All" | ProjectCategoryGroup;

function getStatusTone(status: string): string {
  if (status === "Officially Released" || status === "Completed") {
    return "border-[#345c7d]/30 bg-[#345c7d]/10 text-[#23435d]";
  }
  if (status === "Client-Rejected Concept") {
    return "border-black/15 bg-black/[0.04] text-[#5f6870]";
  }
  return "border-black/15 bg-transparent text-[#4f555b]";
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return DEFAULT_PROJECTS;
    }
    return DEFAULT_PROJECTS.filter(
      (project) => project.categoryGroup === activeCategory,
    );
  }, [activeCategory]);

  function toggleExpanded(id: string) {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <section
      id="projects"
      aria-label="Selected Work"
      className="site-container page-space text-[#191b1c]"
    >
      <div>
        {/* SECTION INTRODUCTION */}
        <header className="border-b border-black/10 pb-8">
          <h1 className="font-display text-[clamp(38px,5.5vw,68px)] leading-[1.02] tracking-[-0.03em] text-[#191b1c]">
            Selected Work
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#191b1c] md:text-lg">
            A collection of websites, interactive experiences and frontend
            applications I&apos;ve designed and developed.
          </p>

          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#5f6870] md:text-base">
            I focus on building responsive, interactive and visually engaging
            web experiences, combining modern frontend technologies with
            thoughtful interface design.
          </p>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-7 flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;

              return (
                <Button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  variant={isSelected ? "primary" : "secondary"}
                  size="sm"
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </Button>
              );
            })}
          </div>
        </header>

        {/* TYPOGRAPHIC PROJECT LIST */}
        <div className="mt-8 space-y-5">
          {filteredProjects.map((project) => {
            const isExpanded = Boolean(expandedIds[project.id]);
            const hasContributions = project.contributions.length > 0;

            return (
              <motion.article
                key={project.id}
                layout="position"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl border border-black/10 bg-[#fafaf8]/70 p-4 transition-colors duration-200 hover:border-black/25 hover:bg-white sm:p-5"
              >
                <div className="grid gap-4 lg:grid-cols-[72px_1fr] lg:gap-8">
                  <div className="text-sm font-medium tracking-[0.08em] text-[#737a80]">
                    {project.number}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h2 className="font-display text-2xl leading-tight tracking-[-0.02em] text-[#191b1c] sm:text-3xl">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="transition-colors hover:text-[#345c7d]"
                          >
                            {project.title}
                          </Link>
                        </h2>

                        <p className="mt-1.5 text-xs text-[#5f6870]">
                          {project.categoryLabel}
                        </p>
                      </div>

                      <span
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium ${getStatusTone(
                          project.status,
                        )}`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#4f555b] md:text-base">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-black/10 px-2.5 py-0.5 text-xs text-[#5f6870]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-black/10 pt-4 text-sm">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleExpanded(project.id)}
                        className="font-medium text-[#191b1c] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#345c7d] hover:decoration-[#345c7d]"
                      >
                        {isExpanded
                          ? "Hide details"
                          : hasContributions
                            ? "Project details & contributions"
                            : "Project details"}
                      </button>

                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-sm text-[#5f6870] transition-colors hover:text-[#191b1c]"
                      >
                        Case study
                      </Link>

                      {project.website && (
                        <a
                          href={project.website}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-[#345c7d] underline decoration-[#345c7d]/40 underline-offset-4 transition-colors hover:text-[#191b1c] hover:decoration-[#191b1c]"
                        >
                          View Project
                        </a>
                      )}
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: 0.25,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 border-t border-black/10 pt-4">
                            {hasContributions ? (
                              <>
                                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5f6870]">
                                  Contributions &amp; Implementation
                                </p>
                                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#4f555b]">
                                  {project.contributions.map((item) => (
                                    <li key={item}>— {item}</li>
                                  ))}
                                </ul>
                              </>
                            ) : (
                              <p className="text-sm leading-relaxed text-[#5f6870]">
                                Detailed modules and technical implementation
                                notes will be added later.
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
