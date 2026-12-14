import { Routes,Route, useLocation } from "react-router-dom";
import About from "./pages/About";
import { useState, useEffect } from "react";
import Navbar from "./components/navbar";
import ProductCard from "./components/productCard";
import Cart from "./components/cart";
import Checkout from "./components/checkOut";
import Wishlist from "./components/Wishlist";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import AdminLogin from "./pages/AdminLogin";
import AdminDashBoard from "./pages/AdminDashboard";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentFailure from "./pages/PaymentFailure";

function App() {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,setError] = useState("");
  useEffect(()=>{ 
    fetch(`${import.meta.env.VITE_API_URL}/api/products`)
    .then((response)=>response.json())
    .then((data) =>{
      setProducts(data);
    })
    .catch((error)=>{
      console.log("Error fetching products:",error);
      setError("Unable to load products. Please try again.")
    })
    .finally(() =>{
      setLoading(false);
    });
  },[]);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlist, setWishlist] = useState(()=>{
    const savedWishlist = localStorage.getItem("wishlist");
    return savedWishlist?JSON.parse(savedWishlist) :[];
  })

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [selectedCategory, setSelectedCategory] = useState("All");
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

  // Save wishlist to local storage

  useEffect(()=>{
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  },[wishlist]);

  useEffect(() => {
  if (location.pathname === "/" && location.hash) {
    const sectionId = location.hash.slice(1);

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth"
    });
  }
}, [location]);

const total = cart.reduce((sum, item) => {
  return sum + item.price * item.quantity;
}, 0);


 
return (
  <Routes>
    <Route
      path="/"
      element={
        <>
          {showCheckout ? (
            <Checkout
              cart={cart}
              total={total}
              setCart={setCart}
              onBack={() => setShowCheckout(false)}
            />
          ) : (
            <>
              <Navbar
                cart={cart}
                wishlist={wishlist}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
              />
              <Hero />

              <section id="home" className="max-w-7xl mx-auto px-8 py-10">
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
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="bg-white border border-slate-300 rounded-lg px-4 py-2"
                    >
                      <option value="All">All Categories</option>
                      <option value="Clothing">Clothing</option>
                      <option value="Accessories">Accessories</option>
                    </select>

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

                <div
                  id="products"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {loading ? (
  <p className="text-center text-slate-500 col-span-full">
    Loading products...
  </p>
) : error ? (
  <p className="text-center text-red-500 col-span-full">
    {error}
  </p>
) : sortedProducts.length === 0 ? (
  <p className="text-center text-slate-500 col-span-full">
    No Products found.
  </p>
     ) : ( sortedProducts.map((product) => (
                      <ProductCard
                        product={product}
                        key={product.id}
                        setCart={setCart}
                        wishlist={wishlist}
                        setWishlist={setWishlist}
                      />
                    ))
                  )}
                </div>
              </section>

              <Wishlist
                wishlist={wishlist}
                setWishlist={setWishlist}
                setCart={setCart}
              />

              <Cart
                cart={cart}
                setCart={setCart}
                total={total}
                onCheckout={() => setShowCheckout(true)}
              />
              <Footer />
            </>
          )}
        </>
      }
    />

    <Route path="/about" element={<><Navbar 
    cart={cart}
    wishlist={wishlist}
    searchTerm={searchTerm}
    setSearchTerm={setSearchTerm} />
    <About />
    <Footer /></> }/>
    <Route path="/admin/login"element={<AdminLogin/>}/>
    <Route path="/admin" element={<AdminDashBoard/>}/>
    <Route path="/payment-success" element={<PaymentSuccess />}/>
    <Route path="/payment-failure" element={<PaymentFailure />}
/>
</Routes>
);
}
export default App;