## Firebase Collections for Her Shop

This project uses **Firebase Firestore** and **Firebase Storage** (no Supabase) to store all shop data.

Below is the schema you should use for each Firestore collection so the React app works correctly.

---

## 1. `categories` collection

Used for product filtering and labels like "Necklaces", "Earrings", etc.

**Example document path**

- `categories/{categoryId}`

**Fields**

- `name` (string)  
  Human‑readable category name.  
  - Example: `"Necklaces"`

- `slug` (string)  
  URL / filter key, used in the Products page filters.  
  - Example: `"necklaces"`

- `description` (string)  
  Short description for this category.  
  - Example: `"Elegant necklaces for daily wear and special occasions."`

- `image_url` (string)  
  Image URL for showing the category (optional in UI but required by TypeScript type).  
  - Example: `"https://via.placeholder.com/400x300?text=Necklaces"`

- `created_at` (Timestamp or string)  
  When this category was created.  
  - In code you can set this with `serverTimestamp()`.

> The **document ID** (`{categoryId}`) is used as `Category.id` in the app.

---

## 2. `products` collection

Holds all product information shown in the shop, product details page, and checkout.

**Example document path**

- `products/{productId}`

**Fields**

- `name` (string)  
  Product name.  
  - Example: `"Rose Gold Heart Necklace"`

- `description` (string)  
  Long description for the product.  
  - Example: `"Delicate rose gold plated heart necklace with adjustable chain."`

- `price` (number)  
  Current selling price.  
  - Example: `999`

- `original_price` (number or null)  
  Old / MRP price – used to show discount, can be `null`.  
  - Example: `1299` or `null`

- `category_id` (string)  
  ID of the category document in `categories` this product belongs to.  
  - Example: `"abc123"` (must match an existing `categories/{id}`)

- `imageUrl` (string)  
  Main image URL for the product (first image).  
  - Example: `"https://.../products/necklace1.jpg"`

- `images` (array of string)  
  All image URLs for this product. The UI uses `images[0]` as the main image and shows additional thumbnails on the detail page.  
  - Example:  
    - `["https://.../products/necklace1.jpg", "https://.../products/necklace1-detail.jpg"]`

- `stock` (number)  
  Available quantity.  
  - Example: `20`

- `is_featured` (boolean)  
  Whether the product is marked as featured.  
  - Example: `false`

- `is_trending` (boolean)  
  Whether the product is marked as trending.  
  - Example: `true`

- `created_at` (Timestamp or string)  
  When the product was created.  
  - Set using `serverTimestamp()` when inserting.

- `updated_at` (Timestamp or string)  
  When the product was last updated.  
  - Also set with `serverTimestamp()` on insert/update.

> The **document ID** (`{productId}`) is used as `Product.id` in the app.

---

## 3. `orders` collection

Stores customer orders created from the checkout page.

**Example document path**

- `orders/{orderId}`

**Fields**

- `order_number` (string)  
  Human‑readable order ID shown to the customer.  
  - Example: `"HS1710241234567"`

- `customer_name` (string)  
  Name entered at checkout.  
  - Example: `"Priya Sharma"`

- `email` (string)  
  Customer email.  
  - Example: `"priya@example.com"`

- `phone` (string)  
  Customer phone number.  
  - Example: `"9876543210"`

- `address` (string)  
  Full street address.  
  - Example: `"123 MG Road, Apartment 4B"`

- `city` (string)  
  - Example: `"Mumbai"`

- `state` (string)  
  - Example: `"Maharashtra"`

- `pincode` (string)  
  - Example: `"400001"`

- `total_amount` (number)  
  Order total (products + shipping).  
  - Example: `1499`

- `payment_method` (string)  
  One of `"cod"`, `"upi"`, `"card"` (matches the checkout radio buttons).  
  - Example: `"cod"`

- `status` (string)  
  Order status, controlled from the Admin page dropdown. Supported values in the UI:  
  - `"pending"`  
  - `"confirmed"`  
  - `"shipped"`  
  - `"delivered"`

- `items` (array of object)  
  Each item has:
  - `product_id` (string) – Product document ID
  - `product_name` (string)
  - `price` (number)
  - `quantity` (number)
  - `image` (string) – image URL (from `images[0]` or `imageUrl`)

  Example:

  ```json
  "items": [
    {
      "product_id": "prod123",
      "product_name": "Rose Gold Heart Necklace",
      "price": 999,
      "quantity": 1,
      "image": "https://.../products/necklace1.jpg"
    }
  ]
  ```

- `created_at` (Timestamp)  
  Time when the order was created.  
  - Set from code with `serverTimestamp()`.

> The **document ID** (`{orderId}`) is used as `Order.id` in the admin view.

---

## 4. `reviews` collection

Stores customer reviews per product, displayed on the product detail page.

**Example document path**

- `reviews/{reviewId}`

**Fields**

- `product_id` (string)  
  ID of the product document this review belongs to.  
  - Example: `"prod123"`

- `customer_name` (string)  
  Name typed by the reviewer.  
  - Example: `"Ananya"`

- `rating` (number)  
  Star rating from 1 to 5.  
  - Example: `5`

- `comment` (string)  
  The review text.  
  - Example: `"Beautiful quality and fast delivery!"`

- `created_at` (Timestamp)  
  When the review was created.  
  - Set with `serverTimestamp()` in code.

> The **document ID** (`{reviewId}`) is used as `Review.id` in the UI.

---

## 5. Firebase Storage (images)

Product images are uploaded to **Firebase Storage** (when enabled) and their URLs are stored in Firestore.

- Typical path used by the app when file upload is enabled:  
  - `products/{timestamp}_{fileName}`
- The download URL from Storage is saved into:
  - `products/{productId}.imageUrl`
  - and added as the first entry in `products/{productId}.images`

You can also manually upload images in the Firebase Console and paste their URLs into `imageUrl` / `images[0]` if you re‑enable that feature.


