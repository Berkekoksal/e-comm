export default function BrandsStrip() {
  const brands = [
    { name: 'A.Vogel' },
    { name: 'Weleda' },
    { name: 'Yogi Tea' },
    { name: 'Precision Engineered' },
    { name: 'BEE&YOU' },
    { name: 'Nuud' },
  ];
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6">Recommended brands</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {brands.map(b => (
            <div key={b.name} className="bg-gray-50 border border-gray-100 rounded-xl py-6 text-center font-semibold text-gray-700 hover:text-green-700 hover:bg-green-50 transition">
              {b.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
