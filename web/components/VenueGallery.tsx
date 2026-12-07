"use client";

import { useRef, useState } from "react";
import SharedMeal from "./SharedMeal";

const photos = [
  { image: "park", caption: "Outdoor seating in the park" },
  { image: "momo-table", caption: "Momos with friends · dining illustration" },
  { image: "tables", caption: "Inside the dining room" },
  { image: "window-booth", caption: "Lunch by the window" },
  { image: "group-lunch", caption: "A meal together in the green booths" },
  { image: "park-side", caption: "A table overlooking the park" },
  { image: "table-service", caption: "Table service at lunchtime" },
  { image: "booth-aisle", caption: "Across the dining room" },
  { image: "window-row", caption: "The window-side booths" },
  { image: "dining-floor", caption: "A view from the aisle" },
];

export default function VenueGallery() {
  const rail = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  function move(step: number) {
    const item = rail.current?.children[(current + step + photos.length) % photos.length] as HTMLElement | undefined;
    if (item && rail.current) rail.current.scrollTo({left: item.offsetLeft * (rail.current.scrollWidth - rail.current.clientWidth) / (rail.current.lastElementChild as HTMLElement).offsetLeft, behavior: "smooth"});
  }
  return <section className="venue-gallery" id="gallery" aria-label="Venue photo gallery">
    <div className="venue-filmstrip" ref={rail} tabIndex={0} aria-label="Swipe through venue photos"
      onScroll={event => {
        const el = event.currentTarget;
        const items = Array.from(el.children) as HTMLElement[];
        const position = el.scrollLeft * items[items.length - 1].offsetLeft / Math.max(1, el.scrollWidth - el.clientWidth);
        const closest = items.reduce((best, item, i) =>
          Math.abs(item.offsetLeft - position) < Math.abs(items[best].offsetLeft - position) ? i : best, 0);
        setCurrent(closest);
      }}>
      {photos.map(photo => <figure key={photo.image}>{photo.image === "momo-table" ? <SharedMeal scene="momo-table"/> :
        <img src={`/media/${photo.image}.${["park", "tables"].includes(photo.image) ? "jpg" : "webp"}`} alt={photo.caption} loading="lazy" decoding="async"/>}</figure>)}
    </div>
    <div className="gallery-controls wrap"><p aria-live="polite">{photos[current].caption}</p><div><small>{String(current+1).padStart(2,"0")} / {photos.length}</small>
      <button type="button" aria-label="Previous photo" onClick={() => move(-1)}>‹</button>
      <button type="button" aria-label="Next photo" onClick={() => move(1)}>›</button></div></div>
  </section>;
}


