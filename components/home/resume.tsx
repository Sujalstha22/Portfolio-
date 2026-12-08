import { ArrowRight } from "lucide-react";

const RESUME_PDF_PATH = "/resume%20(2).pdf";

const resumeEntries = [
  {
    label: "Experience",
    title: "Frontend Developer Intern, WebX Nepal Pvt. Ltd.",
    period: "Jul 2026 – Oct 2026",
    detail:
      "Developed responsive websites using React and Next.js, integrated REST APIs, and implemented GSAP and Lenis animations alongside design and development teams.",
  },
  {
    label: "Certification",
    title: "Full Stack MERN Development Certification",
    period: "Mar 2025",
    detail: "N9 Solutions · Kathmandu, Nepal.",
  },
  {
    label: "Education",
    title: "BSc. Computer Science and Information Technology",
    period: "2023 – Present",
    detail:
      "National College of Computer Studies (NCCS), Tribhuvan University.",
  },
];

const resumeTools = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "GSAP",
  "Lenis",
  "TanStack Query",
  "Node.js",
  "MongoDB",
  "Git",
];

export default function Resume() {
  return (
    <section
      id="resume"
      aria-label="Resume"
      className="site-container section-space"
    >
      {/* HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="font-display text-[clamp(36px,5vw,58px)] font-semibold leading-[1.02] tracking-[-0.03em] text-[#191b1c]">
          My résumé
        </h2>

        <p className="max-w-xs text-xs leading-relaxed text-[#5f6870] sm:text-right sm:text-sm">
          The short version: experience, education and tools, on one page.
        </p>
      </div>

      {/* MAIN TWO-COLUMN SPLIT */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[0.84fr_1.16fr] lg:items-stretch">
        {/* LEFT DARK SUMMARY CARD */}
        <div className="flex flex-col justify-between rounded-2xl bg-[#0e0f10] p-7 text-[#f3f3f1] sm:p-9">
          <div>
            <p className="text-xs text-[#9ca3af]">Sujal Shrestha</p>

            <p className="mt-5 text-[clamp(1.5rem,2.5vw,2.15rem)] font-semibold leading-[1.16] tracking-[-0.02em] text-[#f3f3f1]">
              Frontend developer building responsive, interactive, and
              API-integrated web experiences.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={RESUME_PDF_PATH}
                download="Sujal-Shrestha-Resume.pdf"
                className="group inline-flex items-center gap-3 rounded-full bg-[#ef4a23] py-2 pl-5 pr-2 text-sm font-medium text-white transition-colors hover:bg-[#dc3f1a]"
              >
                <span>Download CV</span>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#ef4a23] transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight size={14} />
                </span>
              </a>

              <a
                href={RESUME_PDF_PATH}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-[#f3f3f1] underline decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                View in browser
              </a>
            </div>
          </div>

          <p className="mt-10 text-xs text-[#8e959c]">
            PDF · 1 page · Kathmandu, Nepal
          </p>
        </div>

        {/* RIGHT STRUCTURED TABLE */}
        <div className="flex flex-col justify-between border-t border-black/15">
          {resumeEntries.map((entry) => (
            <div
              key={entry.label}
              className="grid gap-2 border-b border-black/10 py-5 sm:grid-cols-[120px_1fr] sm:gap-6"
            >
              <span className="text-xs font-medium text-[#737a80]">
                {entry.label}
              </span>

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-[#191b1c] sm:text-lg">
                    {entry.title}
                  </h3>
                  <span className="text-xs text-[#737a80]">{entry.period}</span>
                </div>

                <p className="mt-1.5 text-sm leading-relaxed text-[#5f6870]">
                  {entry.detail}
                </p>
              </div>
            </div>
          ))}

          <div className="grid gap-3 border-b border-black/10 py-5 sm:grid-cols-[120px_1fr] sm:items-center sm:gap-6">
            <span className="text-xs font-medium text-[#737a80]">Tools</span>

            <div className="flex flex-wrap gap-2">
              {resumeTools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-black/15 px-3 py-1 text-xs font-medium text-[#4f555b]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
