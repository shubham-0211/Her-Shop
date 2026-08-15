import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import Login from './pages/Login';
import { Product } from './types';

interface CartItem {
  product: Product;
  quantity: number;
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [initialCategory, setInitialCategory] = useState<string | undefined>();

  useEffect(() => {
    const savedCart = localStorage.getItem('hershop_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('hershop_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const handleNavigate = (page: string, data?: unknown) => {
    if (page === 'product' && data) {
      setSelectedProduct(data as Product);
      setCurrentPage('product');
    } else if (page === 'products' && data) {
      const categoryData = data as { categorySlug?: string };
      setInitialCategory(categoryData.categorySlug);
      setCurrentPage('products');
    } else {
      setCurrentPage(page);
      setInitialCategory(undefined);
    }
    window.scrollTo(0, 0);
  };

  const handleAddToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { product, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, change: number) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(1, item.quantity + change) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.product.id !== productId)
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (!isLoggedIn) {
    return <Login onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header onNavigate={handleNavigate} cartCount={cartCount} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <Home onNavigate={handleNavigate} onAddToCart={handleAddToCart} />
        )}
        {currentPage === 'products' && (
          <Products
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            initialCategory={initialCategory}
          />
        )}
        {currentPage === 'product' && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
          />
        )}
        {currentPage === 'cart' && (
          <Cart
            items={cartItems}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveFromCart}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'checkout' && (
          <Checkout
            items={cartItems}
            onNavigate={handleNavigate}
            onClearCart={handleClearCart}
          />
        )}
        {currentPage === 'about' && <About />}
        {currentPage === 'contact' && <Contact />}
        {currentPage === 'admin' && <Admin />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
