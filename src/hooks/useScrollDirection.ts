"use client";

import { useEffect, useRef, useState } from "react";

export function useScrollDirection() {
  const [dir, setDir] = useState<"down" | "up">("down");
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    document.documentElement.dataset.scrollDir = "down";
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY.current) < 4) return;
      const next = y > lastY.current ? "down" : "up";
      setDir(next);
      document.documentElement.dataset.scrollDir = next;
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return dir;
}
