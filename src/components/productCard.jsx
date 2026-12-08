
import { useState, useEffect } from "react";

function ProductCard({
  product,
  setCart,
  wishlist = [],
  setWishlist
}) {
  const [showDetails, setShowDetails] = useState(false);
  const [added, setAdded] = useState(false);

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

  useEffect(() => {
    if (added) {
      const timer = setTimeout(() => {
        setAdded(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [added]);

  function handleAddToCart() {
    setCart((prevCart) => {
      const existingProduct = prevCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });

    setAdded(true);
  }

  function handleWishlist() {
    if (isWishlisted) {
      setWishlist((prev) =>
        prev.filter((item) => item.id !== product.id)
      );
    } else {
      setWishlist((prev) => [...prev, product]);
    }
  }

  return (
    <div className="group rounded-2xl p-4 bg-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 w-full max-w-sm mx-auto border border-slate-100">

      {/* Product Image */}
      <div className="relative overflow-hidden rounded-xl bg-[#E8EDF2]">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Wishlist Heart */}
        <button
          onClick={handleWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-md transition-all duration-200 hover:scale-110 ${
            isWishlisted
              ? "bg-red-500 text-white"
              : "bg-white text-slate-500 hover:text-red-500"
          }`}
        >
          {isWishlisted ? "♥" : "♡"}
        </button>

      </div>

      {/* Product Information */}
      <p className="text-sm text-[#587A9E] font-medium mt-4">
        {product.category}
      </p>

      <h2 className="text-lg font-bold text-[#14243A] mt-1">
        {product.name}
      </h2>

      <h3 className="text-xl font-bold text-[#294767] mt-2 mb-4">
        Rs. {product.price}
      </h3>

      {/* Add to Cart */}
      <button
        onClick={handleAddToCart}
        disabled={added}
        className="w-full bg-[#14243A] text-white font-semibold py-3 rounded-xl hover:bg-[#294767] transition duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {added ? "Added!" : "Add to Cart"}
      </button>

      {added && (
        <p className="text-green-600 text-sm font-semibold mt-2 text-center">
          Added to Cart!
        </p>
      )}

      {/* View Details */}
      <button
        onClick={() => setShowDetails(true)}
        className="w-full mt-2 border border-[#14243A] text-[#14243A] font-semibold py-3 rounded-xl hover:bg-[#E8EDF2] transition-all duration-300 active:scale-95"
      >
        View Details
      </button>

      {/* Product Details Modal */}
      {showDetails && (
        <div
          onClick={() => setShowDetails(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-56 object-cover rounded-xl"
            />

            <h2 className="text-2xl font-bold mt-4 text-[#14243A]">
              {product.name}
            </h2>

            <p className="text-slate-500 mt-2">
              Category: {product.category}
            </p>

            <p className="text-slate-600 mt-2 leading-relaxed">
              {product.description}
            </p>

            <p className="text-xl font-bold text-[#294767] mt-3">
              Rs. {product.price}
            </p>

            <button
              disabled={added}
              onClick={() => {
                handleAddToCart();
                setShowDetails(false);
              }}
              className="w-full bg-[#14243A] text-white font-semibold py-3 rounded-xl hover:bg-[#294767] transition-all duration-300 active:scale-95 disabled:opacity-50"
            >
              {added ? "Added!" : "Add to Cart"}
            </button>

            {added && (
              <p className="text-green-600 text-sm font-semibold mt-2 text-center">
                Added to Cart!
              </p>
            )}

            <button
              onClick={() => setShowDetails(false)}
              className="w-full mt-2 border border-[#14243A] text-[#14243A] py-3 rounded-xl hover:bg-[#E8EDF2] transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductCard;
