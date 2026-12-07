"use client";

import { useState } from "react";
import { PHONE, directions } from "./Chrome";
import Film from "./Film";
import SharedMeal from "./SharedMeal";

const views = [
  { name: "Sharing a meal", image: "shared-meal-1200.webp", caption: "A dining illustration inspired by our booths and the Rasoi menu." },
  { name: "The tables", image: "tables.jpg", caption: "A closer look at the seating inside Rasoi Food Park." },
  { name: "At the table", image: "dining.jpg", caption: "The Rasoi menu on a dining table inside the restaurant." },
  { name: "The park", image: "outdoor-view.jpg", caption: "A view across the outdoor grounds at Rasoi Food Park." },
];
export default function TableTour() {
  const [index, setIndex] = useState(0);
  const view = views[index];
  return <section id="rooms" className="tour wrap" aria-labelledby="tour-title"><div>
    <p className="eyebrow">The space</p><h2 className="display" id="tour-title">Find your<br/>table.</h2>
    <p className="tour-caption" aria-live="polite">{view.caption}</p>
    <div className="tour-tabs" role="group" aria-label="Choose a venue view">{views.map((item,i) =>
      <button key={item.name} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{item.name}</button>)}</div>
      <div className="table-detail" key={view.name}>
        {index === 0 && <><p>Planning a meal together? Call to check seating for your group.</p><a className="pill pill-red" href={"tel:" + PHONE}>Ask about seating</a></>}
        {index === 1 && <><p>Watch the dining scene, then choose what to share.</p><a className="pill pill-red" href="/menu#category-Biryani">Browse biryani</a></>}
        {index === 2 && <><p>Choose a dish or size and send your request to Rasoi.</p><a className="pill pill-red" href="/menu">Browse and order</a></>}
        {index === 3 && <><p>Find the outdoor grounds off NH-12 in Baliadanga.</p><a className="pill pill-red" href={directions}>Get directions</a></>}
      </div>
    </div><figure className="view-frame">{index === 0 ? <SharedMeal/> : index === 1 ? <Film file="/media/table-scenes-loop.mp4" poster="/media/supper-560.webp" label="Animated couple, student and family dining scenes at Rasoi" /> : index === 3 ? <Film file="/media/park-tour-4k.mp4" mobileFile="/media/park-tour-mobile.mp4" poster="/media/outdoor-view.jpg" label={view.caption}/> : <img src={`/media/${view.image}`} alt={view.caption} loading="lazy"/>}
    <figcaption><span>{view.name}</span><span>0{index+1} / 0{views.length}</span></figcaption><a className="venue-photo-link" href="https://www.justdial.com/Malda/Rasoi-Food-Park-Near-Bdo-Office-Baliadanga/9999P3512-3512-220625014751-X4W9_BZDET/photos">More Rasoi photos on Justdial ↗</a></figure></section>;
}









