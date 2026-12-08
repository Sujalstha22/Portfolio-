"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SoftAurora from "@/components/SoftAurora/SoftAurora";
import "./Preloader.css";

interface PreloaderProps {
  onComplete?: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [expand, setExpand] = useState(false);
  const [hideText, setHideText] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let value = 0;

    const timer = setInterval(() => {
      value += Math.random() * 4 + 2;

      if (value >= 100) {
        value = 100;
        clearInterval(timer);
        setProgress(100);

        // Fade text
        setTimeout(() => {
          setHideText(true);
        }, 250);

        // Expand aurora
        setTimeout(() => {
          setExpand(true);
        }, 700);

        // Finish
        setTimeout(() => {
          setVisible(false);
          if (onComplete) {
            onComplete();
          }
        }, 2000);
      } else {
        setProgress(Math.floor(value));
      }
    }, 70);

    return () => clearInterval(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="preloader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Background */}
        <motion.div
          className="aurora-wrapper"
          animate={
            expand
              ? {
                  scale: 12,
                  opacity: 1,
                  filter: "blur(70px)",
                  borderRadius: "0%",
                }
              : {
                  scale: [1, 1.05, 0.98, 1.08, 1],
                  opacity: [0.55, 0.75, 0.6, 0.8, 0.65],
                  filter: "blur(28px)",
                }
          }
          transition={
            expand
              ? {
                  duration: 1.6,
                  ease: [0.22, 1, 0.36, 1],
                }
              : {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <SoftAurora
            color1="#092d6a"
            color2="#120101"
            brightness={1.25}
            scale={1.8}
            speed={0.45}
            enableMouseInteraction={false}
          />
        </motion.div>

        {/* Text */}
        <motion.div
          className="loader-content"
          animate={
            hideText
              ? {
                  opacity: 0,
                  y: -40,
                }
              : {
                  opacity: 1,
                  y: 0,
                }
          }
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* Title */}
          <motion.h1
            className="loader-title"
            initial="hidden"
            animate="visible"
          >
            {"PORTFOLIO".split("").map((letter, index) => (
              <motion.span
                key={index}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 20,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                  },
                }}
                transition={{
                  delay: index * 0.06,
                  duration: 0.45,
                }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="loader-subtitle"
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            LOADING EXPERIENCE
          </motion.p>

          {/* Percentage */}
          <motion.div
            className="loader-progress"
            key={progress}
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
          >
            {progress}%
          </motion.div>

          {/* Progress line */}
          <div className="progress-track">
            <motion.div
              className="progress-fill"
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                ease: "easeOut",
                duration: 0.3,
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
