"use client";

import type { CatalogItem } from "@/lib/catalog";
import { useCart } from "@/components/CartProvider";

export default function ProductCard({ item, tilt = "tilt-left" }: { item: CatalogItem; tilt?: string }) {
  const { addItem } = useCart();
  return (
    <article className={`product-card paper-${item.paper} ${tilt}`}>
      <div className="product-emoji" aria-hidden="true">{item.emoji}</div>
      <p className="eyebrow">{item.category === "thing" ? "Made by Amal" : "Amal can help"}</p>
      <h2>{item.name}</h2>
      <p>{item.description}</p>
      <div className="product-bottom">
        <strong>${item.price}</strong>
        <button className="torn-button" onClick={() => addItem(item)}>Add to bag</button>
      </div>
    </article>
  );
}
