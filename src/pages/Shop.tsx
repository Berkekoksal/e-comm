import ProductGrid from "../components/ProductGrid";
import { products } from "../data/products";

export default function Shop() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Shop</h1>
        <p className="text-gray-600">All our health & wellness products</p>
      </div>
      <ProductGrid products={products} />
    </div>
  );
}
