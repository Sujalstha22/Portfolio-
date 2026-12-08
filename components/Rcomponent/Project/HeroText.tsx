"use client";

import { motion, MotionValue, Variants } from "framer-motion";

const container: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.15,
    },
  },
};

const item: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

interface HeroTextProps {
  opacity?: MotionValue<number> | number;
  scale?: MotionValue<number> | number;
}

export default function HeroText({ opacity, scale }: HeroTextProps) {
  return (
    <motion.div
      style={{ opacity, scale }}
      variants={container}
      initial="hidden"
      animate="visible"
      className="pointer-events-none relative z-10 flex flex-col items-center text-center px-6"
    >
      <motion.span
        variants={item}
        className="text-[11px] tracking-[0.4em] uppercase text-[rgba(25,27,28,0.6)] font-['Noto_Sans']"
      >
        Projects
      </motion.span>

      <motion.h2
        variants={item}
        className="mt-6 font-display text-[#191b1c] text-4xl sm:text-6xl md:text-7xl leading-[1.05] tracking-tight"
      >
        Explore What I&rsquo;ve Built
      </motion.h2>

      <motion.p
        variants={item}
        className="mt-6 italic text-[#345c7d] text-xl sm:text-2xl md:text-3xl font-serif"
      >
        Ideas. Design. Code. Experiences.
      </motion.p>

      <motion.div variants={item} className="mt-8 h-px w-24 bg-[#191b1c]/20" />

      <motion.div
        variants={item}
        className="mt-8 flex flex-col items-center gap-2 text-[rgba(25,27,28,0.55)]"
      >
        <motion.svg
          width="18"
          height="28"
          viewBox="0 0 18 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="1"
            y="1"
            width="16"
            height="26"
            rx="8"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="9" cy="8" r="1.8" fill="currentColor">
            <animate
              attributeName="cy"
              values="8;16;8"
              dur="1.8s"
              repeatCount="indefinite"
              calcMode="spline"
              keySplines="0.4 0 0.6 1; 0.4 0 0.6 1"
            />
          </circle>
        </motion.svg>
        <span className="text-[10px] tracking-[0.3em] uppercase">
          Scroll to explore
        </span>
      </motion.div>
    </motion.div>
  );
}
