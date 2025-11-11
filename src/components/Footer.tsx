export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="md:col-span-1">
            <h3 className="text-white text-2xl font-extrabold mb-4 gradient-text">NatureShop</h3>
            <p className="text-sm mb-6 leading-relaxed text-gray-400">
              Your trusted source for natural health and wellness products. Quality you can trust.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110">
                <span className="text-sm">f</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110">
                <span className="text-sm">📷</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110">
                <span className="text-sm">🐦</span>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Shop</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-0.5 bg-green-400 transition-all duration-200"></span>
                All Products
              </a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-0.5 bg-green-400 transition-all duration-200"></span>
                Vitamins
              </a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-0.5 bg-green-400 transition-all duration-200"></span>
                Herbs
              </a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-0.5 bg-green-400 transition-all duration-200"></span>
                Supplements
              </a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-0.5 bg-green-400 transition-all duration-200"></span>
                Beauty
              </a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Customer Service</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-0.5 bg-green-400 transition-all duration-200"></span>
                Contact Us
              </a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-0.5 bg-green-400 transition-all duration-200"></span>
                Shipping Info
              </a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-0.5 bg-green-400 transition-all duration-200"></span>
                Returns
              </a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-0.5 bg-green-400 transition-all duration-200"></span>
                FAQ
              </a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-0.5 bg-green-400 transition-all duration-200"></span>
                Track Order
              </a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-0.5 bg-green-400 transition-all duration-200"></span>
                Privacy Policy
              </a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-0.5 bg-green-400 transition-all duration-200"></span>
                Terms of Service
              </a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-0.5 bg-green-400 transition-all duration-200"></span>
                Cookie Policy
              </a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-0.5 bg-green-400 transition-all duration-200"></span>
                Disclaimer
              </a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} NatureShop. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <span>Made with ❤️ for your wellness</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

