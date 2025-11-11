import { Link } from "react-router-dom";

const goals = [
  { key: 'Sleep', emoji: '😴', path: '/shop' },
  { key: 'Energy', emoji: '⚡', path: '/shop' },
  { key: 'Stress', emoji: '🧘', path: '/shop' },
  { key: 'Immunity', emoji: '🛡️', path: '/shop' },
  { key: 'Digestion', emoji: '🥦', path: '/shop' },
  { key: 'Beauty', emoji: '💅', path: '/shop' },
  { key: 'Bones', emoji: '🦴', path: '/shop' },
  { key: 'Heart', emoji: '❤️', path: '/shop' },
];

export default function GoalsGrid() {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6">Shop by health goal</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {goals.map(g => (
            <Link key={g.key} to={g.path} className="group bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-lg transition-all flex items-center gap-3">
              <span className="text-2xl">{g.emoji}</span>
              <span className="font-semibold text-gray-800 group-hover:text-green-700">{g.key}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
