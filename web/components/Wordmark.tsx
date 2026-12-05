"use client";

import { useEffect, useRef } from "react";

export default function Wordmark() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const label = "Rasoi Food Park";
    let points: number[] = [];
    let width = 0, height = 0, spacing = 4, frame = 0, visible = false, disposed = false, last = 0;
    let pointer: number | null = null;
    const gentle = window.matchMedia("(prefers-reduced-motion: reduce)");

    function measure() {
      if (!canvas || !ctx || disposed) return;
      width = Math.round(canvas.clientWidth);
      height = Math.round(canvas.clientHeight);
      if (!width || !height) return;
      const density = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      ctx.setTransform(density, 0, 0, density, 0, 0);
      const mask = document.createElement("canvas");
      mask.width = width; mask.height = height;
      const ink = mask.getContext("2d");
      if (!ink) return;
      ink.font = "100px Anton, Impact, sans-serif";
      const size = Math.min(100 * width * .93 / ink.measureText(label).width, height * .72);
      ink.font = size + "px Anton, Impact, sans-serif";
      ink.textAlign = "center";
      const metrics = ink.measureText(label);
      ink.fillText(label, width / 2, (height + metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2);
      const pixels = ink.getImageData(0, 0, width, height).data;
      spacing = Math.max(2, Math.ceil(width / 240));
      points = [];
      for (let y = 0; y < height; y += spacing) {
        for (let x = 0; x < width; x += spacing) {
          if (pixels[(y * width + x) * 4 + 3] > 110) points.push(x, y);
        }
      }
      canvas.style.opacity = "1";
    }
    function draw(now: number) {
      if (!canvas || !ctx || !visible || document.hidden || disposed) { frame = 0; return; }
      frame = requestAnimationFrame(draw);
      if (now - last < 32) return;
      last = now;
      const t = now * .001;
      const progress = 1 - canvas.getBoundingClientRect().top / innerHeight;
      const center = pointer ?? width * (.5 + .42 * Math.sin(t * .74 + progress * 2));
      const radius = width * .13;
      const strength = gentle.matches ? .32 : 1;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < points.length; i += 2) {
        const x = points[i], y = points[i + 1];
        const dx = (x - center) / radius;
        const influence = Math.exp(-dx * dx * 2);
        const phase = y / height * 5 + t * 2 + dx * 3;
        const px = x + Math.sin(phase) * influence * strength * width * .019;
        const py = y + Math.cos(phase) * influence * strength * height * .08;
        ctx.fillStyle = influence > .5 ? "#963c40" : "#625453";
        ctx.fillRect(px, py, spacing * .62, spacing * .62);
      }
    }
    function resume() {
      if (visible && !document.hidden && !frame && !disposed) frame = requestAnimationFrame(draw);
    }
    const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; resume(); });
    const size = new ResizeObserver(measure);
    const move = (event: PointerEvent) => { pointer = event.clientX - canvas.getBoundingClientRect().left; };
    const leave = () => { pointer = null; };
    size.observe(canvas); view.observe(canvas);
    void document.fonts.ready.then(measure);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointerup", leave);
    canvas.addEventListener("pointercancel", leave);
    document.addEventListener("visibilitychange", resume);
    return () => {
      disposed = true; cancelAnimationFrame(frame); size.disconnect(); view.disconnect();
      canvas.removeEventListener("pointermove", move); canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointerup", leave); canvas.removeEventListener("pointercancel", leave);
      document.removeEventListener("visibilitychange", resume);
    };
  }, []);
  return <div className="type-scene particle-scene" aria-hidden="true"><canvas ref={ref}>Rasoi Food Park</canvas></div>;
}
