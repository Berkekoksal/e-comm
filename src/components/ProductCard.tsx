import type { Product } from '../types/product';
import { Star, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link to={`/product/${product.id}`} className="block">
      <div className="card-hover bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100">
        {/* Image Container */}
        <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
          {product.badge && (
            <div className="absolute top-3 left-3 z-10">
              <span className={`px-3 py-1.5 text-xs font-bold rounded-full shadow-lg badge-pulse ${
                product.badge === 'Bestseller' 
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white' 
                  : product.badge === 'Sale'
                  ? 'bg-gradient-to-r from-red-500 to-red-600 text-white'
                  : product.badge === 'New'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                  : 'bg-gradient-to-r from-purple-500 to-purple-600 text-white'
              }`}>
                {product.badge}
              </span>
            </div>
          )}
          {discountPercentage > 0 && (
            <div className="absolute top-3 right-3 z-10">
              <span className="bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1.5 text-xs font-bold rounded-full shadow-lg animate-pulse">
                -{discountPercentage}%
              </span>
            </div>
          )}
          <div className="relative w-full h-full">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <p className="text-xs font-semibold text-green-600 mb-2 uppercase tracking-wide">{product.category}</p>
          <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 min-h-[3rem] text-lg group-hover:text-green-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2 min-h-[2.5rem] leading-relaxed">
            {product.description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 transition-all ${
                    i < Math.floor(product.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-medium text-gray-600">
              {product.rating} <span className="text-gray-400">({product.reviews})</span>
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-5">
            <span className="text-2xl font-extrabold text-gray-900">€{product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through font-medium">
                €{product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <div className="btn-primary w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl font-bold hover:from-green-700 hover:to-emerald-700 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-[1.02] duration-300">
            <ShoppingCart className="w-5 h-5" />
            <span>View Details</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

