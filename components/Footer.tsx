"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

const siteLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Articles", href: "/articles" },
  { label: "Contact", href: "/contact" },
];

const serviceItems = [
  "UI Engineering",
  "Frontend Development",
  "E-commerce",
  "Motion & GSAP",
  "Responsive Systems",
];

const followLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sujalstha22/",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/Sujalstha22",
    external: true,
  },
  {
    label: "Resume",
    href: "/resume%20(2).pdf",
    download: "Sujal-Shrestha-Resume.pdf",
  },
];

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Footer() {
  const pathname = usePathname() || "/";

  return (
    <footer className="overflow-hidden bg-[#0c0d0e] pt-12 text-[#f3f3f1]">
      <div className="site-container">
        <div className="grid gap-10 pb-12 lg:grid-cols-[1.35fr_1fr] lg:items-start">
          {/* LEFT: SAY HELLO & EMAIL CTA */}
          <div>
            <p className="text-xs text-[#9ca3af]">Say hello</p>

            <a
              href="mailto:sujalstha22@gmail.com"
              className="group mt-3 inline-flex flex-wrap items-center gap-3.5 text-[clamp(1.65rem,3.6vw,2.75rem)] font-semibold leading-none tracking-[-0.03em] text-[#f3f3f1] transition-colors hover:text-white"
            >
              <span>sujalstha22@gmail.com</span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ef4a23] text-white transition-transform duration-200 group-hover:translate-x-1">
                <ArrowRight size={18} />
              </span>
            </a>


          </div>

          {/* RIGHT: SITE, SERVICES, FOLLOW */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="text-xs text-[#8e959c]">Site</p>
              <ul className="mt-4 space-y-2.5 text-sm font-medium">
                {siteLinks.map((link) => {
                  const active = isRouteActive(pathname, link.href);

                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`transition-colors ${active
                          ? "text-[#ef4a23] underline decoration-[#ef4a23] underline-offset-4"
                          : "text-[#f3f3f1] hover:text-[#ef4a23]"
                          }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <p className="text-xs text-[#8e959c]">Services</p>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#f3f3f1]">
                {serviceItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs text-[#8e959c]">Follow</p>
              <ul className="mt-4 space-y-2.5 text-sm font-medium">
                {followLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer" : undefined}
                      download={link.download}
                      className="text-[#f3f3f1] transition-colors hover:text-[#ef4a23]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/15" />

        {/* OVERSIZED NAME WORDMARK */}
        <div className="pt-4">
          <p
            aria-hidden="true"
            className="-mb-[0.14em] text-center select-none text-[clamp(5.25rem,20vw,9.5rem)] text-[#f3f3f1]"
          >
            Sujal Stha
          </p>
        </div>
      </div>
    </footer>
  );
}
