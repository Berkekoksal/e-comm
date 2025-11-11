import { useState } from 'react';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="hidden md:flex items-center justify-between py-2.5 text-xs text-gray-600 border-b border-gray-100 bg-gradient-to-r from-green-50/50 to-emerald-50/50">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Free shipping on orders over €50
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-green-600 transition-colors duration-200 font-medium">Help</a>
            <a href="#" className="hover:text-green-600 transition-colors duration-200 font-medium">Contact</a>
          </div>
        </div>

        {/* Main Header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-3xl font-extrabold gradient-text tracking-tight">NatureShop</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-700 hover:text-green-600 font-semibold transition-all duration-200 relative group">
              Products
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-gray-700 hover:text-green-600 font-semibold transition-all duration-200 relative group">
              Vitamins
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-gray-700 hover:text-green-600 font-semibold transition-all duration-200 relative group">
              Herbs
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-gray-700 hover:text-green-600 font-semibold transition-all duration-200 relative group">
              Beauty
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-gray-700 hover:text-green-600 font-semibold transition-all duration-200 relative group">
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
            </a>
          </nav>

          {/* Right Side Icons */}
          <div className="flex items-center gap-3">
            <button className="p-2.5 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200">
              <Search className="w-5 h-5" />
            </button>
            <button className="relative p-2.5 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-1 right-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg animate-pulse">
                0
              </span>
            </button>
            <button
              className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t">
            <div className="flex flex-col gap-4 pt-4">
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition">
                Products
              </a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition">
                Vitamins
              </a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition">
                Herbs
              </a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition">
                Beauty
              </a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition">
                About
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

