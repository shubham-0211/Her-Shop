import { Heart, Star, Shield, Truck as TruckIcon } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-r from-pink-100 via-rose-100 to-pink-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About{' '}
            <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
              HerShop
            </span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Your destination for elegant and affordable artificial jewellery
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  HerShop was born from a simple belief: every woman deserves to feel beautiful and confident,
                  regardless of the occasion. We understand that jewellery is more than just an accessory –
                  it's an expression of your personality, your style, and your story.
                </p>
                <p>
                  Our journey began with a mission to make high-quality, stylish artificial jewellery
                  accessible to women everywhere. We carefully curate each piece in our collection,
                  ensuring that it meets our high standards for design, quality, and affordability.
                </p>
                <p>
                  From traditional designs that honor our rich cultural heritage to contemporary pieces
                  that reflect modern trends, HerShop offers something special for every woman. Whether
                  you're dressing up for a wedding, adding elegance to your office wear, or simply treating
                  yourself to something beautiful, we have the perfect piece for you.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-pink-100 to-rose-100">
                <img
                  src="https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg"
                  alt="Jewellery Collection"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Mission</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-pink-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality First</h3>
              <p className="text-gray-600">
                Every piece is carefully inspected to ensure premium quality and lasting beauty.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-pink-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Made with Love</h3>
              <p className="text-gray-600">
                Each design is created with passion and attention to detail to make you feel special.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-pink-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Trust & Safety</h3>
              <p className="text-gray-600">
                Secure payments and safe delivery ensure your shopping experience is worry-free.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TruckIcon className="w-8 h-8 text-pink-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Fast Delivery</h3>
              <p className="text-gray-600">
                Quick and reliable delivery to ensure your jewellery reaches you on time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Choose HerShop?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-pink-500 mb-2">1000+</div>
              <p className="text-gray-700 font-medium">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-pink-500 mb-2">500+</div>
              <p className="text-gray-700 font-medium">Unique Designs</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-pink-500 mb-2">100%</div>
              <p className="text-gray-700 font-medium">Quality Guaranteed</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-pink-500 to-rose-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join the HerShop Family
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Discover beautiful jewellery that makes every moment special. Shop now and experience
            the HerShop difference!
          </p>
        </div>
      </section>
    </div>
  );
}
