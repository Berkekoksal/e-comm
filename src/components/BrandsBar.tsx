export default function BrandsBar() {
  const brands = ['A.Vogel', 'Weleda', 'Yogi Tea', 'Precision Engineered', 'BEE&YOU', 'Nuud'];
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-extrabold text-gray-900 mb-6">Featured brands</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {brands.map(b => (
            <div key={b} className="bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-2xl p-5 text-center shadow-sm hover:shadow-lg transition font-bold text-gray-800">
              {b}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
