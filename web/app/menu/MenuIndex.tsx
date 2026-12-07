"use client";

import { useState } from "react";
import type { MenuEntry, MenuSection } from "@/lib/menu-types";
import { dishImage } from "@/lib/dish-images";
import styles from "./menu.module.css";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

function Dish({ item, category, phone }: { item: MenuEntry; category: string; phone: string }) {
  const [option, setOption] = useState("");
  const image = dishImage(item.name, category);
  const variant = item.variants?.find(value => value.name === option);
  const message = ["Hi Rasoi Food Park, I would like to order:", item.name, variant?.name, variant ? currency.format(variant.price) : item.price === null ? "Please confirm the price." : currency.format(item.price)].filter(Boolean).join(" ");
  const whatsapp = "https://wa.me/" + phone.replace(/\D/g, "") + "?text=" + encodeURIComponent(message);
  return (
    <li className={styles.dish}>{image && <img className={styles.dishPhoto} src={image} alt="" loading="lazy" width="84" height="84"/>}
      <div className={styles.dishLine}>
        <h3>{item.name}</h3>
        {item.price !== null && <span className={styles.price}>{currency.format(item.price)}</span>}
        {item.price === null && !item.variants?.length && <span className={styles.ask}>Ask for price</span>}
      </div>
      {typeof item.vegetarian === "boolean" && (
        <span className={styles.diet}>{item.vegetarian ? "Vegetarian" : "Non-vegetarian"}</span>
      )}
      {item.description && <p className={styles.description}>{item.description}</p>}
      {item.variants && item.variants.length > 0 && (
        <ul className={styles.variants}>
          {item.variants.map((variant) => (
            <li key={variant.name}>{variant.name} <span>{currency.format(variant.price)}</span></li>
          ))}
        </ul>
      )}
      <div className={styles.order}>        {item.variants?.length ? <select aria-label={"Choose an option for " + item.name} value={option} onChange={event => setOption(event.target.value)}>
          <option value="">Choose an option</option>{item.variants.map(value => <option key={value.name} value={value.name}>{value.name} · {currency.format(value.price)}</option>)}
        </select> : null}
        {!item.variants?.length || variant ? <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label={"Order " + item.name + " on WhatsApp"}>Order on WhatsApp ↗</a> : <span>Choose an option to order</span>}
      </div>
    </li>
  );
}

export default function MenuIndex({ sections, phone }: { sections: MenuSection[]; phone: string }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const terms = search.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const visible = sections.filter((section) => !category || section.name === category)
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => {
        const text = [section.name, item.name, item.description, ...(item.variants ?? []).map((v) => v.name)]
          .filter(Boolean).join(" ").toLocaleLowerCase();
        return terms.every((term) => text.includes(term));
      }),
    })).filter((section) => section.items.length > 0);
  const count = visible.reduce((total, section) => total + section.items.length, 0);
  const hasFilters = Boolean(search || category);

  function clear() {
    setSearch("");
    setCategory("");
  }

  return (
    <div className={styles.content}>
      <p className={styles.description}>Food images are illustrative. Send your order in WhatsApp and wait for Rasoi to confirm.</p>
      <div className={styles.tools}>
        <div className={styles.selectWrap}>
          <label htmlFor="menu-category">Category</label>
          <select id="menu-category" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">All categories</option>
            {sections.map((section) => <option key={section.name}>{section.name}</option>)}
          </select>
        </div>
        <label className={styles.search}>
          <span className={styles.lens} aria-hidden="true" />
          <span className="sr-only">Search the menu</span>
          <input type="search" placeholder="Search dishes" value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
      </div>
      <div className={styles.status}>
        <p role="status">{count} {count === 1 ? "dish" : "dishes"}{terms.length > 0 && " found"}</p>
        {hasFilters && <button type="button" onClick={clear}>Clear filters</button>}
      </div>
      {visible.map((section) => (
        <section className={styles.section} id={`category-${section.name}`} key={section.name}>
          <h2>{section.name}</h2>
          <ul className={styles.list}>
            {section.items.map((item, index) => <Dish key={item.name + index} item={item} category={section.name} phone={phone} />)}
          </ul>
        </section>
      ))}
      {!visible.length && <p className={styles.empty}>{hasFilters ? "Try another dish or choose a different category." : "The menu is being updated."}</p>}
    </div>
  );
}



