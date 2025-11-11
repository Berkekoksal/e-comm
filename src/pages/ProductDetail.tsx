import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { ShoppingCart, Star } from "lucide-react";

export default function ProductDetail() {
  const { id } = useParams();
  const productId = Number(id);
  const product = products.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-gray-600">Product not found.</p>
        <Link to="/" className="text-green-700 font-semibold hover:underline">Go back home</Link>
      </div>
    );
  }

  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid lg:grid-cols-2 gap-10">
        <div className="bg-white rounded-2xl shadow-lg p-4">
          <div className="aspect-square rounded-xl overflow-hidden bg-gray-50">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="space-y-5">
          <div>
            <p className="text-sm text-green-700 font-semibold uppercase tracking-wide">{product.category}</p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">{product.name}</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
              ))}
            </div>
            <span className="text-sm text-gray-600">{product.rating} ({product.reviews} reviews)</span>
          </div>

          <p className="text-gray-700 leading-relaxed">{product.description}</p>

          <div className="flex items-end gap-3">
            <span className="text-3xl font-extrabold text-gray-900">€{product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <>
                <span className="text-base text-gray-400 line-through">€{product.originalPrice.toFixed(2)}</span>
                <span className="text-sm font-bold text-red-600">-{discount}%</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-4 pt-2">
            <button className="btn-primary bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
            <Link to="/shop" className="text-green-700 font-semibold hover:underline">Explore more</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
