"use client";

import { useEffect, useRef } from "react";

// Zero when the scene enters at the bottom, one when it leaves at the top.
export default function useSceneProgress<T extends HTMLElement>(paint: (scene: T, progress: number) => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;
    let frame = 0;
    function update() {
      frame = 0;
      if (!scene) return;
      const bounds = scene.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > innerHeight) return;
      paint(scene, (innerHeight - bounds.top) / (innerHeight + bounds.height));
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(queue);
    observer.observe(scene);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    update();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, [paint]);
  return ref;
}

