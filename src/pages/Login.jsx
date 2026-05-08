import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-orange-100 via-purple-100 to-indigo-200">
      {/* Radha Krishna Background */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1608500218890-c4d8c0c44a4e')] bg-cover bg-center"></div>

      {/* Floating gradient circles */}
      <div className="absolute w-72 h-72 bg-orange-400 rounded-full blur-3xl opacity-30 -top-10 -left-10"></div>
      <div className="absolute w-72 h-72 bg-purple-400 rounded-full blur-3xl opacity-30 bottom-0 right-0"></div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative backdrop-blur-xl bg-white/40 border border-white/30 shadow-2xl p-10 rounded-3xl w-[90%] max-w-md"
      >
        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-2 font-spiritual bg-gradient-to-r from-orange-600 to-purple-700 bg-clip-text text-transparent">
          ISKCON Login
        </h2>

        <p className="text-center text-gray-600 mb-8 font-clean">
          Access the Inventory Management System
        </p>

        {/* Email */}

        <div className="mb-5">
          <input
            type="email"
            placeholder="Enter Email"
            className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400 outline-none font-clean"
          />
        </div>

        {/* Password */}

        <div className="mb-6">
          <input
            type="password"
            placeholder="Enter Password"
            className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-400 outline-none font-clean"
          />
        </div>

        {/* Login Button */}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-orange-500 to-purple-600 text-white py-3 rounded-full font-semibold shadow-lg mb-4"
        >
          Login
        </motion.button>

        {/* Register Section */}

        <div className="text-center font-clean text-gray-700">
          Don't have an account?
          <Link to="/register">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="ml-2 text-orange-600 font-semibold"
            >
              Register
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
