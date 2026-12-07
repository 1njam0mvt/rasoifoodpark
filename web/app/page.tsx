import { ADDRESS, Footer, Header, PHONE, directions, locationPin, justdial } from "@/components/Chrome";
import ParkStory from "@/components/ParkStory";
import DishGallery from "@/components/DishGallery";
import Film from "@/components/Film";
import Wordmark from "@/components/Wordmark";

import TableTour from "@/components/TableTour";
import VenueGallery from "@/components/VenueGallery";
import MenuPreview from "@/components/MenuPreview";
import { getInfo, getMenuBook } from "@/lib/api";

import { pageMetadata, siteOrigin } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/", "Rasoi Food Park | Family Restaurant in Kaliachak, Malda",
  "Explore Rasoi Food Park in Baliadanga on NH-12. Browse biryani, tandoor and Chinese dishes, see the seating, and call for home delivery.");

const diningScenes = ["family-four", "supper-1200", "student-table", "shared-meal-1200", "family-lunch-1200", "momo-table-1200"];
// The repeated opening frame makes the return from the sixth scene seamless.
const diningFrames = [...diningScenes, diningScenes[0]];

export const revalidate = 60;

export default async function Home() {
  const [info, sections, origin] = await Promise.all([getInfo(), getMenuBook(), siteOrigin()]);
  const restaurant = {
    "@context": "https://schema.org", "@type": "Restaurant", "@id": origin + "/#restaurant",
    name: "Rasoi Food Park", url: origin + "/", hasMenu: origin + "/menu", telephone: PHONE,
    image: origin + "/media/park.jpg", logo: origin + "/icons/rasoi-logo.webp", servesCuisine: ["Indian", "Chinese"], hasMap: directions, geo: { "@type": "GeoCoordinates", ...locationPin },
    address: info?.address || { "@type": "PostalAddress", streetAddress: "Baliadanga, NH-12", addressLocality: "Kaliachak, Malda", addressRegion: "West Bengal", addressCountry: "IN" },
  };
  return <>
    <a className="skip" href="#main">Skip to content</a><Header/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurant).replace(/</g, "\\u003c") }} />
    <main id="main">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <Film priority file="/media/arrival.mp4" mobileFile="/media/arrival-mobile.mp4" poster="/media/arrival.webp" label="The Rasoi storefront and three dining scenes" />
        <div className="hero-shade" />
        <div className="hero-in wrap"><div className="hero-copy">
          <h1 className="display" id="hero-title">Rasoi Food Park</h1>
          <p className="hero-sub">Indian &amp; Chinese kitchen · Family restaurant</p>
          <p className="hero-address">{info?.address || ADDRESS}</p>
          <div className="actions"><a className="pill pill-red" href="/menu">Explore the menu <span aria-hidden="true">↗</span></a><a className="pill glass" href={`tel:${PHONE}`}>Call Rasoi</a><a className="pill glass" href="#rooms">See the tables <span aria-hidden="true">↓</span></a></div>
        </div><a className="scroll-link" href="#kitchen" aria-label="Scroll to the kitchen gallery">↓</a></div>
      </section>
      <DishGallery/>
      <ParkStory/><div className="wave-break" aria-hidden="true"/>
      <VenueGallery/><MenuPreview sections={sections}/><TableTour/>
      <section className="menu-invite"><p className="eyebrow">Rasoi Food Park</p><h2 className="display">Fresh from the tandoor.<br/>Biryani by the bowl.<br/><em>Made to share.</em></h2><a className="pill pill-red" href="/menu">Open the full menu <span aria-hidden="true">↗</span></a><Wordmark/></section>
      <figure className="room-portrait wrap"><div className="dining-sequence" role="img" aria-label="Families, a couple and students sharing meals at Rasoi-style booths">
        <div className="dining-track">{diningFrames.map((file, index) =>
          <img key={index} src={`/media/${file}.webp`} alt="" width="1536" height="1024" loading="lazy" decoding="async"/>
        )}</div>
      </div><figcaption><p className="eyebrow">Inside Rasoi</p><h2 className="display">A seat in the<br/>dining room.</h2></figcaption></figure>
      <section id="visit" className="visit wrap"><img src="/media/visit-front.webp" alt="Front entrance of Rasoi Food Park in Baliadanga" loading="lazy"/><div>
        <p className="eyebrow">Visit Rasoi</p><h2 className="display">Come by.<br/>Order ahead.</h2>
        <dl><div><dt>Find us</dt><dd>{info?.address || ADDRESS}</dd></div>{info?.opening_hours_text && <div><dt>Hours</dt><dd>{info.opening_hours_text}</dd></div>}
        <div><dt>Home delivery</dt><dd><a href={`tel:${PHONE}`}>{PHONE === "+919775901111" ? "+91 97759 01111" : PHONE}</a></dd></div></dl>
        <div className="actions"><a className="pill pill-red" href={directions}>Directions on Google Maps ↗</a><a className="pill pill-outline" href={`tel:${PHONE}`}>Call Rasoi</a><a className="pill pill-outline" href="#reviews">Guest reviews ↓</a></div>
      </div></section>
      <section className="guest-review wrap" id="reviews" aria-labelledby="reviews-title">
        <div><p className="eyebrow">Guest reviews</p><h2 id="reviews-title" className="display">At Rasoi.</h2></div>
        <div><blockquote>“The food presentation is great, the food is very tasty, and the service is fantastic.”</blockquote>
        <p>Farhana Afrin · 16 April 2024 · Justdial</p><a className="pill pill-outline" href={justdial}>Read reviews on Justdial ↗</a></div>
      </section>
      <p className="closing-name" aria-hidden="true">Rasoi Food Park</p>
    </main><Footer info={info}/>
  </>;
}










