import { Search ,ShoppingCart} from "lucide-react";
function Navbar({ cart, searchTerm, setSearchTerm }) {
  const cartCount = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

    function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

  return (
   <nav className="sticky top-0 z-50 bg-slate-900 text-white flex flex-col md:flex-row justify-between items-center gap-4 px-4 md:px-8 py-5 shadow-md">

      <h1 className="text-2xl font-extrabold tracking-wide">
        BroSis Clo<span className="text-amber-400">.</span>
      </h1>

      <div className="flex flex-wrap items-center gap-6">

  
      <button onClick={() => scrollToSection("home")} className="hover:text-amber-400 transition duration-200 font-medium">
  Home
</button>

<button onClick={() => scrollToSection("products")} className="hover:text-amber-400 transition duration-200 font-medium">
  Products
</button>

<button
  onClick={() => scrollToSection("cart")}
  className="flex items-center gap-2 hover:text-amber-400 transition duration-200 font-medium"
>
  <ShoppingCart size={20} />
  Cart
  <span className="bg-amber-400 text-slate-900 text-xs font-bold px-2 py-1 rounded-full">
    {cartCount}
  </span>
</button>

<div className="flex items-center bg-white rounded-lg px-3 focus-within:ring-2 focus-within:ring-amber-400">
  <Search size={18} className="text-slate-400"/>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-48 px-3 py-2 text-slate-900 outline-none rounded-lg"

        />
</div>
      </div>
    </nav>
  );
}

export default Navbar;
