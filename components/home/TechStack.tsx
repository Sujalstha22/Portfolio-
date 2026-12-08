"use client";

import LogoLoop from "@/components/LogoLoop/LogoLoop";
import {
  SiReact,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTailwindcss,
  SiBootstrap,
  SiRedux,
  SiVite,
  SiGit,
  SiGithub,
  SiFigma,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiTypescript,
} from "react-icons/si";

const techLogos = [
  {
    node: <SiHtml5 />,
    title: "HTML5",
    href: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  },
  {
    node: <SiCss />,
    title: "CSS3",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },
  {
    node: <SiJavascript />,
    title: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    node: <SiTypescript />,
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
  },
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiRedux />, title: "Redux", href: "https://redux.js.org" },
  {
    node: <SiTailwindcss />,
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
  },
  {
    node: <SiBootstrap />,
    title: "Bootstrap",
    href: "https://getbootstrap.com",
  },
  { node: <SiVite />, title: "Vite", href: "https://vitejs.dev" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com" },
  { node: <SiGithub />, title: "GitHub", href: "https://github.com" },
  { node: <SiFigma />, title: "Figma", href: "https://figma.com" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiExpress />, title: "Express.js", href: "https://expressjs.com" },
  { node: <SiMongodb />, title: "MongoDB", href: "https://mongodb.com" },
];

export default function TechStack() {
  return (
    <section
      aria-label="Tech stack"
      className="site-container section-space"
    >
      <h2 className="font-display text-center text-3xl tracking-[-0.02em] text-[#191b1c] md:text-4xl">
        Tech Stack
      </h2>

      <div className="relative mt-6 overflow-hidden py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f3f3f1] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f3f3f1] to-transparent sm:w-24"
        />

        <LogoLoop
          logos={techLogos.map((tech) => ({
            ...tech,
            node: (
              <div className="flex items-center gap-2.5 px-3 py-1 text-[#191b1c]">
                <span className="text-xl text-[#345c7d]">{tech.node}</span>
                <span className="text-sm font-medium">{tech.title}</span>
              </div>
            ),
          }))}
          speed={75}
          direction="left"
          logoHeight={40}
          gap={32}
          hoverSpeed={0}
          scaleOnHover={false}
          ariaLabel="Technologies I work with"
        />
      </div>


    </section>
  );
}
