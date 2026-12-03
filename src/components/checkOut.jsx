import { useState } from "react";
import { CheckCircle } from "lucide-react";
function Checkout({ cart, total ,setCart, onBack}) {
    const[customer, setCustomer] = useState({
        name:"",
        email:"",
        phone:"",
        address:""
    });
    const[orderPlaced,setOrderPlaced] = useState(false);
    const[orderTotal,setOrderTotal] = useState(0);
    const[orderId,setOrderId] = useState("");
    const[orderDate,setOrderDate] = useState("");
    function handlePlaceOrder(e){
        e.preventDefault();
        if(
            !customer.name||
            !customer.email||
            !customer.phone||
            !customer.address
        ){
            alert("Please fill in all customer details.");
            return;
        }
        setOrderTotal(total);
        setOrderId("ORDER-"+crypto.randomUUID());
        setOrderDate(new Date().toLocaleString())
        setOrderPlaced(true);
        setCart([]);
        
    }
    if (orderPlaced) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-white shadow-xl rounded-3xl p-8 sm:p-10 text-center max-w-lg w-full border border-slate-200">
        <div className="flex justify-center mb-4">
  <CheckCircle
    size={64}
    className="text-green-500"
  />
</div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-green-600 mb-4">
          Order Placed Successfully!
        </h1>
        <p className="font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-3 mb-4">
  Order ID: {orderId}
</p>
<span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
  Order Confirmed
</span>
<p className="text-slate-500 text-sm mb-4">
  Order Date: {orderDate}
</p>

        <p className="text-slate-600 mb-2">
          Thank you, {customer.name}!
        </p>
        


        <p className="text-slate-600">
          Your order has been received.
        </p>
 <div className="text-left bg-slate-50 rounded-xl p-4 mt-5 space-y-3">
  <p className="font-semibold text-slate-800">
    Customer: {customer.name}
  </p>

  <p className="text-slate-600">
    Email: {customer.email}
  </p>

  <p className="text-slate-600">
    Phone: {customer.phone}
  </p>

  <p className="text-slate-600">
    Delivery Address: {customer.address}
  </p>
</div>

<div className="mt-5 pt-4 border-t border-slate-200 flex justify-between items-center">
  <span className="font-bold text-lg text-slate-900">Grand Total</span>
  <span className="font-extrabold text-2xl text-amber-600">
    Rs. {orderTotal}
  </span>
</div>
        <button
  onClick={onBack}
className="w-full mt-6 bg-slate-900 text-white px-6 py-4 rounded-xl font-bold hover:bg-amber-500 hover:text-slate-900 transition-all duration-300 active:scale-[0.98]"
>
  Back to Shopping
</button>
      </div>
    </div>
  );
}
  return (
    <div className="min-h-screen bg-slate-50 max-w-7xl mx-auto px-4 sm:px-6 py-12" >

      <h1 className="text-3xl font-extrabold text-slate-900 mb-8">
        Checkout
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Customer Information */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200" >
            <form onSubmit={handlePlaceOrder}>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-6 pb-3 border-b border-slate-200">
  Customer Information
</h2>
          <div className="space-y-4">
            <input type="text" placeholder="Full Name" required value={customer.name} onChange={(e)=>setCustomer({...customer,name:e.target.value})}
             className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition duration-200" />

           <input type="email" placeholder="Email Address" required value={customer.email} onChange={(e)=>setCustomer({...customer,email:e.target.value})}
            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition duration-200"/>

  <input
    type="tel"
    placeholder="Phone Number" required maxLength={10} pattern="[0-9]{10}" title="Please enter a valid 10-digit phone number" value={customer.phone} onChange={(e)=>setCustomer({...customer,phone:e.target.value})}
   className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition duration-200"
  />

  <textarea
    placeholder="Full Delivery Address"
    rows="4" required value={customer.address} onChange={(e)=>setCustomer({...customer,address:e.target.value})}
    className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition duration-200"
  />
  
  
  <div className="mt-6">
    <h3 className="font-bold text-lg mb-3">
        Payment Method
    </h3>
    <label className="flex items-center gap-3 rounded-lg p-4 cursor-pointer">
        <input type="radio" name="payment" value="COD" className="w-4 h-4 accent-amber-500"
         />
        <span>Cash on Delivery</span>
    </label>
    
  </div>
          </div>
          <button type="submit" className="w-full mt-6 bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-amber-500 hover:text-slate-900 transition-all duration-300 active:scale-[0.98]">Place Order</button>
        </form>
        </div>
        

        {/* Order Summary */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-6 pb-3 border-b border-slate-200">
            Order Summary
          </h2>
{cart.map((item) => (
  <div
    key={item.id}
    className="flex justify-between items-center gap-4 py-3 border-b border-slate-100"
  >
    <div>
      <p className="font-semibold text-slate-800">{item.name}</p>
      <p className="text-sm text-slate-500">
        Rs. {item.price} × {item.quantity}
      </p>
    </div>

    <p className="font-bold text-slate-900 whitespace-nowrap">
      Rs. {item.price * item.quantity}
    </p>
  </div>
))}

          <hr className="my-4" />
<div className="flex justify-between items-center mt-5 pt-4 border-t-2 border-slate-200">
  <p className="text-xl font-extrabold text-slate-900">
    Grand Total
  </p>
  <p className="text-2xl font-extrabold text-amber-600">
    Rs. {total}
  </p>
</div>
          
        </div>

      </div>
    </div>
  );
}

export default Checkout;