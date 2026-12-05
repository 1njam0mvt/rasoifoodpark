"use client";

import { useRef, useCallback } from "react";
import useSceneProgress from "./useSceneProgress";
import type { MenuSection } from "@/lib/menu-types";

const photos: Record<string, string> = {
  "Chicken Biryani": "biryani", "Chicken Curry": "curry", "Paneer Butter Masala": "paneer",
  "Chicken Steamed Momo": "momos", "Hakka Noodles": "noodles", "Pasta in White Sauce": "pasta",
  "Yellow Dal Tadka": "dal", "Mixed Vegetable Raita": "raita", "Green Salad": "salad",
  "Chilli Paneer": "chilli-paneer", "Chilli Chicken": "chilli-chicken", "Chocolate Ice Cream": "ice-cream", "Coffee": "coffee",
};

export default function MenuPreview({ sections }: { sections: MenuSection[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const previous = useRef<number | null>(null);
  const followPage = useCallback((section: HTMLElement, progress: number) => {
    const last = previous.current;
    previous.current = progress;
    const el = rail.current;
    if (!el || last === null || progress < .28 || progress > .76 || el.contains(document.activeElement)) return;
    const delta = (progress - last) * (innerHeight + section.offsetHeight);
    if (Math.abs(delta) < innerHeight / 2) el.scrollLeft += delta * 1.15;
  }, []);
  const scene = useSceneProgress(followPage);
  const ranks = Object.keys(photos);
  const order = (name: string) => photos[name] ? ranks.indexOf(name) : ranks.length;
  const dishes = sections.flatMap(section => section.items.map(item => ({ section: section.name, item })))
    .sort((a,b) => order(a.item.name) - order(b.item.name));
  function advance(direction: number) {
    const el = rail.current;
    if (el) el.scrollBy({ left: direction * (el.firstElementChild?.getBoundingClientRect().width || el.clientWidth) + direction * 14, behavior: "smooth" });
  }
  if (!dishes.length) return null;
  return <section ref={scene} className="preview wrap" aria-labelledby="menu-heading"><div>
    <p className="eyebrow">The menu</p><h2 className="display" id="menu-heading">Curries<br/>&amp; biryani.</h2>
    <a href="/menu" className="pill pill-red">View full menu ↗</a></div>
    <div className="menu-carousel"><div className="menu-rail" ref={rail} tabIndex={0} aria-label="Browse dishes horizontally"
      onKeyDown={e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); advance(e.key === "ArrowRight" ? 1 : -1); } }}>
      {dishes.map(({section,item},i) => {
        const image = photos[item.name];
        const prices = item.variants?.map(option => option.price) ?? [];
        return <a key={section + i} className="dish-link" href={`/menu#category-${encodeURIComponent(section)}`}>
          <div className={image ? "dish-art" : "menu-paper"}>{image ? <img src={`/media/${image}.webp`} alt="" loading="lazy"/> : <strong>{item.name}</strong>}</div>
          <small>{section}</small>{image && <h3>{item.name}</h3>}
          <span>{item.price !== null ? `₹${item.price}` : prices.length ? `From ₹${Math.min(...prices)}` : "Ask for price"}</span>
        </a>;
      })}</div>
      <div className="rail-controls"><button type="button" onClick={() => advance(-1)} aria-label="Previous dishes">←</button><button type="button" onClick={() => advance(1)} aria-label="Next dishes">→</button></div>
    </div></section>;
}


