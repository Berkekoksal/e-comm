const goals = [
  { key: 'sleep', label: 'Sleep', emoji: '😴' },
  { key: 'energy', label: 'Energy', emoji: '⚡' },
  { key: 'immunity', label: 'Immunity', emoji: '🛡️' },
  { key: 'digestion', label: 'Digestion', emoji: '🧠' },
  { key: 'bones', label: 'Bones', emoji: '🦴' },
  { key: 'skin', label: 'Skin', emoji: '✨' },
];

export default function HealthGoals() {
  return (
    <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6">Shop by health goal</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {goals.map(g => (
            <div key={g.key} className="bg-white rounded-2xl border border-gray-100 p-5 text-center shadow-sm hover:shadow-lg transition">
              <div className="text-3xl mb-2">{g.emoji}</div>
              <div className="font-bold text-gray-900">{g.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
