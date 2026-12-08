"use client";

import useSceneProgress from "./useSceneProgress";

const dishes = [
  ["curry", "Chicken curry"], ["momos", "Momos"], ["biryani", "Biryani"],
  ["noodles", "Noodles"], ["paneer", "Paneer butter masala"],
  ["cold-coffee", "Cold coffee"], ["cappuccino", "Coffee"], ["sundae", "Ice cream"], ["lollipop", "Chicken lollipop"], ["pan-momo", "Pan-fried momos"],
];

const extraDishes = [
  ["dishes/29", "Fish fingers"], ["dishes/14", "Fries"],
  ["dishes/39", "Brownie"], ["dishes/23", "Fried rice"],
  ["steamed-momo", "Steamed momos"], ["chilli-chicken", "Chilli chicken"],
];

function paint(scene: HTMLElement, progress: number) {
  scene.style.setProperty("--rise", (-progress * 118).toFixed(2) + "svh");
  const amplitude = matchMedia("(prefers-reduced-motion: reduce)").matches ? .32 : 1;
  scene.querySelectorAll<HTMLElement>(".dish-card").forEach((card, i) => {
    const phase = (progress - .5) * Math.PI * 1.7;
    const sign = i % 2 ? 1 : -1;
    const x = amplitude * Math.sin(phase) * sign * Math.min(scene.clientWidth * .24, 240);
    const y = amplitude * Math.sin(phase * 1.4 + i * .6) * Math.min(scene.offsetHeight * .16, 110);
    card.style.setProperty("--slide-x", x + "px");
    card.style.setProperty("--slide-y", y + "px");
    card.style.setProperty("--spin", (progress - .5) * sign * amplitude * 45 + "deg");
  });
}
export default function DishGallery() {
  const stage = useSceneProgress(paint);
  return <section className="dish-stage" id="kitchen" ref={stage} aria-labelledby="kitchen-title"
    onPointerMove={e => {
      if (e.pointerType === "touch" && e.buttons === 0) return;
      const box = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--hand", ((e.clientX - box.left) / box.width - .5) * 100 + "px");
      e.currentTarget.style.setProperty("--tilt", ((e.clientX - box.left) / box.width * 10 - 5) + "deg");
    }} onPointerLeave={e => { e.currentTarget.style.removeProperty("--hand"); e.currentTarget.style.removeProperty("--tilt"); }}>
    <div className="ghost-word" aria-hidden="true">RASOI<br/>FOOD PARK</div>
    <div className="dish-cloud" aria-hidden="true">{dishes.map(([id,name]) =>
      <div className={`dish-card dish-${id}`} key={id}><img src={`/media/${id}.webp`} alt="" loading="lazy" /><span>{name}</span></div>)}
      {extraDishes.map(([id,name]) => <div className="kitchen-extra" key={id}>
        <picture><img src={`/media/${id}.webp`} alt="" loading="lazy"/></picture><span>{name}</span>
      </div>)}</div>
    <div className="story-card"><p className="eyebrow">From the kitchen</p><h2 id="kitchen-title">Around the table.</h2>
    <p>Chicken tikka from the tandoor, biryani by the bowl, and momos to share. Find your favourites on the Rasoi menu.</p>
    <div className="actions"><a className="pill pill-red" href="/menu">Explore the menu</a><a className="pill pill-outline" href="#gallery">See the space</a></div></div>
  </section>;
}




