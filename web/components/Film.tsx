"use client";

import { useEffect, useRef } from "react";

export default function Film({ file, poster, label }: { file: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = false;
    function sync() {
      if (!video) return;
      if (visible && !document.hidden) {
        void video.play().catch(() => {});
      } else video.pause();
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, [file]);
  return <video ref={ref} src={file} poster={poster} muted loop playsInline preload="none" aria-label={label} />;
}
