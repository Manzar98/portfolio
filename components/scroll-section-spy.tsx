"use client";

import { useEffect, useRef } from "react";

export function useScrollState() {
  const scrolledRef = useRef(false);
  const activeSectionRef = useRef("hero");

  useEffect(() => {
    const ids = ["contact", "blog", "reviews", "about", "work", "services", "hero"];

    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 60;
      if (atBottom) {
        activeSectionRef.current = "contact";
        return;
      }
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 130) {
          activeSectionRef.current = id;
          return;
        }
      }
    };

    const onScroll = () => {
      scrolledRef.current = window.scrollY > 20;
      update();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { scrolledRef, activeSectionRef };
}
