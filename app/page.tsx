import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { catalog } from "@/lib/catalog";

export default function Home() {
  return (
    <>
      <section className="hero scribble-bg">
        <div className="hero-copy">
          <p className="tape-label">A tiny shop with very big ideas</p>
          <h1>Things made by <span>Amal.</span></h1>
          <p className="hero-text">Colorful treasures, funny little drawings, and helpful services dreamed up by a creative five-year-old—with a grown-up handling every order.</p>
          <div className="hero-actions">
            <Link className="torn-button large" href="/shop">See the things</Link>
            <Link className="pencil-link" href="/about">Meet Amal →</Link>
          </div>
        </div>
        <div className="hero-collage" aria-label="A playful collage of craft shapes">
          <div className="shape flower">✿</div>
          <div className="shape rainbow">🌈</div>
          <div className="shape sun">☀</div>
          <div className="shape heart">♥</div>
          <div className="shape note">made<br/>with<br/>joy!</div>
        </div>
      </section>

      <section className="intro-strip">
        <span>handmade</span><span>•</span><span>kid-powered</span><span>•</span><span>grown-up supervised</span><span>•</span><span>one of a kind</span>
      </section>

      <section className="featured section-pad">
        <div className="section-heading uneven-heading">
          <p className="eyebrow">Fresh from the art table</p>
          <h2>Little things with personality.</h2>
        </div>
        <div className="broken-layout">
          <ProductCard item={catalog[0]} tilt="tilt-left" />
          <ProductCard item={catalog[1]} tilt="tilt-right raised" />
          <ProductCard item={catalog[3]} tilt="tilt-left lower" />
        </div>
        <Link className="pencil-link centered" href="/shop">See everything in the shop →</Link>
      </section>

      <section className="parent-note section-pad">
        <div className="paper-note tilt-left">
          <p className="eyebrow">A note for grown-ups</p>
          <h2>Amal creates. Her parent runs the shop.</h2>
          <p>All messages, payments, shipping, scheduling, and customer communication are managed by an adult. Amal gets the fun part: making things and learning how ideas become a business.</p>
        </div>
        <div className="doodle-arrow" aria-hidden="true">↗</div>
      </section>
    </>
  );
}
