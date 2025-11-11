import Hero from "../components/Hero";
import Discounts from "../components/Discounts";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/products";

export default function Home() {
  const discounted = products.filter(p => p.originalPrice && p.originalPrice > p.price);
  return (
    <div className="space-y-12">
      <Hero />
      <Discounts products={discounted.slice(0, 8)} />
      <ProductGrid products={products} />
    </div>
  );
}
