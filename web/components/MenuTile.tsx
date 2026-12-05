import Photo from "./Photo";
import { rupees, type Item } from "@/lib/api";

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function MenuTile({ item, category, n }: { item: Item; category: string; n: number }) {
  return (
    <article className="tile">
      <Photo src={`/images/menu/${slug(item.name)}.jpg`} label={item.name} tone={n} className="tile-ph" />
      <div className="tile-body">
        <span className="tag"><i className={`vm${item.is_veg ? "" : " nv"}`} role="img" aria-label={item.is_veg ? "Vegetarian" : "Non-vegetarian"} />{category}</span>
        <h3>{item.name}</h3>
        <p className="price">{rupees(item.price_paise)}</p>
      </div>
    </article>
  );
}
