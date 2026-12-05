export default function SharedMeal({ sizes = "(max-width: 760px) 94vw, 55vw" }: { sizes?: string }) {
  return <img src="/media/shared-meal-1200.webp"
    srcSet="/media/shared-meal-560.webp 560w, /media/shared-meal-1200.webp 1200w"
    sizes={sizes} width="1200" height="800" alt="Illustrated dining scene of friends sharing biryani, curry and naan at a Rasoi booth"
    loading="lazy" decoding="async" />;
}
