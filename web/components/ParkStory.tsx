"use client";

import Film from "./Film";
import { useEffect, useRef } from "react";

export default function ParkStory() {
  const scene = useRef<HTMLElement>(null);
  const headline = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let frame = 0;
    function position() {
      frame = 0;
      if (!scene.current || !headline.current) return;
      const rect = scene.current.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - innerHeight)));
      const distance = Math.max(0, headline.current.offsetWidth - rect.width * .86);
      scene.current.style.setProperty("--story-x", `${-progress * distance}px`);
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(position); };
    const size = new ResizeObserver(queue);
    if (headline.current) size.observe(headline.current);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    position();
    return () => { cancelAnimationFrame(frame); size.disconnect(); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, []);
  return <section className="park-story" ref={scene}><div className="park-spread">
    <Film file="/media/park-tour-4k.mp4" mobileFile="/media/park-tour-mobile.mp4" poster="/media/park.jpg" label="A pan across the palm trees and outdoor seating at Rasoi Food Park"/>
    <h2 className="display"><span ref={headline}>The park at Baliadanga</span></h2>
    <p>Open-air seating at Rasoi Food Park on NH-12, Kaliachak.</p>
  </div></section>;
}


