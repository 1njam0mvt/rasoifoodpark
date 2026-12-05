"use client";
import useSceneProgress from "./useSceneProgress";

function paint(scene: HTMLDivElement, progress: number) {
  const amplitude = matchMedia("(prefers-reduced-motion: reduce)").matches ? .3 : 1;
  const letters = scene.querySelectorAll<HTMLElement>(".mark-letter");
  letters.forEach((letter, i) => {
    const phase = progress * Math.PI * 2 - i * .31;
    letter.style.transform = `translateY(${amplitude * Math.sin(phase) * .17}em) rotateY(${amplitude * Math.cos(phase) * 30}deg)`;
  });
}
export default function Wordmark() {
  const ref = useSceneProgress(paint);
  return <div className="type-scene" ref={ref} aria-hidden="true"><div className="mark-line">
    {Array.from("Rasoi Food Park", (letter, i) => <b key={i} className="mark-letter" data-letter={letter}>{letter === " " ? "\u00a0" : letter}</b>)}
  </div></div>;
}


