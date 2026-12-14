
import { useEffect, useState } from "react";

function PaymentSuccess() {
  const [message, setMessage] = useState("Verifying your payment...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const encodedData = params.get("data");

        if (!encodedData) {
          throw new Error("Payment response not found.");
        }

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/orders/verify-esewa`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              data: encodedData
            })
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message);
        }

        setMessage("Payment successful! Your order is confirmed.");

      } catch (error) {
        setMessage(error.message || "Payment verification failed.");
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md w-full">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">
          {loading ? "Please wait..." : "Payment Status"}
        </h1>

        <p className="text-slate-600">
          {message}
        </p>
      </div>
    </div>
  );
}

export default PaymentSuccess;
