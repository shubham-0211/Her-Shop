import { ShoppingCart, Heart, User, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onNavigate: (page: string) => void;
  cartCount: number;
}

export default function Header({ onNavigate, cartCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="bg-gradient-to-r from-pink-50 to-rose-50 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-rose-600 font-medium">
            ✨ Special Festival Offer: Flat 40% OFF on all jewellery! ✨
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6 text-white fill-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
              HerShop
            </span>
          </button>

          <nav className="hidden md:flex space-x-8">
            <button
              onClick={() => onNavigate('home')}
              className="text-gray-700 hover:text-pink-500 transition-colors font-medium"
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('products')}
              className="text-gray-700 hover:text-pink-500 transition-colors font-medium"
            >
              Shop
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="text-gray-700 hover:text-pink-500 transition-colors font-medium"
            >
              About Us
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="text-gray-700 hover:text-pink-500 transition-colors font-medium"
            >
              Contact
            </button>
            <button
              onClick={() => onNavigate('admin')}
              className="text-gray-700 hover:text-pink-500 transition-colors font-medium"
            >
              Admin
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-pink-50 rounded-full transition-colors">
              <User className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={() => onNavigate('cart')}
              className="p-2 hover:bg-pink-50 rounded-full transition-colors relative"
            >
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="px-4 py-4 space-y-3">
            <button
              onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => {
                onNavigate('products');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors"
            >
              Shop
            </button>
            <button
              onClick={() => {
                onNavigate('about');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors"
            >
              About Us
            </button>
            <button
              onClick={() => {
                onNavigate('contact');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors"
            >
              Contact
            </button>
            <button
              onClick={() => {
                onNavigate('admin');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors"
            >
              Admin
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
