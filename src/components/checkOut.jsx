
import { useState } from "react";
import { CheckCircle } from "lucide-react";

function Checkout({ cart, total, setCart, onBack }) {
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderTotal, setOrderTotal] = useState(0);
  const [orderId, setOrderId] = useState("");
  const [orderDate, setOrderDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (
      !customer.name.trim() ||
      !customer.email.trim() ||
      !customer.phone.trim() ||
      !customer.address.trim()
    ) {
      alert("Please fill in all customer details.");
      return;
    }

    if (!/^[0-9]{10}$/.test(customer.phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!cart || cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/orders`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            customer,
            paymentMethod,
            items: cart.map((item) => ({
              productId: item.id,
              quantity: item.quantity
            }))
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to place order.");
      }

      // eSewa payment
      if (paymentMethod === "eSewa") {
        const form = document.createElement("form");

        form.method = "POST";
        form.action = data.paymentUrl;

        Object.entries(data.paymentData).forEach(([key, value]) => {
          const input = document.createElement("input");

          input.type = "hidden";
          input.name = key;
          input.value = value;

          form.appendChild(input);
        });

        document.body.appendChild(form);
        form.submit();

        return;
      }

      // Cash on Delivery
      if (paymentMethod === "COD") {
        setOrderTotal(data.order.totalAmount);
        setOrderId(data.order._id);
        setOrderDate(
          new Date(data.order.createdAt).toLocaleString()
        );

        setOrderPlaced(true);
        setCart([]);
      }
    } catch (error) {
      alert(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Order confirmation screen
  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-lg w-full text-center">

          <CheckCircle
            size={65}
            className="text-green-500 mx-auto mb-4"
          />

          <h1 className="text-3xl font-bold text-slate-800 mb-3">
            Order Confirmed!
          </h1>

          <p className="text-slate-600 mb-6">
            Thank you for shopping with BroSis Clo.
            Your order has been placed successfully.
          </p>

          <div className="bg-slate-50 rounded-xl p-5 text-left space-y-3 mb-6">

            <div className="flex justify-between gap-3">
              <span className="text-slate-500">Order ID</span>
              <span className="font-semibold break-all text-right">
                {orderId}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Order Date</span>
              <span className="font-semibold text-right">
                {orderDate}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Customer</span>
              <span className="font-semibold">
                {customer.name}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Payment Method</span>
              <span className="font-semibold">
                Cash on Delivery
              </span>
            </div>

            <div className="flex justify-between border-t pt-3">
              <span className="font-bold">Total Amount</span>
              <span className="font-bold text-blue-600">
                Rs. {orderTotal}
              </span>
            </div>

          </div>

          <button
            onClick={onBack}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Back to Shopping
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">

      <div className="max-w-6xl mx-auto">

        <button
          onClick={onBack}
          className="text-blue-600 font-semibold mb-6 hover:underline"
        >
          ← Back to Shopping
        </button>

        <h1 className="text-3xl font-bold text-slate-800 mb-8">
          Checkout
        </h1>

        <form
          onSubmit={handlePlaceOrder}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >

          {/* Customer details */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">

            <h2 className="text-xl font-bold text-slate-800 mb-6">
              Customer Information
            </h2>

            <div className="space-y-5">

              <div>
                <label className="block font-medium mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={customer.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={customer.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={customer.phone}
                  onChange={handleChange}
                  placeholder="10-digit phone number"
                  maxLength="10"
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-2">
                  Delivery Address
                </label>

                <textarea
                  name="address"
                  value={customer.address}
                  onChange={handleChange}
                  placeholder="Enter your complete delivery address"
                  rows="4"
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

            </div>

            {/* Payment method */}
            <div className="mt-8">

              <h2 className="text-xl font-bold text-slate-800 mb-4">
                Payment Method
              </h2>

              <div className="space-y-3">

                <label className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer hover:bg-slate-50">
                  <input
                    type="radio"
                    name="payment"
                    value="COD"
                    checked={paymentMethod === "COD"}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value)
                    }
                    className="w-4 h-4 accent-blue-600"
                  />

                  <span className="font-medium">
                    Cash on Delivery
                  </span>
                </label>

                <label className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer hover:bg-slate-50">
                  <input
                    type="radio"
                    name="payment"
                    value="eSewa"
                    checked={paymentMethod === "eSewa"}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value)
                    }
                    className="w-4 h-4 accent-green-600"
                  />

                  <span className="font-medium">
                    eSewa
                  </span>
                </label>

              </div>
            </div>

          </div>

          {/* Order summary */}
          <div className="bg-white rounded-2xl shadow p-6 h-fit">

            <h2 className="text-xl font-bold text-slate-800 mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6">

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between gap-3"
                >
                  <div>
                    <p className="font-medium text-slate-800">
                      {item.name}
                    </p>

                    <p className="text-sm text-slate-500">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold whitespace-nowrap">
                    Rs. {item.price * item.quantity}
                  </p>
                </div>
              ))}

            </div>

            <div className="border-t pt-4 flex justify-between mb-6">
              <span className="font-bold text-lg">
                Total
              </span>

              <span className="font-bold text-lg text-blue-600">
                Rs. {total}
              </span>
            </div>

            <button
              type="submit"
              disabled={loading || cart.length === 0}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading
                ? "Processing..."
                : paymentMethod === "eSewa"
                  ? "Pay with eSewa"
                  : "Place Order"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default Checkout;
