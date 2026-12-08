"use client";

import { useRef, useCallback } from "react";
import useSceneProgress from "./useSceneProgress";
import type { MenuSection } from "@/lib/menu-types";

import { featuredPhotos, dishImage } from "@/lib/dish-images";

function scrollDish(el: HTMLDivElement, direction: number) {
  const card = el.firstElementChild as HTMLElement | null;
  if (!card) return;
  const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap);
  el.scrollTo({ left: (Math.round(el.scrollLeft / step) + direction) * step, behavior: "smooth" });
}

export default function MenuPreview({ sections }: { sections: MenuSection[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const travel = useRef(0);
  const previous = useRef<number | null>(null);
  const followPage = useCallback((section: HTMLElement, progress: number) => {
    const last = previous.current;
    previous.current = progress;
    const el = rail.current;
    if (!el || last === null || progress < .28 || progress > .76 || el.contains(document.activeElement)) return;
    const delta = (progress - last) * (innerHeight + section.offsetHeight);
    if (Math.abs(delta) >= innerHeight / 2) return;
    travel.current += delta;
    if (Math.abs(travel.current) >= 160) {
      scrollDish(el, Math.sign(travel.current));
      travel.current = 0;
    }
  }, []);
  const scene = useSceneProgress(followPage);
  const ranks = Object.keys(featuredPhotos);
  const order = (name: string) => featuredPhotos[name] ? ranks.indexOf(name) : ranks.length;
  const dishes = sections.flatMap(section => section.items.map(item => ({ section: section.name, item })))
    .sort((a,b) => order(a.item.name) - order(b.item.name));
  function advance(direction: number) {
    const el = rail.current;
    if (el) scrollDish(el, direction);
  }
  if (!dishes.length) return null;
  return <section ref={scene} className="preview wrap" aria-labelledby="menu-heading"><div>
    <p className="eyebrow">The menu</p><h2 className="display" id="menu-heading">Curries <br/>&amp; biryani.</h2>
    <a href="/menu" className="pill pill-red">View full menu ↗</a></div>
    <div className="menu-carousel"><div className="menu-rail" ref={rail} tabIndex={0} aria-label="Browse dishes horizontally"
      onKeyDown={e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); advance(e.key === "ArrowRight" ? 1 : -1); } }}>
      {dishes.map(({section,item},i) => {
        const image = dishImage(item.name, section);
        const prices = item.variants?.map(option => option.price) ?? [];
        return <a key={section + i} className="dish-link" href={`/menu#category-${encodeURIComponent(section)}`}>
          <div className={image ? "dish-art" : "menu-paper"}>{image ? <img src={image} alt="" loading="lazy"/> : <strong>{item.name}</strong>}</div>
          <small>{section}</small>{image && <h3>{item.name}</h3>}
          <span>{item.price !== null ? `₹${item.price}` : prices.length ? `From ₹${Math.min(...prices)}` : "Ask for price"}</span>
        </a>;
      })}</div>
      <div className="rail-controls"><button type="button" onClick={() => advance(-1)} aria-label="Previous dishes">←</button><button type="button" onClick={() => advance(1)} aria-label="Next dishes">→</button></div>
    </div></section>;
}




