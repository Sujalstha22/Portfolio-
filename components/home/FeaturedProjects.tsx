"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Button from "@/components/Button";
import { FEATURED_PROJECTS, Project } from "@/data/projects";

interface StackedProjectCardProps {
  project: Project;
  index: number;
  total: number;
}

function StackedProjectCard({
  project,
  index,
  total,
}: StackedProjectCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDark = index % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const targetScale = 1 - (total - 1 - index) * 0.025;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const counter = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <div
      ref={containerRef}
      className="lg:sticky"
      style={{
        top: `${72 + index * 12}px`,
      }}
    >
      <motion.article
        style={{ scale }}
        className={`grid origin-top overflow-hidden rounded-2xl border transition-colors lg:min-h-[470px] lg:grid-cols-[0.88fr_1.12fr] ${
          isDark
            ? "border-white/10 bg-[#141516] text-[#f3f3f1]"
            : "border-black/10 bg-[#fafaf8] text-[#191b1c]"
        }`}
      >
        <div className="flex flex-col justify-between p-5 sm:p-6 lg:p-8">
          <div
            className={`flex items-center justify-between gap-4 text-xs ${
              isDark ? "text-[#9ca3af]" : "text-[#5f6870]"
            }`}
          >
            <span>{counter}</span>
            <span>{project.status}</span>
          </div>

          <div className="my-7 lg:my-8">
            <h3 className="font-display text-3xl leading-[1.06] tracking-[-0.02em] sm:text-4xl lg:text-[42px]">
              {project.title}
            </h3>

            <p
              className={`mt-2 text-xs ${
                isDark ? "text-[#a1a1aa]" : "text-[#5f6870]"
              }`}
            >
              {project.categoryLabel}
            </p>

            <p
              className={`mt-4 line-clamp-3 text-sm leading-relaxed ${
                isDark ? "text-[#d4d4d8]" : "text-[#4f555b]"
              }`}
            >
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className={`rounded-md border px-2.5 py-1 text-xs ${
                    isDark
                      ? "border-white/15 text-[#d4d4d8]"
                      : "border-black/10 text-[#4f555b]"
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div
            className={`flex flex-wrap items-end justify-between gap-4 border-t pt-5 ${
              isDark ? "border-white/10" : "border-black/10"
            }`}
          >
            {project.featuredHighlight ? (
              <div>
                <p className="font-display text-3xl leading-none tracking-[-0.02em]">
                  {project.featuredHighlight.value}
                </p>
                <p
                  className={`mt-1 text-xs ${
                    isDark ? "text-[#a1a1aa]" : "text-[#5f6870]"
                  }`}
                >
                  {project.featuredHighlight.label}
                </p>
              </div>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-3">
              {project.website && (
                <a
                  href={project.website}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                    isDark
                      ? "text-[#d4d4d8] hover:text-white"
                      : "text-[#5f6870] hover:text-[#191b1c]"
                  }`}
                >
                  Live
                  <ArrowUpRight size={13} />
                </a>
              )}

              <Button
                href={`/projects/${project.slug}`}
                variant={isDark ? "inverted" : "primary"}
                size="sm"
              >
                View case study
                <ArrowRight size={14} />
              </Button>
            </div>
          </div>
        </div>

        <div
          className={`relative min-h-[240px] overflow-hidden sm:min-h-[320px] lg:min-h-full ${
            isDark ? "bg-[#0c0d0e]" : "bg-[#eaeae6]"
          }`}
        >
          {project.mockupVideo ? (
            <video
              src={project.mockupVideo}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            project.featuredImage && (
              <img
                src={project.featuredImage}
                alt={`${project.title} preview`}
                className="h-full w-full object-cover object-top"
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            )
          )}
        </div>
      </motion.article>
    </div>
  );
}

export default function FeaturedProjects() {
  return (
    <section
      aria-label="Featured projects"
      className="site-container section-space"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-3xl tracking-[-0.02em] text-[#191b1c] md:text-4xl">
          Featured Projects
        </h2>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#345c7d] transition-colors hover:text-[#191b1c]"
        >
          All projects
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="mt-6 space-y-6 pb-4 lg:space-y-8">
        {FEATURED_PROJECTS.map((project, index) => (
          <StackedProjectCard
            key={project.id}
            project={project}
            index={index}
            total={FEATURED_PROJECTS.length}
          />
        ))}
      </div>
    </section>
  );
}
