export default function AppBanner() {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold mb-2">Shop with 20% extra advantage in our app</h3>
            <p className="text-white/90">The best of nature in our handy app — download now and save more.</p>
          </div>
          <div className="flex gap-3">
            <button className="bg-white text-green-700 font-bold px-6 py-3 rounded-xl hover:bg-gray-100">App Store</button>
            <button className="bg-white text-green-700 font-bold px-6 py-3 rounded-xl hover:bg-gray-100">Google Play</button>
          </div>
        </div>
      </div>
    </section>
  );
}
