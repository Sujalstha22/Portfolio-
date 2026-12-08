"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import Button from "@/components/Button";
import { Project } from "@/data/projects";

interface ProjectDetailClientProps {
  project: Project;
  previousProject: Project | null;
  nextProject: Project | null;
}

export default function ProjectDetailClient({
  project,
  previousProject,
  nextProject,
}: ProjectDetailClientProps) {
  const gallery = project.gallery ?? [];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight" && gallery.length > 1) {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % gallery.length,
        );
      } else if (event.key === "ArrowLeft" && gallery.length > 1) {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + gallery.length) % gallery.length,
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, gallery.length]);

  return (
    <div className="min-h-screen bg-[#f3f3f1] text-[#191b1c]">
      <article className="site-container page-space">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#5f6870] transition-colors hover:text-[#191b1c]"
        >
          <ArrowLeft size={15} />
          Back to projects
        </Link>

        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 border-b border-black/10 pb-8"
        >
          <p className="text-xs font-medium text-[#5f6870]">
            Project {project.number} · {project.categoryLabel} ·{" "}
            <span className="text-[#345c7d]">{project.status}</span>
          </p>

          <h1 className="mt-3 font-display text-[clamp(38px,5.5vw,66px)] leading-[1.02] tracking-[-0.03em] text-[#191b1c]">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4f555b] md:text-lg">
            {project.description}
          </p>

          {project.website && (
            <div className="mt-6">
              <Button href={project.website} target="_blank" variant="primary">
                View Project
                <ArrowUpRight size={15} />
              </Button>
            </div>
          )}
        </motion.header>

        <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr]">
          <aside className="lg:sticky lg:top-20 lg:h-fit">
            <dl className="space-y-4">
              <div>
                <dt className="text-xs text-[#737a80]">Project Number</dt>
                <dd className="mt-1 text-sm font-medium text-[#191b1c]">
                  {project.number}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-[#737a80]">Group</dt>
                <dd className="mt-1 text-sm font-medium text-[#191b1c]">
                  {project.categoryGroup}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-[#737a80]">Category</dt>
                <dd className="mt-1 text-sm font-medium text-[#191b1c]">
                  {project.categoryLabel}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-[#737a80]">Status</dt>
                <dd className="mt-1 text-sm font-medium text-[#191b1c]">
                  {project.status}
                </dd>
              </div>

              {project.website && (
                <div>
                  <dt className="text-xs text-[#737a80]">Website</dt>
                  <dd className="mt-1">
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#345c7d] underline decoration-[#345c7d]/40 underline-offset-4 hover:text-[#191b1c]"
                    >
                      View Project
                      <ArrowUpRight size={14} />
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </aside>

          <div className="space-y-8">
            <section className="border-t border-black/10 pt-6 lg:border-t-0 lg:pt-0">
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#191b1c]">
                Contributions &amp; Implementation
              </h2>

              {project.contributions.length > 0 ? (
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#4f555b] md:text-base">
                  {project.contributions.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-[#5f6870] md:text-base">
                  Detailed functionality, modules and technical implementation
                  will be added later.
                </p>
              )}
            </section>

            <section className="border-t border-black/10 pt-6">
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#191b1c]">
                Technologies
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-black/10 px-3 py-1 text-xs font-medium text-[#4f555b]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {gallery.length > 0 && (
              <section
                aria-label="Glimpses of the website"
                className="border-t border-black/10 pt-6"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#191b1c]">
                    Glimpses of the Website
                  </h2>
                  <span className="text-xs text-[#737a80]">
                    {gallery.length}{" "}
                    {gallery.length === 1 ? "screen" : "screens"}
                  </span>
                </div>

                <div
                  className={`mt-4 grid gap-4 ${gallery.length > 1 ? "sm:grid-cols-2" : ""
                    }`}
                >
                  {gallery.map((src, index) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Inspect ${project.title} screenshot ${index + 1}`}
                      className={`group overflow-hidden rounded-xl border border-black/10 bg-[#eaeae6] text-left transition-colors hover:border-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#345c7d] ${index === 0 && gallery.length === 3
                          ? "sm:col-span-2"
                          : ""
                        }`}
                    >
                      <img
                        src={src}
                        alt={`${project.title} website glimpse ${index + 1}`}
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        <nav
          aria-label="Project navigation"
          className="mt-12 grid gap-6 border-t border-black/10 pt-8 sm:grid-cols-2"
        >
          {previousProject && (
            <Link
              href={`/projects/${previousProject.slug}`}
              className="group block py-2"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[#5f6870]">
                <ArrowLeft size={14} />
                Previous Project
              </span>
              <p className="mt-2 text-lg font-semibold text-[#191b1c] transition-colors group-hover:text-[#345c7d]">
                {previousProject.number} — {previousProject.title}
              </p>
            </Link>
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group block py-2 sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[#5f6870]">
                Next Project
                <ArrowRight size={14} />
              </span>
              <p className="mt-2 text-lg font-semibold text-[#191b1c] transition-colors group-hover:text-[#345c7d]">
                {nextProject.number} — {nextProject.title}
              </p>
            </Link>
          )}
        </nav>
      </article>

      <AnimatePresence>
        {activeIndex !== null && gallery[activeIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} screenshot preview`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#191b1c]/90 p-4 sm:p-8"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              <div className="mb-3 flex items-center justify-between text-xs text-[#d4d4d8]">
                <span>
                  {project.title} — {activeIndex + 1} / {gallery.length}
                </span>

                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close preview"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#191b1c]"
                >
                  Close
                  <X size={14} />
                </button>
              </div>

              <img
                src={gallery[activeIndex]}
                alt={`${project.title} full screenshot ${activeIndex + 1}`}
                className="max-h-[80vh] w-full rounded-xl border border-white/15 bg-[#0f1011] object-contain"
              />

              {gallery.length > 1 && (
                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + gallery.length) % gallery.length,
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#191b1c]"
                  >
                    <ArrowLeft size={14} />
                    Previous
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % gallery.length)
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#191b1c]"
                  >
                    Next
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
