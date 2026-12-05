import printedMenu from "./rasoi-menu.json";
import type { MenuSection } from "./menu-types";

// Server-side fetches only: the public site ships no data-fetching JavaScript to the browser.
const API = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export type Category = { id: string; name: string };
export type Item = { id: string; category_id: string; name: string; description: string | null; price_paise: number; is_veg: boolean; is_recommended: boolean };
export type Info = { name: string; address: string | null; opening_hours_text: string | null; welcome_message: string | null; is_open: boolean };

async function get<T>(path: string): Promise<T | null> {
  try {
    const r = await fetch(`${API}/api/v1${path}`, { next: { revalidate: 60 } });
    return r.ok ? ((await r.json()) as T) : null;
  } catch {
    return null; // the page still renders, just without live data
  }
}

export const getInfo = () => get<Info>("/public/restaurant");
export const getCategories = () => get<Category[]>("/public/menu/categories");
export const getMenu = async () => (await get<{ items: Item[] }>("/public/menu?limit=200"))?.items ?? null;

export async function getMenuBook(): Promise<MenuSection[]> {
  const [categories, items] = await Promise.all([getCategories(), getMenu()]);
  if (!Array.isArray(categories) || !Array.isArray(items) || !items.length) return printedMenu;

  const groups = categories.map(({ id, name }) => ({
    name,
    items: items.filter((item) => item.category_id === id).map((item) => ({
      name: item.name,
      price: item.price_paise / 100,
      description: item.description ?? undefined,
      vegetarian: item.is_veg,
    })),
  })).filter((group) => group.items.length);
  return groups.length ? groups : printedMenu;
}

export const rupees = (p: number) => "₹" + (p / 100).toLocaleString("en-IN", { minimumFractionDigits: p % 100 ? 2 : 0, maximumFractionDigits: 2 });
