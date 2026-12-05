"use client";

import { useState } from "react";

const photos = [
  { image: "park", caption: "The park grounds" },
  { image: "tables", caption: "Inside the dining room" },
  { image: "dining", caption: "At a Rasoi table" },
  { image: "venue", caption: "The restaurant entrance" },
];

export default function VenueGallery() {
  const [current, setCurrent] = useState(0);
  const move = (step: number) => setCurrent(value => (value + photos.length + step) % photos.length);
  return <section className="venue-gallery" id="gallery" aria-label="Venue photo gallery">
    <div className="photo-deck">{[-1, 0, 1].map(offset => {
      const photo = photos[(current + offset + photos.length) % photos.length];
      return <img className={offset < 0 ? "previous" : offset > 0 ? "next" : "current"} key={photo.image}
        src={`/media/${photo.image}.jpg`} alt={offset ? "" : photo.caption} loading="lazy"/>;
    })}</div>
    <div className="gallery-controls wrap"><p aria-live="polite">{photos[current].caption}</p><div>
      <button type="button" aria-label="Previous photo" onClick={() => move(-1)}>‹</button>
      <button type="button" aria-label="Next photo" onClick={() => move(1)}>›</button></div></div>
  </section>;
}
