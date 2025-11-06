export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">NatureShop</h3>
            <p className="text-sm mb-4">
              Your trusted source for natural health and wellness products.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-green-400 transition">Facebook</a>
              <a href="#" className="hover:text-green-400 transition">Instagram</a>
              <a href="#" className="hover:text-green-400 transition">Twitter</a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-green-400 transition">All Products</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Vitamins</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Herbs</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Supplements</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Beauty</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-green-400 transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Shipping Info</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Returns</a></li>
              <li><a href="#" className="hover:text-green-400 transition">FAQ</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Track Order</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-green-400 transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Disclaimer</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} NatureShop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

