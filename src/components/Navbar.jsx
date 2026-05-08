// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";

// export default function Navbar() {
//   return (
//     <motion.nav
//       initial={{ y: -80 }}
//       animate={{ y: 0 }}
//       className="bg-white shadow-lg fixed w-full z-50"
//     >
//       <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
//         <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-purple-600 text-transparent bg-clip-text">
//           ISKCON Inventory Management
//         </h1>

//         <div className="flex gap-6 font-medium">
//           <Link to="/">Home</Link>
//           <Link to="/inventory">Inventory</Link>
//           <Link to="/dashboard">Dashboard</Link>
//           <Link to="/about">About</Link>
//           <Link to="/login">Login</Link>
//         </div>
//       </div>
//     </motion.nav>
//   );
// }

import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBookOpen } from "react-icons/fa";

export default function Navbar() {
  const location = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Inventory", path: "/inventory" },
    { name: "Book Distribution", path: "/distribution" },
    { name: "Dashboard", path: "/dashboard" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/70 border-b border-gray-200 shadow-lg"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
        {/* Logo Section */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3 cursor-pointer"
        >
          <FaBookOpen className="text-orange-500 text-2xl" />

          <h1 className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 text-transparent bg-clip-text">
            ISKCON Inventory
          </h1>
        </motion.div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          {links.map((link) => (
            <Link key={link.name} to={link.path} className="relative group">
              {link.name}

              <span
                className={`absolute left-0 -bottom-1 h-[2px] w-0 bg-gradient-to-r from-orange-400 to-purple-500 transition-all duration-300 group-hover:w-full 
                ${location.pathname === link.path ? "w-full" : ""}`}
              ></span>
            </Link>
          ))}
        </div>

        {/* Login Button */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/login"
            className="px-6 py-2 rounded-full text-white font-semibold bg-gradient-to-r from-orange-500 to-pink-500 shadow-lg hover:shadow-xl transition duration-300"
          >
            Login
          </Link>
        </motion.div>
      </div>
    </motion.nav>
  );
}
