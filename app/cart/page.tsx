"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function CartPage() {
  const { lines, subtotal, addItem, removeItem, clearCart } = useCart();
  return (
    <section className="page-shell cart-page">
      <div className="page-title paper-purple tilt-left">
        <p className="eyebrow">Your bag</p>
        <h1>Good picks.</h1>
        <p>A grown-up will confirm availability, shipping, and the final total.</p>
      </div>
      {lines.length === 0 ? (
        <div className="empty-cart paper-note">
          <h2>Your bag is empty.</h2>
          <p>There are cheerful little things waiting in the shop.</p>
          <Link href="/shop" className="torn-button">Go shopping</Link>
        </div>
      ) : (
        <div className="cart-board">
          {lines.map((line) => (
            <div className={`cart-line paper-${line.paper}`} key={line.id}>
              <span className="cart-emoji">{line.emoji}</span>
              <div><strong>{line.name}</strong><br/><small>${line.price} each</small></div>
              <div className="quantity-controls">
                <button onClick={() => removeItem(line.id)} aria-label={`Remove one ${line.name}`}>−</button>
                <span>{line.quantity}</span>
                <button onClick={() => addItem(line)} aria-label={`Add one ${line.name}`}>+</button>
              </div>
              <strong>${line.price * line.quantity}</strong>
            </div>
          ))}
          <div className="cart-total"><span>Subtotal</span><strong>${subtotal}</strong></div>
          <div className="cart-actions">
            <button className="pencil-link button-link" onClick={clearCart}>Clear bag</button>
            <a className="torn-button large" href={`mailto:YOUR-EMAIL@example.com?subject=Amal Shop Order Request&body=Hello! I would like to order:%0D%0A${encodeURIComponent(lines.map((line) => `${line.quantity} x ${line.name}`).join("\n"))}%0D%0A%0D%0ASubtotal: $${subtotal}`}>Request this order</a>
          </div>
          <p className="form-note">This starter uses an email order request instead of live checkout. Add Stripe or Shopify only through the parent’s verified adult account.</p>
        </div>
      )}
    </section>
  );
}
