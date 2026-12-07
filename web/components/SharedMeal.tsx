const captions = {
  "shared-meal": "Dining illustration of friends sharing biryani and naan at a Rasoi booth",
  "family-lunch": "Dining illustration of a family sharing lunch at Rasoi",
  "momo-table": "Dining illustration of friends enjoying momos and noodles",
};

export default function SharedMeal({ scene = "shared-meal", sizes = "(max-width: 760px) 94vw, 55vw" }: {
  scene?: keyof typeof captions;
  sizes?: string;
}) {
  return <img className="shared-meal-image" src={`/media/${scene}-1200.webp`}
    srcSet={`/media/${scene}-560.webp 560w, /media/${scene}-1200.webp 1200w`}
    sizes={sizes} width="1200" height="800" alt={captions[scene]} loading="lazy" decoding="async" />;
}

