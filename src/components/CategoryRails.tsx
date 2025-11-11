import { Link } from "react-router-dom";

const categories = [
  { key: 'vitamins', label: 'Vitamins', emoji: '💊' },
  { key: 'minerals', label: 'Minerals', emoji: '🧪' },
  { key: 'herbs', label: 'Herbs', emoji: '🌿' },
  { key: 'beauty', label: 'Beauty', emoji: '💄' },
  { key: 'tea', label: 'Tea', emoji: '🍵' },
  { key: 'honey', label: 'Honey', emoji: '🍯' },
];

export default function CategoryRails() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-extrabold text-gray-900">Shop by category</h3>
          <Link to="/shop" className="text-green-700 font-semibold hover:underline">All categories</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(c => (
            <Link key={c.key} to={`/shop?cat=${c.key}`} className="group bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-lg transition">
              <div className="text-3xl mb-3">{c.emoji}</div>
              <div className="font-bold text-gray-900 group-hover:text-green-700">{c.label}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
