"use client";

import { useRef, useState } from "react";
import SharedMeal from "./SharedMeal";

const photos = [
  { image: "park", caption: "Outdoor seating in the park" },
  { image: "shared-meal", caption: "Sharing a meal · dining illustration" },
  { image: "tables", caption: "Inside the dining room" },
  { image: "dining", caption: "At a Rasoi table" },
  { image: "venue", caption: "The restaurant entrance" },
];

export default function VenueGallery() {
  const rail = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  function move(step: number) {
    const item = rail.current?.children[(current + step + photos.length) % photos.length] as HTMLElement | undefined;
    if (item && rail.current) rail.current.scrollTo({left: item.offsetLeft, behavior: "smooth"});
  }
  return <section className="venue-gallery" id="gallery" aria-label="Venue photo gallery">
    <div className="venue-filmstrip" ref={rail} tabIndex={0} aria-label="Swipe through venue photos"
      onScroll={event => {
        const el = event.currentTarget;
        const items = Array.from(el.children) as HTMLElement[];
        const closest = items.reduce((best, item, i) =>
          Math.abs(item.offsetLeft - el.scrollLeft) < Math.abs(items[best].offsetLeft - el.scrollLeft) ? i : best, 0);
        setCurrent(closest);
      }}>
      {photos.map(photo => <figure key={photo.image}>{photo.image === "shared-meal" ? <SharedMeal/> :
        <img src={`/media/${photo.image}.jpg`} alt={photo.caption} loading="lazy" decoding="async"/>}</figure>)}
    </div>
    <div className="gallery-controls wrap"><p aria-live="polite">{photos[current].caption}</p><div><small>0{current+1} / 0{photos.length}</small>
      <button type="button" aria-label="Previous photo" onClick={() => move(-1)}>‹</button>
      <button type="button" aria-label="Next photo" onClick={() => move(1)}>›</button></div></div>
  </section>;
}
