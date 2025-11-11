export default function Newsletter() {
  return (
    <section className="py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-3xl font-extrabold text-gray-900 mb-3">Sign up for 10% off</h3>
        <p className="text-gray-600 mb-6">Get exclusive offers and health tips delivered to your inbox.</p>
        <form className="flex flex-col sm:flex-row gap-3 justify-center">
          <input type="email" placeholder="Your email" className="w-full sm:w-96 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-600" />
          <button type="submit" className="btn-primary bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-bold">Subscribe</button>
        </form>
      </div>
    </section>
  );
}
