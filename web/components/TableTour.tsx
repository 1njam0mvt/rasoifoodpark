"use client";

import { useState } from "react";
import { PHONE, directions } from "./Chrome";
import Film from "./Film";
import SharedMeal from "./SharedMeal";

const views = [
  { name: "Sharing a meal", image: "shared-meal-1200.webp", caption: "A dining illustration inspired by our booths and the Rasoi menu." },
  { name: "The tables", image: "tables.jpg", caption: "A closer look at the seating inside Rasoi Food Park." },
  { name: "At the table", image: "momo-table-1200.webp", caption: "Friends sharing momos and noodles at a Rasoi booth." },
  { name: "The park", image: "outdoor-view.jpg", caption: "A view across the outdoor grounds at Rasoi Food Park." },
];
export default function TableTour() {
  const [index, setIndex] = useState(0);
  const view = views[index];
  return <section id="rooms" className="tour wrap" aria-labelledby="tour-title"><div>
    <p className="eyebrow">The space</p><h2 className="display" id="tour-title">Find your <br/>table.</h2>
    <p className="tour-caption" aria-live="polite">{view.caption}</p>
    <div className="tour-tabs" role="group" aria-label="Choose a venue view">{views.map((item,i) =>
      <button key={item.name} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{item.name}</button>)}</div>
      <div className="table-detail" key={view.name}>
        {index === 0 && <><p>Planning a meal together? Call to check seating for your group.</p><a className="pill pill-red" href={"tel:" + PHONE}>Ask about seating</a></>}
        {index === 1 && <><p>See how our booths work for couples, families and groups of friends.</p><a className="pill pill-red" href="/menu#category-Biryani">Browse biryani</a></>}
        {index === 2 && <><p>Start with momos for the table, then browse noodles, curries and biryani.</p><a className="pill pill-red" href="/menu">Browse and order</a></>}
        {index === 3 && <><p>Explore the outdoor seating, or call to check space for your group.</p><a className="pill pill-red" href={directions}>Get directions</a> <a className="pill pill-outline" href={"tel:" + PHONE}>Call Rasoi</a></>}
      </div>
    </div><figure className="view-frame">{index === 0 ? <SharedMeal/> : index === 1 ? <Film file="/media/booth-film.mp4" mobileFile="/media/booth-film-mobile.mp4" poster="/media/window-booth.webp" label="Guests seated in the green booths at Rasoi" /> : index === 3 ? <Film file="/media/park-tour-4k.mp4" mobileFile="/media/park-tour-mobile.mp4" poster="/media/outdoor-view.jpg" label={view.caption}/> : <img src={`/media/${view.image}`} alt={view.caption} loading="lazy"/>}
    <figcaption><span>{view.name}</span><span>0{index+1} / 0{views.length}</span></figcaption><a className="venue-photo-link" href="https://www.justdial.com/Malda/Rasoi-Food-Park-Near-Bdo-Office-Baliadanga/9999P3512-3512-220625014751-X4W9_BZDET/photos">More Rasoi photos on Justdial ↗</a></figure></section>;
}










