import ProductCard from "@/components/ProductCard";
import { catalog } from "@/lib/catalog";

export default function ShopPage() {
  const items = catalog.filter((item) => item.category === "thing");
  return (
    <section className="page-shell">
      <div className="page-title paper-yellow tilt-right">
        <p className="eyebrow">The shop</p>
        <h1>Things Amal makes.</h1>
        <p>Small batches, handmade details, and no two pieces exactly alike.</p>
      </div>
      <div className="catalog-scatter">
        {items.map((item, index) => <ProductCard key={item.id} item={item} tilt={index % 2 ? "tilt-right" : "tilt-left"} />)}
      </div>
    </section>
  );
}
