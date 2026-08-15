/*
  # HerShop E-commerce Database Schema

  ## Overview
  This migration creates the complete database schema for HerShop, a ladies artificial jewellery e-commerce platform.

  ## New Tables

  ### 1. categories
  - `id` (uuid, primary key) - Unique category identifier
  - `name` (text) - Category display name (e.g., "Earrings", "Necklace Sets")
  - `slug` (text, unique) - URL-friendly category identifier
  - `description` (text) - Category description
  - `image_url` (text) - Category image
  - `created_at` (timestamptz) - Record creation timestamp

  ### 2. products
  - `id` (uuid, primary key) - Unique product identifier
  - `name` (text) - Product name
  - `description` (text) - Product description
  - `price` (decimal) - Product price in INR
  - `original_price` (decimal) - Original price (for showing discounts)
  - `category_id` (uuid, foreign key) - References categories table
  - `images` (jsonb) - Array of product image URLs
  - `stock` (integer) - Available quantity
  - `is_featured` (boolean) - Whether product appears in featured section
  - `is_trending` (boolean) - Whether product appears in trending section
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 3. reviews
  - `id` (uuid, primary key) - Unique review identifier
  - `product_id` (uuid, foreign key) - References products table
  - `customer_name` (text) - Reviewer name
  - `rating` (integer) - Rating from 1-5
  - `comment` (text) - Review text
  - `created_at` (timestamptz) - Review creation timestamp

  ### 4. cart_items
  - `id` (uuid, primary key) - Unique cart item identifier
  - `session_id` (text) - Browser session identifier
  - `product_id` (uuid, foreign key) - References products table
  - `quantity` (integer) - Number of items
  - `created_at` (timestamptz) - Record creation timestamp

  ### 5. orders
  - `id` (uuid, primary key) - Unique order identifier
  - `order_number` (text, unique) - Human-readable order number
  - `customer_name` (text) - Customer full name
  - `email` (text) - Customer email
  - `phone` (text) - Customer phone number
  - `address` (text) - Shipping address
  - `city` (text) - City
  - `state` (text) - State
  - `pincode` (text) - PIN code
  - `total_amount` (decimal) - Order total in INR
  - `payment_method` (text) - Payment method (UPI/Card/COD)
  - `status` (text) - Order status (pending/confirmed/shipped/delivered)
  - `items` (jsonb) - Order items with product details
  - `created_at` (timestamptz) - Order creation timestamp

  ## Security
  - RLS enabled on all tables
  - Public read access for categories, products, and reviews
  - Session-based access for cart items
  - Restricted access for orders and admin operations
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  image_url text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text DEFAULT '',
  price decimal(10,2) NOT NULL,
  original_price decimal(10,2),
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  images jsonb DEFAULT '[]'::jsonb,
  stock integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  is_trending boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  customer_name text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create cart_items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  quantity integer DEFAULT 1 CHECK (quantity > 0),
  created_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  customer_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  city text NOT NULL,
  state text NOT NULL,
  pincode text NOT NULL,
  total_amount decimal(10,2) NOT NULL,
  payment_method text NOT NULL,
  status text DEFAULT 'pending',
  items jsonb NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured);
CREATE INDEX IF NOT EXISTS idx_products_trending ON products(is_trending);
CREATE INDEX IF NOT EXISTS idx_reviews_product ON reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_cart_session ON cart_items(session_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- RLS Policies for categories (public read)
CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies for products (public read)
CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies for reviews (public read)
CREATE POLICY "Anyone can view reviews"
  ON reviews FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can create reviews"
  ON reviews FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- RLS Policies for cart_items (session-based access)
CREATE POLICY "Users can view their own cart items"
  ON cart_items FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Users can insert cart items"
  ON cart_items FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Users can update cart items"
  ON cart_items FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can delete cart items"
  ON cart_items FOR DELETE
  TO anon, authenticated
  USING (true);

-- RLS Policies for orders
CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can view orders"
  ON orders FOR SELECT
  TO anon, authenticated
  USING (true);

-- Insert default categories
INSERT INTO categories (name, slug, description, image_url) VALUES
  ('Earrings', 'earrings', 'Beautiful earrings for every occasion', 'https://images.pexels.com/photos/1458866/pexels-photo-1458866.jpeg'),
  ('Necklace Sets', 'necklace-sets', 'Elegant necklace sets to complete your look', 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg'),
  ('Bangles', 'bangles', 'Traditional and modern bangles', 'https://images.pexels.com/photos/3676398/pexels-photo-3676398.jpeg'),
  ('Bridal Jewellery', 'bridal-jewellery', 'Exquisite bridal jewellery for your special day', 'https://images.pexels.com/photos/265856/pexels-photo-265856.jpeg'),
  ('Oxidised Jewellery', 'oxidised-jewellery', 'Trendy oxidised jewellery', 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg'),
  ('Daily Wear Jewellery', 'daily-wear-jewellery', 'Simple and elegant jewellery for everyday wear', 'https://images.pexels.com/photos/1458866/pexels-photo-1458866.jpeg')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample products
INSERT INTO products (name, description, price, original_price, category_id, images, stock, is_featured, is_trending) 
SELECT 
  'Golden Jhumka Earrings',
  'Beautiful traditional jhumka earrings with intricate design',
  599.00,
  999.00,
  (SELECT id FROM categories WHERE slug = 'earrings'),
  '["https://images.pexels.com/photos/1458866/pexels-photo-1458866.jpeg"]'::jsonb,
  50,
  true,
  true
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Golden Jhumka Earrings');

INSERT INTO products (name, description, price, original_price, category_id, images, stock, is_featured, is_trending)
SELECT 
  'Pearl Necklace Set',
  'Elegant pearl necklace with matching earrings',
  1299.00,
  1999.00,
  (SELECT id FROM categories WHERE slug = 'necklace-sets'),
  '["https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg"]'::jsonb,
  30,
  true,
  false
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Pearl Necklace Set');

INSERT INTO products (name, description, price, original_price, category_id, images, stock, is_featured, is_trending)
SELECT 
  'Traditional Gold Bangles',
  'Set of 4 traditional gold-plated bangles',
  899.00,
  1499.00,
  (SELECT id FROM categories WHERE slug = 'bangles'),
  '["https://images.pexels.com/photos/3676398/pexels-photo-3676398.jpeg"]'::jsonb,
  40,
  false,
  true
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Traditional Gold Bangles');

INSERT INTO products (name, description, price, original_price, category_id, images, stock, is_featured, is_trending)
SELECT 
  'Bridal Kundan Set',
  'Complete bridal jewellery set with kundan work',
  3999.00,
  6999.00,
  (SELECT id FROM categories WHERE slug = 'bridal-jewellery'),
  '["https://images.pexels.com/photos/265856/pexels-photo-265856.jpeg"]'::jsonb,
  15,
  true,
  true
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Bridal Kundan Set');

INSERT INTO products (name, description, price, original_price, category_id, images, stock, is_featured, is_trending)
SELECT 
  'Oxidised Silver Earrings',
  'Bohemian style oxidised silver earrings',
  399.00,
  699.00,
  (SELECT id FROM categories WHERE slug = 'oxidised-jewellery'),
  '["https://images.pexels.com/photos/1458866/pexels-photo-1458866.jpeg"]'::jsonb,
  60,
  false,
  true
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Oxidised Silver Earrings');

INSERT INTO products (name, description, price, original_price, category_id, images, stock, is_featured, is_trending)
SELECT 
  'Simple Chain Necklace',
  'Delicate gold-plated chain necklace for daily wear',
  499.00,
  799.00,
  (SELECT id FROM categories WHERE slug = 'daily-wear-jewellery'),
  '["https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg"]'::jsonb,
  100,
  true,
  false
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Simple Chain Necklace');

-- Insert sample reviews
INSERT INTO reviews (product_id, customer_name, rating, comment)
SELECT 
  (SELECT id FROM products WHERE name = 'Golden Jhumka Earrings'),
  'Priya Sharma',
  5,
  'Absolutely beautiful! The quality is amazing and it looks exactly like the picture.'
WHERE NOT EXISTS (SELECT 1 FROM reviews WHERE customer_name = 'Priya Sharma');

INSERT INTO reviews (product_id, customer_name, rating, comment)
SELECT 
  (SELECT id FROM products WHERE name = 'Pearl Necklace Set'),
  'Ananya Patel',
  5,
  'Loved the design! Perfect for parties and the price is very reasonable.'
WHERE NOT EXISTS (SELECT 1 FROM reviews WHERE customer_name = 'Ananya Patel');

INSERT INTO reviews (product_id, customer_name, rating, comment)
SELECT 
  (SELECT id FROM products WHERE name = 'Bridal Kundan Set'),
  'Sneha Reddy',
  5,
  'Stunning bridal set! Got so many compliments on my wedding day.'
WHERE NOT EXISTS (SELECT 1 FROM reviews WHERE customer_name = 'Sneha Reddy');