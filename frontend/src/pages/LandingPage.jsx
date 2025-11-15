import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white via-green-50 to-emerald-100">
      {/* 🌮 Navbar */}
      <nav className="flex justify-between items-center p-6 bg-white shadow-md">
        <h1 className="text-3xl font-bold text-emerald-600">
          Tiffin<span className="text-gray-800">Box</span>
        </h1>
        <div className="flex gap-4">
          <Link
            to="/login"
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-md transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="border border-emerald-500 text-emerald-600 px-4 py-2 rounded-md hover:bg-emerald-500 hover:text-white transition"
          >
            Register
          </Link>
        </div>
      </nav>

     
      <section className="flex flex-col md:flex-row items-center justify-center text-center md:text-left px-8 md:px-20 py-16">
         
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="md:w-1/2"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
            Fresh, Healthy, <br />
            <span className="text-emerald-600">Home-Cooked Tiffins</span>
          </h2>
          <p className="text-gray-600 mt-4 text-lg">
            Daily delicious meals delivered at your doorstep. Choose your plan,
            sit back, and enjoy your food!
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <Link
              to="/login"
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-md shadow-md transition"
            >
              🍱 Order Now
            </Link>
            <Link
              to="/about"
              className="border border-emerald-500 text-emerald-600 px-6 py-3 rounded-md hover:bg-emerald-500 hover:text-white transition"
            >
              Learn More
            </Link>
          </div>
        </motion.div>

        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="mt-12 md:mt-0 md:w-1/2 flex justify-center"
        >
 
          <div className="bg-white p-10 rounded-full shadow-2xl flex justify-center items-center w-64 h-64 border-4 border-emerald-200">
            
            <motion.img
              src="https://cdn-icons-png.flaticon.com/512/1205/1205755.png"
              alt="Tiffin Box"
              className="w-40 h-40"
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "linear",
              }}
            />
          </div>
        </motion.div>
      </section>

      
      <section className="bg-white py-12 px-6 md:px-20">
        <h3 className="text-3xl font-semibold text-center text-gray-800 mb-10">
          Why Choose <span className="text-emerald-600">TiffinBox</span>?
        </h3>
        <div className="grid md:grid-cols-3 gap-8 text-center">
         
          <div className="p-6 rounded-xl shadow-lg bg-emerald-50 hover:shadow-xl transition border border-emerald-100">
            <img
              src="https://cdn-icons-png.flaticon.com/512/7757/7757737.png"
              alt="Healthy"
              className="w-16 mx-auto mb-4"
            />
            <h4 className="text-xl font-semibold mb-2 text-emerald-700">
              Healthy & Hygienic
            </h4>
            <p className="text-gray-600">
              Meals prepared in clean kitchens using fresh ingredients.
            </p>
          </div>
 
          <div className="p-6 rounded-xl shadow-lg bg-emerald-50 hover:shadow-xl transition border border-emerald-100">
            <img
              src="https://cdn-icons-png.flaticon.com/512/7338/7338288.png"
              alt="Delivery"
              className="w-16 mx-auto mb-4"
            />
            <h4 className="text-xl font-semibold mb-2 text-emerald-700">
              On-Time Delivery
            </h4>
            <p className="text-gray-600">
              Always on time! Your meal arrives hot and ready to eat.
            </p>
          </div>

           
          <div className="p-6 rounded-xl shadow-lg bg-emerald-50 hover:shadow-xl transition border border-emerald-100">
            <img
              src="https://cdn-icons-png.flaticon.com/512/11094/11094632.png"
              alt="Affordable"
              className="w-16 mx-auto mb-4"
            />
            <h4 className="text-xl font-semibold mb-2 text-emerald-700">
              Pocket Friendly
            </h4>
            <p className="text-gray-600">
              Delicious home-style meals at affordable prices.
            </p>
          </div>
        </div>
      </section>

      
      <footer className="bg-emerald-900 text-emerald-100 text-center py-6 mt-10">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="text-lime-300">TiffinBox</span> — Made with ❤️ for
          food lovers.
        </p>
      </footer>
    </div>
  );
}
