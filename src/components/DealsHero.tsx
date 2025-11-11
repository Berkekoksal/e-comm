import { Link } from "react-router-dom";

export default function DealsHero() {
  return (
    <section className="relative py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <div>
            <div className="inline-flex items-center gap-2 mb-3 px-3 py-1.5 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
              Singles' Day deals
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Save up to <span className="gradient-text">60%</span>
            </h2>
            <p className="text-gray-600 mt-4 mb-6 max-w-lg">
              Discover best-value vitamins, minerals, herbs and more. Limited time offers!
            </p>
            <div className="flex gap-3">
              <Link to="/shop" className="btn-primary bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl">
                Shop now
              </Link>
              <Link to="/about" className="px-8 py-3 rounded-xl font-bold border border-gray-200 text-gray-800 hover:bg-gray-50">
                Learn more
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
              <span className="text-7xl">🏷️</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

