import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Product, Review, Category } from '../types';
import { Star, ShoppingBag, Sparkles } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string, data?: unknown) => void;
  onAddToCart: (product: Product) => void;
}

export default function Home({ onNavigate, onAddToCart }: HomeProps) {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [featuredRes, trendingRes, reviewsRes, categoriesRes] = await Promise.all([
        supabase.from('products').select('*').eq('is_featured', true).limit(4),
        supabase.from('products').select('*').eq('is_trending', true).limit(6),
        supabase.from('reviews').select('*').limit(3).order('created_at', { ascending: false }),
        supabase.from('categories').select('*'),
      ]);

      if (featuredRes.data) setFeaturedProducts(featuredRes.data);
      if (trendingRes.data) setTrendingProducts(trendingRes.data);
      if (reviewsRes.data) setReviews(reviewsRes.data);
      if (categoriesRes.data) setCategories(categoriesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: Product) => {
    onAddToCart(product);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-gradient-to-r from-pink-100 via-rose-100 to-pink-100 py-40 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                HerShop
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Elegant Jewellery for Every Woman
            </p>
            <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
              Discover our stunning collection of artificial jewellery that makes you shine on every occasion
            </p>
            <button
              onClick={() => onNavigate('products')}
              className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
            >
              Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onNavigate('products', { categorySlug: category.slug })}
                className="group text-center"
              >
                <div className="w-full aspect-square rounded-full bg-gradient-to-br from-pink-100 to-rose-100 mb-3 overflow-hidden group-hover:shadow-lg transition-all duration-200">
                  <img
                    src={category.image_url}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-200"
                  />
                </div>
                <h3 className="font-medium text-gray-900 group-hover:text-pink-500 transition-colors">
                  {category.name}
                </h3>
              </button>
            ))}
          </div>
        </div>
      </section> */}

      {/* <section className="py-16 bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center space-x-2 mb-4">
              <Sparkles className="w-6 h-6 text-pink-500" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Featured Collection
              </h2>
              <Sparkles className="w-6 h-6 text-pink-500" />
            </div>
            <p className="text-gray-600">Handpicked jewellery just for you</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-200"
              >
                <div className="relative aspect-square overflow-hidden bg-gray-100">
                  <img
                    src={product.images[0] || 'https://via.placeholder.com/400'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-200"
                  />
                  {product.original_price && (
                    <div className="absolute top-4 right-4 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {Math.round(((product.original_price - product.price) / product.original_price) * 100)}% OFF
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="text-2xl font-bold text-pink-500">
                      ₹{product.price.toFixed(0)}
                    </span>
                    {product.original_price && (
                      <span className="text-sm text-gray-400 line-through">
                        ₹{product.original_price.toFixed(0)}
                      </span>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onNavigate('product', product)}
                      className="flex-1 bg-pink-50 text-pink-600 px-4 py-2 rounded-lg font-medium hover:bg-pink-100 transition-colors"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg transition-all"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Trending Now
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {trendingProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => onNavigate('product', product)}
                className="group text-left"
              >
                <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 mb-3">
                  <img
                    src={product.images[0] || 'https://via.placeholder.com/200'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-200"
                  />
                </div>
                <h3 className="font-medium text-gray-900 text-sm mb-1 line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-pink-500 font-bold">₹{product.price.toFixed(0)}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            What Our Customers Say
          </h2>
          <p className="text-center text-gray-600 mb-12">Love from our happy customers</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200"
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < review.rating
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">"{review.comment}"</p>
                <p className="font-semibold text-pink-500">{review.customer_name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-pink-500 to-rose-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ShoppingBag className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Festival Special Offer!
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Flat 40% OFF on all jewellery. Limited time offer. Shop now and make your celebrations more special!
          </p>
          <button
            onClick={() => onNavigate('products')}
            className="bg-white text-pink-500 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
          >
            Grab the Offer
          </button>
        </div>
      </section> */}
    </div>
  );
}
