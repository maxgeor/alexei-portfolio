"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ui } from "@/data/content";
import { useLanguage } from "@/components/LanguageProvider";

export function HomePageLink() {
  const { lang } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    const prefetchWorks = () => {
      router.prefetch("/works");
    };

    if (document.readyState === "complete") {
      prefetchWorks();
      return;
    }

    window.addEventListener("load", prefetchWorks);
    return () => window.removeEventListener("load", prefetchWorks);
  }, [router]);

  return (
    <Link
      href="/works"
      prefetch={false}
      className="absolute inset-0 z-10"
      aria-label={ui.works[lang]}
    />
  );
}
