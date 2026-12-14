
function PaymentFailure() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md w-full">
        <h1 className="text-2xl font-bold text-red-600 mb-4">
          Payment Failed
        </h1>

        <p className="text-slate-600 mb-6">
          Your payment was not completed. Your order has not been confirmed.
        </p>

        <button
          onClick={() => window.location.href = "/"}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default PaymentFailure;
