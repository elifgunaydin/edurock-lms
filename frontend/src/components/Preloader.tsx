"use client";

import { useState, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function Preloader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    setIsMounted(true);

    const timer1 = setTimeout(() => {
      setIsLoading(false);
    }, 600);

    const timer2 = setTimeout(() => {
      setIsMounted(false);
    }, 1300);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [pathname, searchParams]);

  if (!isMounted) return null;

  return (
    <div
      className={`preloader flex fixed top-0 left-0 w-full h-screen items-center justify-center z-xxl bg-whiteColor transition-all duration-700 ${
        isLoading ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
    >
      <div className="relative flex items-center justify-center w-90px h-90px">
        <div className="absolute top-0 left-0 w-full h-full border-5px border-t-blue border-r-blue border-b-blue-light border-l-blue-light rounded-full animate-spin-infinit"></div>
        <img
          src="/assets/images/pre.png"
          alt="Preloader"
          className="relative z-10 h-10 w-10 block object-contain"
        />
      </div>
    </div>
  );
}