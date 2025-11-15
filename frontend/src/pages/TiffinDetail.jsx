import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function TiffinDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tiffin, setTiffin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const fetchTiffin = async () => {
      try {
        const res = await API.get(`/tiffins/${id}`);
        setTiffin(res.data);
      } catch (err) {
        console.error("Error fetching tiffin details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTiffin();
  }, [id]);

  const handleSubscribe = async () => {
    if (!selectedPlan) return alert("Please select a plan!");

    setProcessing(true);

    try {
      const orderRes = await API.post("/subscriptions/create-order", {
        amount: selectedPlan.price,
      });

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: selectedPlan.price * 100,
        currency: "INR",
        name: tiffin.name,
        description: `Subscription - ${selectedPlan.duration}`,
        order_id: orderRes.data.id,

        handler: async function (response) {
          try {
            const token = localStorage.getItem("token");
            if (token)
              API.defaults.headers.common["Authorization"] = `Bearer ${token}`;

            await API.post("/subscriptions/confirm", {
              tiffinId: tiffin._id,
              plan: selectedPlan,
              paymentId: response.razorpay_payment_id,
            });

            alert(`Payment successful for ₹${selectedPlan.price}!`);
            sessionStorage.setItem("skipAuthCheckOnce", "true");

            setTimeout(() => {
              window.location.reload();
            }, 800);
          } catch (err) {
            alert("Server error while confirming payment.");
          }
        },

        prefill: { name: "Customer", email: "customer@example.com" },
        theme: { color: "#059669" }, // emerald
      };

      const razor = new window.Razorpay(options);
      razor.open();
    } catch (err) {
      alert("Payment failed.");
    } finally {
      setProcessing(false);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-lg text-emerald-700">
        Loading details...
      </div>
    );

  if (!tiffin)
    return (
      <div className="text-center text-emerald-700 mt-10">❌ Tiffin not found.</div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 p-6 md:p-10">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl border border-emerald-200 p-6">

        {/* HEADER */}
        <div className="flex justify-between items-center border-b pb-4 mb-4">
          <div>
            <h1 className="text-3xl font-bold text-emerald-700">{tiffin.name}</h1>

            <p className="text-gray-700 mt-1">
              📍 {tiffin.location} | ☎️ {tiffin.contactNumber}
            </p>

            <p className="text-sm text-gray-500">
              👨‍🍳 Owner: {tiffin.ownerName || "N/A"}
            </p>
          </div>
        </div>

        {/* MENU SECTION */}
        <section>
          <h2 className="text-2xl font-semibold text-emerald-700 mb-3">
            🍽️ Weekly Menu
          </h2>

          {tiffin.menu?.length ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tiffin.menu.map((item) => (
                <div
                  key={item._id}
                  className="border border-emerald-200 bg-emerald-50/40 rounded-xl p-4 shadow-sm hover:shadow-lg transition"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-40 object-cover rounded-md mb-3"
                  />

                  <h3 className="text-lg font-semibold text-emerald-700">
                    {item.name}
                  </h3>

                  <p className="text-sm text-gray-600">{item.mealType}</p>
                  <p className="text-sm text-gray-600">📅 {item.day}</p>

                  <p className="text-sm text-emerald-700 mt-1 font-bold">
                    ₹{item.price}
                  </p>

                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                    {item.description || "Delicious home-cooked meal!"}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No menu items available.</p>
          )}
        </section>

        {/* PRICE PLANS */}
        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-emerald-700 mb-3">
            💰 Price Plans
          </h2>

          {tiffin.pricePlans?.length ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tiffin.pricePlans.map((plan, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedPlan(plan)}
                  className={`border rounded-xl p-4 cursor-pointer transition shadow-sm ${
                    selectedPlan === plan
                      ? "border-emerald-600 bg-emerald-50"
                      : "border-emerald-200 hover:bg-emerald-50/50"
                  }`}
                >
                  <h3 className="text-lg font-semibold text-emerald-700">
                    {plan.duration}
                  </h3>

                  <p className="text-sm text-gray-600">
                    Frequency: {plan.frequency}
                  </p>

                  <p className="text-emerald-700 font-bold mt-2">
                    ₹{plan.price}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No price plans available.</p>
          )}
        </section>

        {/* SUBSCRIBE BTN */}
        {tiffin.pricePlans?.length > 0 && (
          <div className="mt-8 text-center">
            <button
              disabled={!selectedPlan || processing}
              onClick={handleSubscribe}
              className={`px-6 py-3 text-white rounded-lg text-lg font-semibold shadow-lg transition ${
                processing
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-emerald-600 hover:bg-emerald-700"
              }`}
            >
              {processing
                ? "Processing..."
                : selectedPlan
                ? `Subscribe ₹${selectedPlan.price}`
                : "Select a Plan"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
