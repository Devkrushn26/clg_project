import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { fetchCoursePayments } from "@/store/slice/paymentSlice";
import { fetchCartItems, removeCartItem } from "@/store/slice/cartSlice";

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

function TestCheckOut({
  totalPrice,
  checkedCourses,
}: {
  totalPrice: number;
  checkedCourses: number[];
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const dispatch = useDispatch();

  const handleTestPayment = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const userToken = localStorage.getItem("token");
      
      if (!userToken) {
        throw new Error("Please login first");
      }

      // Call test payment endpoint
      const response = await axios.post(
        `${BASE_URL}/payment/test_payment/`,
        {
          totalPrice: Number(totalPrice),
          checkedCourses: checkedCourses,
        },
        {
          headers: {
            Authorization: `Bearer ${userToken}`,
          },
        }
      );

      if (response.data.success) {
        setSuccess(true);
        
        // Refresh payments and cart
        await dispatch(fetchCoursePayments(userToken));
        
        // Remove purchased items from cart
        for (const courseId of checkedCourses) {
          await dispatch(removeCartItem({ token: userToken, id: courseId }));
        }
        
        // Refresh cart
        await dispatch(fetchCartItems(userToken));
        
        // Show success message
        alert(`✅ Payment Successful!\n\n${response.data.message}\n\nYou can now watch the course videos!`);
        
        // Redirect to my courses page
        setTimeout(() => {
          window.location.href = "/payment/myCourses";
        }, 2000);
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || error.message || "Payment failed";
      setError(errorMessage);
      alert(`❌ Payment Failed: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {totalPrice > 0 && (
        <div className="space-y-2">
          <button
            className="h-12 w-full bg-green-500 rounded focus:outline-none text-white hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
            onClick={handleTestPayment}
            disabled={loading || checkedCourses.length === 0}
          >
            {loading ? "Processing..." : `💳 Test Payment Rs. ${totalPrice.toFixed(2)}`}
          </button>
          <p className="text-xs text-gray-500 text-center">
            Test mode - No real payment required
          </p>
        </div>
      )}
      
      {error && (
        <div className="mt-2 p-2 bg-red-100 text-red-700 rounded text-sm">
          {error}
        </div>
      )}
      
      {success && (
        <div className="mt-2 p-2 bg-green-100 text-green-700 rounded text-sm">
          Payment successful! Redirecting...
        </div>
      )}
    </div>
  );
}

export default TestCheckOut;
