"use client";

import { motion, Variants } from "framer-motion";
import SoftAurora from "@/components/SoftAurora/SoftAurora";
import DecryptedText from "@/components/DecryptedText/DecryptedText";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggeredContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export default function Hero() {
  return (
    <section
      aria-label="Hero section"
      className="relative overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <SoftAurora
          speed={0.6}
          scale={1.5}
          brightness={1}
          color1="#092d6a"
          color2="#120101"
          noiseFrequency={2.5}
          noiseAmplitude={1}
          bandHeight={0.5}
          bandSpread={1}
          octaveDecay={0.13}
          layerOffset={0}
          colorSpeed={1}
          enableMouseInteraction
          mouseInfluence={0.15}
        />
      </div>

      <motion.div
        className="site-container relative z-10 grid min-h-[calc(100vh-3.5rem)] items-center gap-8 pb-8 pt-20 lg:grid-cols-[1.2fr_0.8fr]"
        initial="hidden"
        animate="visible"
        variants={staggeredContainer}
      >
        <div className="max-w-2xl">
          <motion.h1
            className="font-display text-[clamp(44px,8vw,88px)] font-semibold leading-[0.96] tracking-[-0.02em] text-[#191b1c]"
            variants={fadeUp}
          >
            <DecryptedText
              text="Frontend Developer"
              speed={150}
              animateOn="view"
              maxIterations={20}
              characters="ABCD1234!?"
              parentClassName="all-letters"
              encryptedClassName="encrypted"
            />
          </motion.h1>

          <motion.p
            className="mt-4 font-serif text-[clamp(22px,3.2vw,36px)] italic leading-[1.15] text-[#5f6870]"
            variants={fadeUp}
          >
            Crafting thoughtful interfaces
          </motion.p>

          <motion.p
            className="mt-6 max-w-xl text-base leading-relaxed text-[#4f555b] md:text-lg"
            variants={fadeUp}
          >
            I&apos;m Sujal Stha — I design and build modern, responsive web
            experiences focused on UI clarity, restrained motion, and dependable
            frontend engineering.
          </motion.p>
        </div>

        <motion.div
          variants={fadeUp}
          className="hidden justify-self-end lg:block"
        >
          <img
            src="/H.png"
            alt="Portrait of Sujal Stha"
            className="h-[460px] w-[340px] rounded-xl border border-black/10 object-cover object-top"
            loading="eager"
            decoding="async"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
