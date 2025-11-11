import Hero from "../components/Hero";
import Discounts from "../components/Discounts";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/products";

export default function Home() {
  const discounted = products.filter(p => p.originalPrice && p.originalPrice > p.price);
  return (
    <div className="space-y-16">
      <Hero />
      <div className="border-t border-gray-100" />
      <Discounts products={discounted.slice(0, 8)} />
      <div className="border-t border-gray-100" />
      <ProductGrid products={products} />
    </div>
  );
}
