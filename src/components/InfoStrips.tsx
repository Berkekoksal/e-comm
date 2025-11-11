export default function InfoStrips() {
  const items = [
    { label: 'Free shipping from €30', emoji: '🚚' },
    { label: 'Order before 18:00, shipped tomorrow', emoji: '⏱️' },
    { label: 'Pick up in store', emoji: '🏬' },
    { label: 'Save with myCard', emoji: '💳' },
  ];
  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map(i => (
            <div key={i.label} className="bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-2xl p-4 text-center shadow-sm">
              <div className="text-xl mb-1">{i.emoji}</div>
              <div className="text-sm font-semibold text-gray-800">{i.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
