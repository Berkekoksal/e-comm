import { useState } from 'react';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="hidden md:flex items-center justify-between py-2 text-sm text-gray-600 border-b">
          <div className="flex items-center gap-4">
            <span>Free shipping on orders over €50</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-green-600 transition">Help</a>
            <a href="#" className="hover:text-green-600 transition">Contact</a>
          </div>
        </div>

        {/* Main Header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-green-600">NatureShop</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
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
          </nav>

          {/* Right Side Icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-700 hover:text-green-600 transition">
              <Search className="w-5 h-5" />
            </button>
            <button className="relative p-2 text-gray-700 hover:text-green-600 transition">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-0 right-0 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>
            <button
              className="md:hidden p-2 text-gray-700"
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

