import { Heart, Instagram, Phone, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gradient-to-br from-pink-50 via-white to-rose-50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white fill-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                HerShop
              </span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Elegant artificial jewellery for every woman. Making you shine on every occasion.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="text-gray-600 hover:text-pink-500 text-sm transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products')}
                  className="text-gray-600 hover:text-pink-500 text-sm transition-colors"
                >
                  Shop
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-gray-600 hover:text-pink-500 text-sm transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-gray-600 hover:text-pink-500 text-sm transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <button className="text-gray-600 hover:text-pink-500 text-sm transition-colors">
                  Earrings
                </button>
              </li>
              <li>
                <button className="text-gray-600 hover:text-pink-500 text-sm transition-colors">
                  Necklace Sets
                </button>
              </li>
              <li>
                <button className="text-gray-600 hover:text-pink-500 text-sm transition-colors">
                  Bangles
                </button>
              </li>
              <li>
                <button className="text-gray-600 hover:text-pink-500 text-sm transition-colors">
                  Bridal Jewellery
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-600 text-sm">
                <Phone className="w-4 h-4" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-600 text-sm">
                <Mail className="w-4 h-4" />
                <span>hello@hershop.com</span>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-pink-500 hover:text-pink-600 text-sm transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>@hershop_jewellery</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center">
          <p className="text-gray-600 text-sm">
            © 2024 HerShop. All rights reserved. Made with{' '}
            <Heart className="w-4 h-4 inline text-pink-500 fill-pink-500" /> for women who love jewellery.
          </p>
        </div>
      </div>
    </footer>
  );
}
