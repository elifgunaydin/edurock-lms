"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function InitScripts() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== "undefined") {
      setTimeout(() => {
        if ((window as any).AOS) {
          (window as any).AOS.init({
            duration: 800,
            once: true,
          });
        }
      }, 100);
    }
  }, [pathname]);

  return null;
}