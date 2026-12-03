
import { useState, useEffect } from "react";
import Navbar from "./components/navbar";
import ProductCard from "./components/productCard";
import Tshirt from "./img/Tshirt.jpg";
import Pants from "./img/Pants.jpg";
import Watch from "./img/Watch.jpg";
import Cart from "./components/cart";
import Checkout from "./components/checkOut";

const products = [
  {
    id: 1,
    name: "Classic T-Shirt",
    price: 1500,
    category: "Clothing",
    image: Tshirt,
    description: "Comfortable premium cotton T-shirt for everyday wear."
  },
  {
    id: 2,
    name: "Classic Pants",
    price: 3500,
    category: "Clothing",
    image: Pants,
    description: "Comfortable premium cotton Pants for everyday wear."
  },
  {
    id: 3,
    name: "Classic Watch",
    price: 2500,
    category: "Accessories",
    image: Watch,
    description: "Comfortable premium watch for everyday wear."
  }
];

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const[wishlist,setWishlist] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);

  // Search products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filter by category
  const categoryProducts = filteredProducts.filter((product) =>
    selectedCategory === "All" ||
    product.category === selectedCategory
  );

  // Sort products by price
  const sortedProducts = [...categoryProducts].sort((a, b) => {
    if (sortOrder === "low-to-high") {
      return a.price - b.price;
    }

    if (sortOrder === "high-to-low") {
      return b.price - a.price;
    }

    return 0;
  });

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
const total = cart.reduce((sum, item) => {
  return sum + item.price * item.quantity;
}, 0);
  return (
    <>{showCheckout?(<Checkout cart={cart} total={total} setCart={setCart}  onBack={() => setShowCheckout(false)}/>):(
    <>
      <Navbar
        cart={cart}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <section id="home" className="max-w-7xl mx-auto px-8 py-10">

        {/* Product heading and controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 mb-8">

          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              Our Products
            </h1>

            <p className="text-slate-500 mt-2">
              Find something you love.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">

            {/* Category filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-white border border-slate-300 rounded-lg px-4 py-2"
            >
              <option value="All">All Categories</option>
              <option value="Clothing">Clothing</option>
              <option value="Accessories">Accessories</option>
            </select>

            {/* Price sorting */}
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="bg-white border border-slate-300 rounded-lg px-4 py-2"
            >
              <option value="default">Featured</option>
              <option value="low-to-high">Price: Low to High</option>
              <option value="high-to-low">Price: High to Low</option>
            </select>

          </div>
        </div>

        {/* Product grid */}
        <div id="products" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {sortedProducts.length === 0 ? (
            <p className="text-center text-slate-500 col-span-full">
              No Products found.
            </p>
          ) : (
            sortedProducts.map((product) => (
              <ProductCard
                product={product}
                key={product.id}
                setCart={setCart}
              />
            ))
          )}

        </div>
      </section>

      {/* Shopping cart */}
      <Cart cart={cart} setCart={setCart} total={total} onCheckout={()=>setShowCheckout(true)}/>
        </>
    )}
    </>
  );
}

export default App;
