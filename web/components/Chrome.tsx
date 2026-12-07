import type { Info } from "@/lib/api";


export const PHONE = process.env.NEXT_PUBLIC_RESTAURANT_PHONE || "+919775901111";
export const ADDRESS = "Baliadanga, NH-12, Kaliachak, Malda";
export const locationPin = { latitude: 24.874807357788086, longitude: 88.033935546875 };
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${locationPin.latitude},${locationPin.longitude}`;
export const justdial = "https://www.justdial.com/Malda/Rasoi-Food-Park-Near-Bdo-Office-Baliadanga/9999P3512-3512-220625014751-X4W9_BZDET";
export function Header() {
  return <header className="top"><div className="top-in">
    <a className="brand" href="/#top" aria-label="Rasoi Food Park, home"><img className="brand-lockup" src="/icons/rasoi-header.webp" width="116" height="46" alt=""/><span className="brand-name">Rasoi Food Park</span></a>
    <nav aria-label="Main" className="links"><a href="/menu">Menu</a><a href="/#gallery">Gallery</a><a href="/#rooms">The tables</a><a href="/#visit">Visit</a></nav>
    <a className="pill pill-red sm" href={process.env.NEXT_PUBLIC_CUSTOMER_URL || `tel:${PHONE}`}>{process.env.NEXT_PUBLIC_CUSTOMER_URL ? "Order online" : "Call to order"} <span aria-hidden="true">↗</span></a>
  </div></header>;
}

export function Footer({ info }: { info: Info | null }) {
  return <footer className="foot"><div className="wrap footer-in">
    <span>© {new Date().getFullYear()} Rasoi Food Park</span>
    <nav aria-label="Footer"><a href="/menu">Menu</a><a href={directions}>Directions ↗</a><a href="#main">Back to top ↑</a></nav>
  </div></footer>;
}




