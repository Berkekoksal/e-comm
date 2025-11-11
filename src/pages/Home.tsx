import PromoBar from "../components/PromoBar";
import DealsHero from "../components/DealsHero";
import Discounts from "../components/Discounts";
import GoalsGrid from "../components/GoalsGrid";
import BrandsStrip from "../components/BrandsStrip";
import AppBanner from "../components/AppBanner";
import Newsletter from "../components/Newsletter";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/products";

export default function Home() {
  const discounted = products.filter(p => p.originalPrice && p.originalPrice > p.price);
  return (
    <div className="space-y-16">
      <PromoBar />
      <DealsHero />
      <Discounts products={discounted.slice(0, 8)} />
      <GoalsGrid />
      <BrandsStrip />
      <AppBanner />
      <Newsletter />
      <ProductGrid products={products} />
    </div>
  );
}
