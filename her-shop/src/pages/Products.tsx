import { useCallback, useEffect, useState } from 'react';
import { Product, Category } from '../types';
import { Filter } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';

interface ProductsProps {
  onNavigate: (page: string, data?: unknown) => void;
  onAddToCart: (product: Product) => void;
  initialCategory?: string;
}

const normalizeProduct = (id: string, data: Partial<Product>): Product => {
  const parsedPrice = Number(data.price);
  const parsedOriginalPrice =
    data.original_price === null || data.original_price === undefined
      ? null
      : Number(data.original_price);
  const parsedStock = Number(data.stock);

  return {
    id,
    name: data.name || 'Untitled Product',
    description: data.description || 'No description available.',
    price: Number.isFinite(parsedPrice) ? parsedPrice : 0,
    original_price: Number.isFinite(parsedOriginalPrice as number)
      ? (parsedOriginalPrice as number)
      : null,
    category_id: data.category_id || 'demo',
    images:
      Array.isArray(data.images) && data.images.length > 0
        ? data.images
        : ['https://via.placeholder.com/400'],
    stock: Number.isFinite(parsedStock) ? parsedStock : 0,
    is_featured: Boolean(data.is_featured),
    is_trending: Boolean(data.is_trending),
    created_at: data.created_at || new Date().toISOString(),
    updated_at: data.updated_at || new Date().toISOString(),
  };
};

