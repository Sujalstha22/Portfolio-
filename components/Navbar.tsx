"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Button from "@/components/Button";

interface NavLinkItem {
  label: string;
  href: string;
}

const navLinks: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Articles", href: "/articles" },
  { label: "Contact", href: "/contact" },
];

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);

  const pathname = usePathname() || "/";
  const menuOpen = openPath === pathname;

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 16);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-black/10 bg-[#f3f3f1]/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="site-container flex h-14 items-center justify-between"
      >
        <Link
          href="/"
          className="text-sm font-semibold tracking-[0.18em] text-[#191b1c] transition-colors hover:text-[#345c7d]"
        >
          SUJAL STHA
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = isRouteActive(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 text-sm transition-colors ${
                  isActive
                    ? "font-medium text-[#191b1c]"
                    : "text-[#5f6870] hover:text-[#191b1c]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#191b1c]"
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <Button
          type="button"
          variant="secondary"
          size="icon"
          aria-label={menuOpen ? "Close mobile menu" : "Open mobile menu"}
          aria-expanded={menuOpen}
          onClick={() =>
            setOpenPath((current) => (current === pathname ? null : pathname))
          }
          className="border-black/10 md:hidden"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </Button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="border-b border-black/10 bg-[#f3f3f1] px-[var(--page-px)] py-3 md:hidden"
          >
            <div className="grid gap-1">
              {navLinks.map((link) => {
                const isActive = isRouteActive(pathname, link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setOpenPath(null)}
                    className={`rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      isActive
                        ? "bg-black/[0.06] font-medium text-[#191b1c]"
                        : "text-[#5f6870] hover:bg-black/[0.04] hover:text-[#191b1c]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
