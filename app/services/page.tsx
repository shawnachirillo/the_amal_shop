import ProductCard from "@/components/ProductCard";
import { catalog } from "@/lib/catalog";

export default function ServicesPage() {
  const services = catalog.filter((item) => item.category === "service");
  return (
    <section className="page-shell">
      <div className="page-title paper-blue tilt-left">
        <p className="eyebrow">Creative help</p>
        <h1>Services by Amal.</h1>
        <p>Playful, age-appropriate services for family, friends, and local community—with a parent present and managing every detail.</p>
      </div>
      <div className="catalog-scatter two-up">
        {services.map((item, index) => <ProductCard key={item.id} item={item} tilt={index % 2 ? "tilt-right" : "tilt-left"} />)}
      </div>
      <div className="safety-card paper-pink">
        <h2>Important</h2>
        <p>Services should only be offered to people you know or through a parent-managed local arrangement. Do not publish Amal’s school, routine, location, or direct contact information.</p>
      </div>
    </section>
  );
}
