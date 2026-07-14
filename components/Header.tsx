"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";

const links = [
  ["/about", "About"],
  ["/shop", "Things"],
  ["/services", "Services"],
  ["/contact", "Contact"]
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <Link href="/" className="logo" aria-label="The Amal Shop home">
        <span className="logo-star">★</span>
        <span>The Amal Shop</span>
      </Link>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-nav">
        {open ? "Close" : "Menu"}
      </button>
      <nav id="main-nav" className={open ? "nav open" : "nav"}>
        {links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link href="/cart" className="cart-link" onClick={() => setOpen(false)}>Bag ({itemCount})</Link>
      </nav>
    </header>
  );
}