const fallbackProducts: Product[] = [
  {
    id: 'demo-1',
    name: 'Rose Gold Pendant Necklace',
    description: 'Elegant rose gold pendant for everyday glam.',
    price: 1999,
    original_price: 2499,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80'],
    stock: 12,
    is_featured: true,
    is_trending: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-2',
    name: 'Pearl Drop Earrings',
    description: 'Classic pearl drops with modern finish.',
    price: 1499,
    original_price: 1999,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=900&q=80'],
    stock: 8,
    is_featured: false,
    is_trending: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-3',
    name: 'Kundan Bridal Choker',
    description: 'Statement kundan choker for special occasions.',
    price: 4999,
    original_price: 5999,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=80'],
    stock: 5,
    is_featured: true,
    is_trending: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-4',
    name: 'Minimal Gold Hoop Set',
    description: 'Lightweight hoops perfect for daily wear.',
    price: 999,
    original_price: 1399,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80'],
    stock: 20,
    is_featured: false,
    is_trending: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-5',
    name: 'Silver Charm Bracelet',
    description: 'Sterling silver bracelet with heart charm.',
    price: 1799,
    original_price: 2199,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=80'],
    stock: 7,
    is_featured: true,
    is_trending: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-6',
    name: 'Temple Jhumka Earrings',
    description: 'Traditional jhumkas with antique polish.',
    price: 1299,
    original_price: 1699,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80'],
    stock: 14,
    is_featured: false,
    is_trending: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-7',
    name: 'Emerald Stone Ring',
    description: 'Green emerald ring with intricate band.',
    price: 2299,
    original_price: 2799,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80'],
    stock: 9,
    is_featured: true,
    is_trending: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-8',
    name: 'Layered Chain Combo',
    description: 'Three-layer chain combo in premium finish.',
    price: 1599,
    original_price: 1999,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1596944948003-95f3c8a6f7c0?auto=format&fit=crop&w=900&q=80'],
    stock: 18,
    is_featured: false,
    is_trending: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-9',
    name: 'Ruby Stud Earrings',
    description: 'Bright ruby studs for subtle festive style.',
    price: 1199,
    original_price: 1499,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1611107683227-e9060eccd846?auto=format&fit=crop&w=900&q=80'],
    stock: 10,
    is_featured: false,
    is_trending: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-10',
    name: 'Floral Oxidized Necklace',
    description: 'Vintage-inspired oxidized floral necklace.',
    price: 1399,
    original_price: 1799,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80'],
    stock: 16,
    is_featured: true,
    is_trending: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-11',
    name: 'Diamond Look Mangalsutra',
    description: 'Contemporary mangalsutra with sparkle stones.',
    price: 2699,
    original_price: 3299,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=80'],
    stock: 11,
    is_featured: true,
    is_trending: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-12',
    name: 'Sapphire Cocktail Ring',
    description: 'Bold sapphire ring for evening occasions.',
    price: 2899,
    original_price: 3499,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=900&q=80'],
    stock: 6,
    is_featured: false,
    is_trending: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-13',
    name: 'Geometric Gold Bracelet',
    description: 'Modern geometric bracelet with matte finish.',
    price: 1899,
    original_price: 2299,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1611652022683-6de4f1f40aa8?auto=format&fit=crop&w=900&q=80'],
    stock: 13,
    is_featured: false,
    is_trending: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-14',
    name: 'Antique Polki Set',
    description: 'Royal polki set with matching earrings.',
    price: 5499,
    original_price: 6499,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1599459183200-59c7687e6a24?auto=format&fit=crop&w=900&q=80'],
    stock: 4,
    is_featured: true,
    is_trending: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-15',
    name: 'Infinity Pendant',
    description: 'Infinity symbol pendant in premium finish.',
    price: 1099,
    original_price: 1399,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80'],
    stock: 22,
    is_featured: false,
    is_trending: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-16',
    name: 'Heart Shape Studs',
    description: 'Cute heart shape studs with crystal detailing.',
    price: 899,
    original_price: 1199,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?auto=format&fit=crop&w=900&q=80'],
    stock: 19,
    is_featured: false,
    is_trending: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-17',
    name: 'Navratna Statement Ring',
    description: 'Colorful navratna stones in statement design.',
    price: 3199,
    original_price: 3899,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80'],
    stock: 3,
    is_featured: true,
    is_trending: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-18',
    name: 'Pearl Layered Necklace',
    description: 'Layered pearl necklace with elegant drape.',
    price: 2399,
    original_price: 2899,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80'],
    stock: 9,
    is_featured: true,
    is_trending: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-19',
    name: 'Classic Gold Bangle Pair',
    description: 'Timeless bangle pair with polished look.',
    price: 2799,
    original_price: 3299,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&w=900&q=80'],
    stock: 15,
    is_featured: false,
    is_trending: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-20',
    name: 'Crystal Anklet Set',
    description: 'Sparkling crystal anklet set for festive wear.',
    price: 1299,
    original_price: 1599,
    category_id: 'demo',
    images: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80'],
    stock: 17,
    is_featured: false,
    is_trending: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export default function Products({ onNavigate, onAddToCart, initialCategory }: ProductsProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const snap = await getDocs(collection(db, 'categories'));
      const data: Category[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Category, 'id'>),
      }));
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const productsQuery = collection(db, 'products');
      let snap;

      if (selectedCategory !== 'all') {
        const category = categories.find((c) => c.slug === selectedCategory);
        if (category) {
          snap = await getDocs(
            query(productsQuery, where('category_id', '==', category.id))
          );
        } else {
          snap = await getDocs(productsQuery);
        }
      } else {
        snap = await getDocs(productsQuery);
      }

      const data: Product[] = snap.docs.map((d) =>
        normalizeProduct(d.id, d.data() as Partial<Product>)
      );

      setProducts(data.length > 0 ? data : fallbackProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
      setProducts(fallbackProducts);
    } finally {
      setLoading(false);
    }
  }, [categories, selectedCategory]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Our Jewellery Collection
          </h1>
          <p className="text-gray-600">Discover beautiful jewellery for every occasion</p>
        </div>

        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">Filter by Category</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-pink-50'
              }`}
            >
              All Products
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.slug)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category.slug
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-pink-50'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">No products found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-200"
              >
                <div className="relative aspect-square overflow-hidden bg-gray-100">
                  <img
                    src={
                      (product.images && product.images[0]) ||
                      // fallback to single imageUrl field if images array is missing
                      (product as Product & { imageUrl?: string }).imageUrl ||
                      'https://via.placeholder.com/400'
                    }
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-200"
                  />
                  {product.original_price && (
                    <div className="absolute top-4 right-4 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {Math.round(((product.original_price - product.price) / product.original_price) * 100)}% OFF
                    </div>
                  )}
                  {product.stock < 10 && product.stock > 0 && (
                    <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Only {product.stock} left
                    </div>
                  )}
                  {product.stock === 0 && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <span className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center space-x-2 mb-4">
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
                      Quick View
                    </button>
                    <button
                      onClick={() => onAddToCart(product)}
                      disabled={product.stock === 0}
                      className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                        product.stock === 0
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:shadow-lg'
                      }`}
                    >
                      {product.stock === 0 ? 'Out of Stock' : '+ Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
