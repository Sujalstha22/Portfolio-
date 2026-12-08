"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/Button";

const contactLinks = [
  {
    label: "Email",
    value: "sujalstha22@gmail.com",
    href: "mailto:sujalstha22@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sujalstha22",
    href: "https://www.linkedin.com/in/sujalstha22/",
  },
  {
    label: "GitHub",
    value: "github.com/Sujalstha22",
    href: "https://github.com/Sujalstha22",
  },
];

export default function ContactClient() {
  return (
    <div className="min-h-screen bg-[#f3f3f1] text-[#191b1c]">
      <div className="site-container page-space">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-display text-[clamp(40px,6vw,72px)] leading-[1.02] tracking-[-0.03em] text-[#191b1c]">
            Let&apos;s talk about your next interface.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5f6870] md:text-lg">
            Reach out directly via email, LinkedIn, or GitHub.
          </p>
        </motion.div>

        <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              className="group flex items-center justify-between gap-4 py-4 transition-colors"
            >
              <span className="text-sm text-[#5f6870]">{link.label}</span>

              <span className="inline-flex items-center gap-2 text-base font-medium text-[#191b1c] transition-colors group-hover:text-[#345c7d] md:text-lg">
                {link.value}
                <ArrowUpRight
                  size={17}
                  className="text-[#5f6870] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#345c7d]"
                />
              </span>
            </a>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button href="mailto:sujalstha22@gmail.com" variant="primary">
            Email Me
          </Button>

          <Button
            href="/resume%20(2).pdf"
            download="Sujal-Shrestha-Resume.pdf"
            variant="secondary"
          >
            Download Resume
          </Button>
        </div>
      </div>
    </div>
  );
}
