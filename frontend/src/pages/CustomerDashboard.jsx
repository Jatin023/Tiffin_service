import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

export default function CustomerDashboard() {
  const [tiffins, setTiffins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTiffins = async () => {
      try {
        const res = await API.get("/tiffins");
        setTiffins(res.data);
      } catch (err) {
        console.error("Error fetching tiffins:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTiffins();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen text-xl text-emerald-700">
        Loading tiffin centers...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 p-8">
       
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-emerald-700">
          🍱 Available Tiffin Centers
        </h1>

        <Link
          to="/customer/subscriptions"
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg shadow hover:bg-emerald-700 transition"
        >
          My Subscriptions
        </Link>
      </div>
 
      {tiffins.length === 0 ? (
        <p className="text-emerald-700 font-medium">No tiffin centers available yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tiffins.map((tiffin) => (
            <div
              key={tiffin._id}
              className="bg-white rounded-2xl border border-emerald-200 shadow hover:shadow-xl transition p-6 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-xl font-semibold text-emerald-700">
                  {tiffin.name}
                </h2>

                <p className="text-gray-700 mt-1">
                  📍 {tiffin.location || "Location not available"}
                </p>

                <p className="text-gray-700">☎️ {tiffin.contactNumber}</p>

                <p className="text-gray-600 mt-1 text-sm">
                  👨 Owner: {tiffin.ownerName || "N/A"}
                </p>

                {/* PRICE PLAN PREVIEW */}
                {tiffin.pricePlans?.length > 0 ? (
                  <div className="mt-3">
                    <p className="text-emerald-700 font-medium mb-1">
                      💰 Price Plans:
                    </p>

                    <ul className="text-sm text-gray-700 space-y-1">
                      {tiffin.pricePlans.slice(0, 2).map((plan, idx) => (
                        <li key={idx}>
                          {plan.duration} ({plan.frequency}) —{" "}
                          <span className="font-semibold text-emerald-700">₹{plan.price}</span>
                        </li>
                      ))}

                      {tiffin.pricePlans.length > 2 && (
                        <li className="text-emerald-600 font-medium">+ more...</li>
                      )}
                    </ul>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 mt-2">No price plans yet</p>
                )}
              </div>

              <div className="mt-5 flex justify-between items-center">
                <Link
                  to={`/tiffin/${tiffin._id}`}
                  className="bg-emerald-600 text-white px-4 py-2 rounded-lg shadow hover:bg-emerald-700 transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
