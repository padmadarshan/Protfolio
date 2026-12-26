"use client";

import { useEffect, useRef, useState } from "react";

export function useAnimationVisibility(rootMargin = "120px") {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const handleVisibility = () => {
      if (document.hidden) {
        setIsVisible(false);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting && !document.hidden);
      },
      { rootMargin, threshold: 0.05 }
    );

    observer.observe(node);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [rootMargin]);

  return { ref, isVisible };
}
