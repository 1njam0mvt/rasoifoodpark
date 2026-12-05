"use client";

import { useEffect, useRef } from "react";

export default function Film({ file, mobileFile, poster, label }: { file: string; mobileFile?: string; poster: string; label: string }) {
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
  }, [file, mobileFile]);
  return <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-label={label}>
    {mobileFile && <source media="(max-width: 760px) and (orientation: portrait)" src={mobileFile} type="video/mp4"/>}
    <source src={file} type="video/mp4"/>
  </video>;
}

