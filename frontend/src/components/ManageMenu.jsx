import React, { useState, useEffect } from "react";
import API from "../api/axios";
import { motion } from "framer-motion";

export default function ManageMenu() {
  const [tiffins, setTiffins] = useState([]);
  const [selectedTiffin, setSelectedTiffin] = useState("");
  const [menu, setMenu] = useState({
    name: "",
    mealType: "",
    price: "",
    description: "",
    imageFile: null,
    day: "",
  });
  const [pricePlans, setPricePlans] = useState({
    frequency: "monthly",
    duration: "one-time",
    price: "",
    weekdays: [],
  });

  useEffect(() => {
    const fetchTiffins = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get("/tiffins/my", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTiffins(res.data);
      } catch (error) {
        console.error("Error fetching tiffins:", error.response?.data || error);
      }
    };
    fetchTiffins();
  }, []);

   
  const addMenu = async (e) => {
    e.preventDefault();
    if (!selectedTiffin) return alert("Select a tiffin center");

    const fd = new FormData();
    fd.append("name", menu.name);
    fd.append("mealType", menu.mealType);
    fd.append("price", menu.price);
    fd.append("description", menu.description);
    fd.append("day", menu.day);

    if (menu.imageFile) fd.append("image", menu.imageFile);

    try {
      const token = localStorage.getItem("token");
      await API.post(`/menu/${selectedTiffin}`, fd, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      alert("✅ Menu added successfully!");
      setMenu({
        name: "",
        mealType: "",
        price: "",
        description: "",
        imageFile: null,
        day: "",
      });
    } catch (err) {
      alert("❌ Failed to add menu item.");
    }
  };

  const updatePricePlans = async (e) => {
    e.preventDefault();
    if (!selectedTiffin) return alert("Select a tiffin center");

    try {
      const token = localStorage.getItem("token");
      const formatted = {
        typeName: pricePlans.duration,
        frequency: pricePlans.frequency,
        pricePerPlate: pricePlans.price,
        weekdays: pricePlans.weekdays,
      };
      await API.put(
        `/tiffins/${selectedTiffin}/priceplans`,
        { pricePlans: [formatted] },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("✅ Price plan saved successfully!");
    } catch (err) {
      alert("❌ Failed to save price plan.");
    }
  };

  const toggleWeekday = (d) => {
    setPricePlans((prev) => {
      const sel = prev.weekdays.includes(d)
        ? prev.weekdays.filter((x) => x !== d)
        : [...prev.weekdays, d];
      return { ...prev, weekdays: sel };
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 p-8">
      <h2 className="text-4xl font-bold text-emerald-700 text-center mb-10">
        🧑‍🍳 Manage Menu & Price Plans
      </h2>

       
      <div className="bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-md border border-emerald-200 mb-10">
        <label className="block text-emerald-700 font-semibold mb-2 text-lg">
          Select Tiffin Center
        </label>
        <select
          className="w-full md:w-1/2 p-3 border border-emerald-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none bg-white"
          value={selectedTiffin}
          onChange={(e) => setSelectedTiffin(e.target.value)}
        >
          <option value="">-- Choose Your Center --</option>
          {tiffins.map((t) => (
            <option key={t._id} value={t._id}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur-md border border-emerald-200 p-8 rounded-2xl shadow-lg mb-10"
      >
        <h3 className="text-2xl font-semibold text-emerald-700 mb-6">
          🍛 Add Menu Item
        </h3>

        <form
          onSubmit={addMenu}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <input
            type="text"
            placeholder="Dish Name"
            className="p-3 border border-emerald-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            value={menu.name}
            onChange={(e) => setMenu({ ...menu, name: e.target.value })}
            required
          />

          <select
            className="p-3 border border-emerald-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            value={menu.mealType}
            onChange={(e) => setMenu({ ...menu, mealType: e.target.value })}
            required
          >
            <option value="">Select Meal Type</option>
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
          </select>

          <select
            className="p-3 border border-emerald-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            value={menu.day}
            onChange={(e) => setMenu({ ...menu, day: e.target.value })}
            required
          >
            <option value="">Select Day</option>
            {[
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ].map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Price (₹)"
            className="p-3 border border-emerald-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            value={menu.price}
            onChange={(e) => setMenu({ ...menu, price: e.target.value })}
            required
          />

          <textarea
            placeholder="Description (optional)"
            className="p-3 border border-emerald-300 rounded-xl md:col-span-2 focus:ring-2 focus:ring-emerald-500 outline-none"
            value={menu.description}
            onChange={(e) => setMenu({ ...menu, description: e.target.value })}
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setMenu({ ...menu, imageFile: e.target.files[0] })}
            className="md:col-span-2"
          />

          {menu.imageFile && (
            <img
              src={URL.createObjectURL(menu.imageFile)}
              alt="preview"
              className="w-28 h-28 rounded-lg object-cover shadow border border-emerald-300"
            />
          )}

          <button
            type="submit"
            className="bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition md:col-span-2 lg:col-span-3"
          >
             Add Menu Item
          </button>
        </form>
      </motion.div>

       
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur-md border border-emerald-200 p-8 rounded-2xl shadow-lg"
      >
        <h3 className="text-2xl font-semibold text-emerald-700 mb-6">
          💰 Configure Price Plans
        </h3>

        <form
          onSubmit={updatePricePlans}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <select
            className="p-3 border border-emerald-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            value={pricePlans.frequency}
            onChange={(e) =>
              setPricePlans({ ...pricePlans, frequency: e.target.value })
            }
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="half-month">Half-Month</option>
            <option value="monthly">Monthly</option>
          </select>

          <select
            className="p-3 border border-emerald-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            value={pricePlans.duration}
            onChange={(e) =>
              setPricePlans({ ...pricePlans, duration: e.target.value })
            }
          >
            <option value="one-time">One Time</option>
            <option value="two-time">Two Times</option>
            <option value="three-time">Three Times</option>
          </select>

          <input
            type="number"
            placeholder="Total Price (₹)"
            className="p-3 border border-emerald-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            value={pricePlans.price}
            onChange={(e) =>
              setPricePlans({ ...pricePlans, price: e.target.value })
            }
            required
          />

          
          <div className="md:col-span-2">
            <label className="font-medium text-emerald-700 mb-2 block">
              Select Active Days:
            </label>
            <div className="flex flex-wrap gap-3">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                <label
                  key={day}
                  className={`cursor-pointer px-3 py-2 rounded-lg border transition ${
                    pricePlans.weekdays.includes(day)
                      ? "bg-emerald-100 border-emerald-500 text-emerald-700 font-semibold"
                      : "bg-white border-emerald-300 text-gray-700"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={pricePlans.weekdays.includes(day)}
                    onChange={() => toggleWeekday(day)}
                    className="hidden"
                  />
                  {day}
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition md:col-span-2 lg:col-span-3"
          >
             Save Price Plan
          </button>
        </form>
      </motion.div>
    </div>
  );
}
