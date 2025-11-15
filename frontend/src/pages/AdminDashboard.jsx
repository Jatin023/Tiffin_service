import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [tiffins, setTiffins] = useState([]);
  const [expandedTiffin, setExpandedTiffin] = useState(null);
  const [form, setForm] = useState({
    name: "",
    location: "",
    contactNumber: "",
    ownerName: "",
  });

  const [editMode, setEditMode] = useState(null);
  const [menuEdit, setMenuEdit] = useState(null);

  const [menuForm, setMenuForm] = useState({
    name: "",
    price: "",
    mealType: "",
    description: "",
    day: "",
    imageFile: null,
  });

  // Fetch admin tiffins
  const fetchTiffins = async () => {
    try {
      const res = await API.get("/tiffins/my");
      setTiffins(res.data);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  useEffect(() => {
    fetchTiffins();
  }, []);

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editMode) {
        await API.put(`/tiffins/${editMode}`, form);
        alert("Updated!");
      } else {
        await API.post("/tiffins", form);
        alert("Created!");
      }

      setForm({ name: "", location: "", contactNumber: "", ownerName: "" });
      setEditMode(null);
      fetchTiffins();
    } catch (err) {
      console.error(err);
      alert("Failed");
    }
  };

  const handleEdit = (tiffin) => {
    setForm({
      name: tiffin.name,
      location: tiffin.location || "",
      contactNumber: tiffin.contactNumber || "",
      ownerName: tiffin.ownerName || "",
    });
    setEditMode(tiffin._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete?")) return;
    try {
      await API.delete(`/tiffins/${id}`);
      fetchTiffins();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleExpand = (id) => {
    setExpandedTiffin(expandedTiffin === id ? null : id);
  };

  const handleMenuEdit = (item) => {
    setMenuEdit(item._id);
    setMenuForm({
      name: item.name,
      price: item.price,
      mealType: item.mealType,
      description: item.description,
      day: item.day,
      imageFile: null,
    });
  };

  const handleMenuUpdate = async (e) => {
    e.preventDefault();

    const fd = new FormData();
    Object.entries(menuForm).forEach(([key, value]) => {
      if (value) fd.append(key, value);
    });

    try {
      await API.put(`/tiffins/menu/${menuEdit}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Menu updated!");
      setMenuEdit(null);
      setMenuForm({
        name: "",
        price: "",
        mealType: "",
        description: "",
        day: "",
        imageFile: null,
      });
      fetchTiffins();
    } catch (err) {
      console.error(err);
      alert("Failed");
    }
  };

  const handleMenuDelete = async (id) => {
    if (!window.confirm("Delete menu item?")) return;
    try {
      await API.delete(`/tiffins/menu/${id}`);
      fetchTiffins();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-emerald-50">

     
      <nav className="bg-emerald-600 text-white shadow-md flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold">
          Admin Dashboard — {user?.name || "Admin"}
        </h1>

        <div className="flex gap-4">
          <Link
            to="/admin/manage-menu"
            className="bg-white text-emerald-600 px-4 py-2 rounded-md font-semibold hover:bg-emerald-100 transition"
          >
            Manage Menu
          </Link>

          <Link
            to="/admin/users"
            className="bg-white text-emerald-600 px-4 py-2 rounded-md font-semibold hover:bg-emerald-100 transition"
          >
            👥 View Users
          </Link>

          <button
            onClick={logout}
            className="bg-red-600 px-4 py-2 rounded-md hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </nav>

 
      <div className="p-8">
        <div className="bg-white shadow-lg border border-emerald-200 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-emerald-700">
            {editMode ? "✏️ Edit Tiffin Center" : "➕ Create Tiffin Center"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <input
              className="border border-emerald-300 rounded-md p-2"
              placeholder="Tiffin Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />

            <input
              className="border border-emerald-300 rounded-md p-2"
              placeholder="Location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />

            <input
              className="border border-emerald-300 rounded-md p-2"
              placeholder="Contact Number"
              value={form.contactNumber}
              onChange={(e) =>
                setForm({ ...form, contactNumber: e.target.value })
              }
            />

            <input
              className="border border-emerald-300 rounded-md p-2"
              placeholder="Owner Name"
              value={form.ownerName}
              onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
            />

            <button
              type="submit"
              className="bg-emerald-600 text-white rounded-md py-2 hover:bg-emerald-700 transition"
            >
              {editMode ? "Update" : "Create"}
            </button>
          </form>
        </div>

        {/* MENU EDIT FORM */}
        {menuEdit && (
          <div className="bg-white border-l-4 border-yellow-400 shadow-lg rounded-xl p-6 mb-8">
            <h2 className="text-xl text-yellow-600 font-semibold mb-4">
               Edit Menu Item
            </h2>

            <form
              onSubmit={handleMenuUpdate}
              className="grid md:grid-cols-2 gap-4"
            >
              <input
                className="border p-2 rounded-md"
                placeholder="Name"
                value={menuForm.name}
                onChange={(e) =>
                  setMenuForm({ ...menuForm, name: e.target.value })
                }
                required
              />

              <input
                className="border p-2 rounded-md"
                placeholder="Price"
                type="number"
                value={menuForm.price}
                onChange={(e) =>
                  setMenuForm({ ...menuForm, price: e.target.value })
                }
                required
              />

              <select
                className="border p-2 rounded-md"
                value={menuForm.mealType}
                onChange={(e) =>
                  setMenuForm({ ...menuForm, mealType: e.target.value })
                }
                required
              >
                <option value="">Meal Type</option>
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
              </select>

              <select
                className="border p-2 rounded-md"
                value={menuForm.day}
                onChange={(e) =>
                  setMenuForm({ ...menuForm, day: e.target.value })
                }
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

              <textarea
                className="border p-2 rounded-md col-span-2"
                placeholder="Description"
                value={menuForm.description}
                onChange={(e) =>
                  setMenuForm({ ...menuForm, description: e.target.value })
                }
              />

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setMenuForm({ ...menuForm, imageFile: e.target.files[0] })
                }
                className="col-span-2"
              />

              <button
                type="submit"
                className="bg-yellow-500 text-white py-2 rounded-md hover:bg-yellow-600 col-span-2"
              >
                Update Menu
              </button>
            </form>
          </div>
        )}

      
        <div className="bg-white shadow-lg border border-emerald-200 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-emerald-700">
            Your Tiffin Centers
          </h2>

          {tiffins.length === 0 ? (
            <p className="text-gray-500">No tiffins found.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tiffins.map((tiffin) => (
                <div
                  key={tiffin._id}
                  className="p-4 border border-emerald-200 bg-emerald-50 rounded-lg shadow-sm"
                >
                  <h3 className="text-lg font-semibold text-emerald-700">
                    {tiffin.name}
                  </h3>

                  <p className="text-sm text-gray-600 mt-1">
                    📍 {tiffin.location || "Not specified"}
                  </p>

                  <p className="text-sm text-gray-600">
                    ☎️ {tiffin.contactNumber || "No contact"}
                  </p>

                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => toggleExpand(tiffin._id)}
                      className="text-sm bg-emerald-500 text-white px-3 py-1 rounded-md"
                    >
                      {expandedTiffin === tiffin._id
                        ? "Hide Details"
                        : "View Details"}
                    </button>

                    <button
                      onClick={() => handleEdit(tiffin)}
                      className="text-sm bg-yellow-500 text-white px-3 py-1 rounded-md"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(tiffin._id)}
                      className="text-sm bg-red-500 text-white px-3 py-1 rounded-md"
                    >
                      Delete
                    </button>
                  </div>

                  {/* Expanded Section */}
                  {expandedTiffin === tiffin._id && (
                    <div className="mt-4 bg-white p-3 rounded-lg shadow-inner">
                      <h4 className="text-lg font-semibold text-emerald-700 mb-2">
                        🍱 Menu Items
                      </h4>

                      {tiffin.menu?.length ? (
                        <table className="min-w-full text-sm border mb-4">
                          <thead className="bg-emerald-100">
                            <tr>
                              <th className="border p-2">Name</th>
                              <th className="border p-2">Meal</th>
                              <th className="border p-2">Day</th>
                              <th className="border p-2">Price</th>
                              <th className="border p-2">Image</th>
                              <th className="border p-2">Actions</th>
                            </tr>
                          </thead>

                          <tbody>
                            {tiffin.menu.map((item) => (
                              <tr key={item._id} className="text-center">
                                <td className="border p-2">{item.name}</td>
                                <td className="border p-2">{item.mealType}</td>
                                <td className="border p-2">{item.day}</td>
                                <td className="border p-2">₹{item.price}</td>

                                <td className="border p-2">
                                  {item.image && (
                                    <img
                                      src={item.image}
                                      alt="menu"
                                      className="w-16 h-16 object-cover mx-auto rounded-md"
                                    />
                                  )}
                                </td>

                                <td className="border p-2 flex gap-1 justify-center">
                                  <button
                                    onClick={() => handleMenuEdit(item)}
                                    className="bg-yellow-500 text-white px-2 py-1 rounded text-xs"
                                  >
                                    Edit
                                  </button>

                                  <button
                                    onClick={() => handleMenuDelete(item._id)}
                                    className="bg-red-500 text-white px-2 py-1 rounded text-xs"
                                  >
                                    Delete
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      ) : (
                        <p className="text-gray-500 text-sm">No menu items added.</p>
                      )}

                      <PricePlanSection pricePlans={tiffin.pricePlans} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

 
function PricePlanSection({ pricePlans }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-3 border-t border-emerald-300 pt-3">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center text-emerald-700 font-semibold text-lg"
      >
         Price Plans <span>{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="mt-2 overflow-x-auto">
          {pricePlans?.length ? (
            <table className="min-w-full text-sm border">
              <thead className="bg-emerald-100">
                <tr>
                  <th className="border p-2">Duration</th>
                  <th className="border p-2">Frequency</th>
                  <th className="border p-2">Price</th>
                </tr>
              </thead>

              <tbody>
                {pricePlans.map((plan, idx) => (
                  <tr key={idx} className="text-center hover:bg-emerald-50">
                    <td className="border p-2">{plan.duration}</td>
                    <td className="border p-2">{plan.frequency}</td>
                    <td className="border p-2">₹{plan.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-gray-500">No price plans added.</p>
          )}
        </div>
      )}
    </div>
  );
}
