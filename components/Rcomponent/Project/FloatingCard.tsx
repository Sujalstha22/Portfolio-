"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { easeSmooth } from "./animations";
import { BentoProjectItem } from "./projectData";

interface FloatingCardProps {
  project: BentoProjectItem;
  progress: MotionValue<number>;
  from: { x: number; y: number; rotate: number; scale: number };
  to: { x: number; y: number; rotate: number; scale: number };
  index: number;
}

export default function FloatingCard({
  project,
  progress,
  from,
  to,
  index,
}: FloatingCardProps) {
  const x = useTransform(progress, [0, 1], [from.x, to.x]);
  const y = useTransform(progress, [0, 1], [from.y, to.y]);
  const rotate = useTransform(progress, [0, 1], [from.rotate, to.rotate]);
  const scale = useTransform(progress, [0, 1], [from.scale, to.scale]);

  // Fade in early, hold, then fade out as bento forms
  const opacity = useTransform(progress, [0, 0.05, 0.7, 0.88], [0, 1, 1, 0]);

  return (
    <motion.div
      style={{ x, y, rotate, scale, opacity }}
      transition={{ ease: easeSmooth, duration: 0.2 }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[42vw] sm:w-[26vw] md:w-[17vw] lg:w-[15vw] max-w-[240px] aspect-[3/4] will-change-transform"
      aria-hidden="true"
    >
      <div className="relative h-full w-full overflow-hidden rounded-xl shadow-[0_25px_65px_-20px_rgba(25,27,28,0.45)] ring-1 ring-black/5 bg-[#f3f3f1]">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/65 via-black/25 to-transparent">
          <p className="font-display text-white text-sm sm:text-base leading-tight">
            {project.title}
          </p>
          <p className="text-[10px] tracking-[0.2em] uppercase text-white/75 mt-1 font-sans">
            {String(index + 1).padStart(2, "0")} · {project.category}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
