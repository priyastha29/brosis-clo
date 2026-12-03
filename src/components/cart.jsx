
function Cart({ cart, setCart,total,onCheckout }) {

  // Remove a product from the cart
  function removeFromCart(id) {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  }
  function clearCart(){
    setCart([])
  }

  // Increase product quantity
  function increaseQuantity(id) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  // Decrease product quantity
  function decreaseQuantity(id) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  }

  

  return (
    <>
     <div id="cart" className="bg-slate-50 px-4 sm:px-8 py-12 mt-10">
  <h1 className="text-3xl font-extrabold text-slate-900 mb-8">
    Your Cart
  </h1>


      {cart.length === 0 ? (
       <div className="bg-white p-8 rounded-xl shadow-md text-center">
  <h2 className="text-xl font-bold text-slate-800 mb-2">
    Your cart is empty
  </h2>

  <p className="text-slate-500">
    Looks like you haven't added anything yet.
  </p>
</div>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="mb-4 p-5 bg-white shadow-md rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:shadow-lg transition-all duration-300">
<div className="flex items-center gap-4"><img
  src={item.image}
  alt={item.name}
  className="w-20 h-20 object-cover rounded-lg"
/>
<div>
              <h3 className="text-lg font-bold">
                {item.name}
              </h3>

              <p>
                Price: Rs. {item.price}
              </p>

              

              <p>
                Subtotal: Rs. {item.price * item.quantity}
              </p>
              </div>
              </div>
<div className="flex items-center gap-3">
       <button
  onClick={() => decreaseQuantity(item.id)}
  disabled={item.quantity === 1}
  className="px-4 py-2 bg-slate-200 rounded-lg hover:bg-slate-300 transition-all duration-200 active:scale-90 disabled:opacity-40 disabled:cursor-not-allowed"
>
  -
</button>
<span className="font-bold text-lg min-w-6 text-center">{item.quantity}</span>
              <button
  onClick={() => increaseQuantity(item.id)}
  className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-amber-500 hover:text-slate-900 transition-all duration-200 active:scale-90"
>
  +
</button>

              <button
                onClick={() => removeFromCart(item.id)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 active:scale-95"
              >
                Remove
              </button>
              </div>

            </div>
          )) 
          }
       <button
  onClick={clearCart}
  className="mb-4 px-5 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-all duration-300 active:scale-95"
>
  Clear Cart
</button>
       
<div className="mb-4 p-6 bg-white shadow-lg rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
  <h2 className="text-xl font-bold text-slate-900">
    Grand Total
  </h2>

  <span className="text-3xl font-extrabold text-amber-600">
    Rs. {total}
  </span>
</div>
<button
  onClick={onCheckout}
  className="w-full mt-4 bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-amber-500 hover:text-slate-900 transition-all duration-300 active:scale-[0.98]"
>
  Proceed to Checkout →
</button>
        </>
      )}
      </div>
    </>
    
  );
}

export default Cart;
