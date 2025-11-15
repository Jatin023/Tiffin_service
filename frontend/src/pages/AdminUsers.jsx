import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function AdminUsers() {
  const [subs, setSubs] = useState([]);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await API.get("/subscriptions/admin/users");
        setSubs(res.data.users || []);
        setTotalRevenue(res.data.totalRevenue || 0);
      } catch (err) {
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-600">
        Loading subscribed users...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6 border border-emerald-100">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-emerald-700 flex items-center gap-2">
            👥 Subscribed Users Overview
          </h1>
          <Link
            to="/admin/dashboard"
            className="bg-emerald-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-emerald-600 transition"
          >
            <ArrowLeft size={16} /> Back
          </Link>
        </div>

        
        <div className="text-right text-lg font-semibold text-gray-700 mb-4">
          💰 Total Revenue:{" "}
          <span className="text-emerald-700">₹{totalRevenue}</span>
        </div>

         
        {subs.length === 0 ? (
          <p className="text-center text-gray-500">No subscriptions found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-emerald-100 text-gray-700">
                <tr>
                  <th className="border p-2 text-left">#</th>
                  <th className="border p-2 text-left">User Name</th>
                  <th className="border p-2 text-left">Email</th>
                  <th className="border p-2 text-left">Tiffin Center</th>
                  <th className="border p-2 text-center">Plan Duration</th>
                  <th className="border p-2 text-center">Frequency</th>
                  <th className="border p-2 text-center">Price (₹)</th>
                </tr>
              </thead>
              <tbody>
                {subs.map((u, idx) => (
                  <tr key={idx} className="hover:bg-emerald-50">
                    <td className="border p-2 text-gray-600 text-center">
                      {idx + 1}
                    </td>
                    <td className="border p-2">{u.user?.name || "N/A"}</td>
                    <td className="border p-2">{u.user?.email || "N/A"}</td>
                    <td className="border p-2">
                      {u.tiffin || "Not Available"}
                    </td>
                    <td className="border p-2 text-center">
                      {u.plan?.duration || "N/A"}
                    </td>
                    <td className="border p-2 text-center">
                      {u.plan?.frequency || "N/A"}
                    </td>
                    <td className="border p-2 text-center font-semibold text-emerald-700">
                      ₹{u.plan?.price || 0}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
