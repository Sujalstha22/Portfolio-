"use client";

import { useEffect, useState, useSyncExternalStore, ReactNode } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader/Preloader";

interface ClientLayoutProps {
  children: ReactNode;
}

const subscribeNoop = () => () => {};

export default function ClientLayout({ children }: ClientLayoutProps) {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const pathname = usePathname();

  const hasVisited = useSyncExternalStore(
    subscribeNoop,
    () => sessionStorage.getItem("portfolio_preloader_seen") === "true",
    () => false,
  );

  const loading = !hasVisited && !preloaderDone;

  const handlePreloaderComplete = () => {
    sessionStorage.setItem("portfolio_preloader_seen", "true");
    setPreloaderDone(true);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname]);

  return (
    <>
      {loading ? (
        <Preloader onComplete={handlePreloaderComplete} />
      ) : null}
      <Navbar />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  );
}
