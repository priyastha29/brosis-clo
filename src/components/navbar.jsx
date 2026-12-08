
import { Search, ShoppingCart, Heart, Menu, X} from "lucide-react";
import { Link, useNavigate, useLocation} from "react-router-dom";
import { useState } from "react";
function Navbar({ cart = [], wishlist = [], searchTerm, setSearchTerm }) {
const navigate =useNavigate();
const location = useLocation();
const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  const wishlistCount = wishlist.length;

function scrollToSection(id) {
  setMenuOpen(false)
  if (id === "home") {
    if (location.pathname !== "/") {
      navigate("/");
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }
    return;
  }

  if (location.pathname !== "/") {
    navigate(`/#${id}`);
  } else {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });
  }
}
  return (
    <nav className="sticky top-0 z-50 bg-[#14243A] text-white shadow-lg">

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-5 px-6 py-4">

        {/* Brand */}
        <div className="flex justify-between items-center w-full lg:w-auto">
 <Link
  to="/"
  onClick={() => {
    setMenuOpen(false);

    if (location.pathname === "/") {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }
  }}
  className="text-2xl font-extrabold tracking-wide"
>
  BroSis Clo<span className="text-[#8EABC8]">.</span>
</Link>

  <button
    onClick={() => setMenuOpen(!menuOpen)}
    className="lg:hidden"
  >
    {menuOpen ? <X size={26} /> : <Menu size={26} />}
  </button>
</div>

        {/* Navigation links */}
       <div className={`${menuOpen ? "flex" : "hidden"} lg:flex flex-col lg:flex-row flex-wrap justify-center items-center gap-5 lg:gap-7 text-sm font-medium w-full lg:w-auto`}>

          <button
            onClick={() => scrollToSection("home")}
            className="hover:text-[#8EABC8] transition duration-300"
          >
            Home
          </button>

          <button
            onClick={() => scrollToSection("products")}
            className="hover:text-[#8EABC8] transition duration-300"
          >
            Products
          </button>

          <Link
            to="/about" onClick={()=>setMenuOpen(false)}
            className="hover:text-[#8EABC8] transition duration-300"
          >
            About
          </Link>

          {/* Wishlist */}
          <button
            onClick={() => scrollToSection("wishlist")}
            className="flex items-center gap-2 hover:text-[#8EABC8] transition duration-300"
          >
            <Heart size={18} />
            Wishlist
            <span className="bg-[#587A9E] text-white text-xs px-2 py-1 rounded-full">
              {wishlistCount}
            </span>
          </button>

          {/* Cart */}
          <button
            onClick={() => scrollToSection("cart")}
            className="flex items-center gap-2 hover:text-[#8EABC8] transition duration-300"
          >
            <ShoppingCart size={18} />
            Cart
            <span className="bg-[#E8EDF2] text-[#14243A] text-xs px-2 py-1 rounded-full font-bold">
              {cartCount}
            </span>
          </button>
          <div className="flex items-center gap-2 bg-white text-[#14243A] px-4 py-2.5 rounded-full shadow-sm focus-within:ring-2 focus-within:ring-[#8EABC8]">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="outline-none w-36 md:w-44 text-sm bg-transparent"
          />
        </div>

        </div>

        {/* Search */}
        

      </div>
    </nav>
  );
}

export default Navbar;
