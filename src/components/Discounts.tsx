import type { Product } from "../types/product";
import { Link } from "react-router-dom";

interface DiscountsProps {
  products: Product[];
}

export default function Discounts({ products }: DiscountsProps) {
  if (!products.length) return null;
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900">
              Limited Time <span className="gradient-text">Deals</span>
            </h3>
            <p className="text-gray-600">Save more on our top health picks</p>
          </div>
          <Link to="/shop" className="text-green-700 font-semibold hover:underline">See all</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} className="group bg-white rounded-2xl border border-gray-100 p-4 shadow-sm hover:shadow-lg transition-all card-hover">
              <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden mb-4">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-white bg-red-500 px-2 py-0.5 rounded-full">-{Math.round(((p.originalPrice! - p.price) / p.originalPrice!) * 100)}%</span>
                <span className="text-xs text-green-700 font-semibold">Deal</span>
              </div>
              <h4 className="font-bold text-gray-900 line-clamp-1">{p.name}</h4>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-lg font-extrabold text-gray-900">€{p.price.toFixed(2)}</span>
                <span className="text-sm text-gray-400 line-through">€{p.originalPrice?.toFixed(2)}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
