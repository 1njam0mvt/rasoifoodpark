"use client";
import { useRef, useState } from "react";
import Photo from "./Photo";

const CAPTIONS = ["Tandoor naans, straight from the clay oven", "Slow-cooked curries and fresh breads", "Biryani, sealed and served hot", "Sizzling starters for the table", "Chai, lassi and cold drinks", "Desserts to finish"];

export default function GalleryStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const step = (d: number) => { const el = ref.current; if (el) el.scrollBy({ left: d * (el.firstElementChild as HTMLElement).offsetWidth * 1.05, behavior: "auto" }); };
  const onScroll = () => { const el = ref.current; if (!el) return; const w = (el.firstElementChild as HTMLElement).offsetWidth * 1.05; setI(Math.min(CAPTIONS.length - 1, Math.round(el.scrollLeft / w))); };
  return (
    <div className="gal">
      <div className="gal-side">
        <p className="count" aria-live="polite">{String(i + 1).padStart(2, "0")} / {String(CAPTIONS.length).padStart(2, "0")}</p>
        <p className="cap">{CAPTIONS[i]}</p>
        <div className="arrows">
          <button type="button" className="round" aria-label="Previous photo" onClick={() => step(-1)}>‹</button>
          <button type="button" className="round" aria-label="Next photo" onClick={() => step(1)}>›</button>
        </div>
      </div>
      <div className="snap" ref={ref} onScroll={onScroll} tabIndex={0} aria-label="Photo gallery, scroll sideways">
        {CAPTIONS.map((c, n) => <Photo key={c} src={`/images/gallery/${n + 1}.jpg`} label={c} tone={n} className="gcard" />)}
      </div>
    </div>
  );
}
