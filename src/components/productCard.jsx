import { useState, useEffect } from "react";

function ProductCard({product,setCart}){
  const[showDetails, setShowDetails] = useState(false);
  const[added, setAdded] = useState(false);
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
return (
  <div className="group rounded-2xl p-4 bg-white shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 w-full max-w-sm mx-auto">

    <div className="overflow-hidden rounded-xl bg-slate-100">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
      />
    </div>

    <p className="text-sm text-slate-500 mt-4">
      {product.category}
    </p>

    <h2 className="text-lg font-bold text-slate-900 mt-1">
      {product.name}
    </h2>
    

    <h3 className="text-xl font-bold text-amber-600 mt-2 mb-4">
      Rs. {product.price}
    </h3>

    <button
      onClick={handleAddToCart}disabled={added} 
      className="w-full bg-slate-900 text-white font-semibold py-3 rounded-xl hover:bg-amber-500 hover:text-slate-900 transition duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {added ? "Added!" : "Add to Cart"}
    </button>
    {added&&(
      <p className="text-green-600 text-sm font-semibold mt-2 text-center animate-[slideInFromRight_0.4s_ease-out]">Added to Cart!</p>
    )}
   
    <button onClick={()=>setShowDetails(true)}className="w-full mt-2 border border-slate-900 text-slate-900 font-semibold py-3 rounded-xl hover:bg-slate-900 hover:text-white transition-all duration-300 active:scale-95">
      View Details
    </button>
{showDetails && (
  <div onClick={()=>setShowDetails(false)}className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
    <div onClick={(e)=>e.stopPropagation()}className="bg-white rounded-2xl p-6 max-w-md w-full">
      <img src={product.image} alt={product.name} className="w-full h-56 object-cover rounded-xl"/>
      <h2 className="text-2xl font-bold mt-4">{product.name}</h2>
      <p className="text-slate-500 mt-2">Category: {product.category}</p>
      <p className="text-slate-600 mt-2 leading-relaxed">
  {product.description}
</p>
      <p className="text-xl font-bold text-amber-600 mt-3">Rs. {product.price}</p>
     <button
  disabled={added}
  onClick={() => {
    handleAddToCart();
    setShowDetails(false);
  }}
  className="w-full bg-amber-500 text-slate-900 font-semibold py-3 rounded-xl hover:bg-amber-400 transition-all duration-300 active:scale-95 disabled:opacity-50"
>
  {added ? "Added!" : "Add to Cart"}
</button>
    {added&&(
      <p className="text-green-600 text-sm font-semibold mt-2 text-center animate-[slideInFromRight_0.4s_ease-out]">Added to Cart!</p>
    )}
      <button onClick={()=>setShowDetails(false)} className="w-full mt-2 bg-slate-900 text-white py-3 rounded-xl hover:bg-amber-500 hover:text-slate-900 transition">Close</button>
    </div>
  </div>
)}
  </div>
);
}
export default ProductCard;