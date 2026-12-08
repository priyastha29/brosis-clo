
function Wishlist({ wishlist, setWishlist, setCart }) {
  return (
    <div
      id="wishlist"
      className="px-4 sm:px-8 py-12 bg-slate-50"
    >
      <h2 className="text-3xl font-extrabold text-slate-900 mb-8">
        My Wishlist ❤️
      </h2>

      {wishlist.length === 0 ? (
        <p className="text-slate-500 text-lg">
          Your wishlist is empty.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md p-4"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-56 object-cover rounded-xl"
              />

              <h3 className="text-xl font-bold mt-4">
                {product.name}
              </h3>

              <p className="text-amber-600 font-bold mt-2">
                Rs. {product.price}
              </p>

              <div className="flex gap-3 mt-5">
                <button
                  onClick={() =>
                    setWishlist((prev) =>
                      prev.filter(
                        (item) => item.id !== product.id
                      )
                    )
                  }
                  className="flex-1 border border-red-500 text-red-500 py-2 rounded-lg hover:bg-red-500 hover:text-white transition duration-200"
                >
                  Remove
                </button>

                <button
                  onClick={() =>
                    setCart((prev) => {
                      const existing = prev.find(
                        (item) => item.id === product.id
                      );

                      if (existing) {
                        return prev.map((item) =>
                          item.id === product.id
                            ? {
                                ...item,
                                quantity: item.quantity + 1,
                              }
                            : item
                        );
                      }

                      return [
                        ...prev,
                        { ...product, quantity: 1 },
                      ];
                    })
                  }
                  className="flex-1 bg-slate-900 text-white py-2 rounded-lg hover:bg-amber-500 hover:text-slate-900 transition duration-200"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
