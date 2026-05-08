// import { useState } from "react";
// import { motion } from "framer-motion";
// import axios from "axios";

// const bookOptions = [
//   { stockCode: "GITA001", title: "Bhagavad Gita", price: 250 },
//   { stockCode: "SB001", title: "Srimad Bhagavatam", price: 500 },
//   { stockCode: "NOD001", title: "Nectar of Devotion", price: 300 },
//   { stockCode: "ISO001", title: "Ishopanishad", price: 200 },
//   { stockCode: "KC001", title: "Krishna Book", price: 450 },
//   { stockCode: "SSR001", title: "Science of Self Realization", price: 350 },
//   { stockCode: "BGD002", title: "Bhagavad Gita Deluxe", price: 650 },
//   { stockCode: "TLC001", title: "Teachings of Lord Chaitanya", price: 400 },
//   { stockCode: "BTG001", title: "Back To Godhead Magazine", price: 120 },
// ];

// export default function Inventory() {
//   const [formData, setFormData] = useState({
//     stockCode: "",
//     title: "",
//     price: "",
//     quantity: "",
//     createdAt: new Date().toISOString().slice(0, 10),
//   });

//   const handleStockChange = (e) => {
//     const code = e.target.value;

//     const selectedBook = bookOptions.find((book) => book.stockCode === code);

//     setFormData({
//       ...formData,
//       stockCode: code,
//       title: selectedBook?.title || "",
//       price: selectedBook?.price || "",
//     });
//   };

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await axios.post("http://localhost:8080/api/inventory", formData);
//       alert("Inventory Added Successfully");
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   return (
//     <div
//       className="min-h-screen flex items-center justify-center px-4 py-20
// bg-gradient-to-br from-orange-100 via-purple-100 to-pink-100"
//     >
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="w-full max-w-3xl
// backdrop-blur-xl bg-white/70
// border border-white/40
// shadow-2xl
// rounded-3xl
// p-8 md:p-12"
//       >
//         <div className="text-center mb-10">
//           <h1
//             className="text-4xl font-bold
// bg-gradient-to-r from-orange-500 to-purple-600
// bg-clip-text text-transparent"
//           >
//             📚 Books Inventory
//           </h1>

//           <p className="text-gray-600 mt-2">
//             Add and manage ISKCON spiritual book stock
//           </p>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div className="grid md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Stock Code
//               </label>

//               <select
//                 name="stockCode"
//                 value={formData.stockCode}
//                 onChange={handleStockChange}
//                 className="w-full p-3 rounded-xl border border-gray-300
// focus:ring-2 focus:ring-purple-500 focus:outline-none
// transition"
//                 required
//               >
//                 <option value="">Select Book</option>

//                 {bookOptions.map((book) => (
//                   <option key={book.stockCode} value={book.stockCode}>
//                     {book.stockCode} — {book.title}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Title
//               </label>

//               <input
//                 type="text"
//                 name="title"
//                 value={formData.title}
//                 readOnly
//                 className="w-full p-3 rounded-xl border border-gray-300
// bg-gray-100"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Price (₹)
//               </label>

//               <input
//                 type="number"
//                 name="price"
//                 value={formData.price}
//                 readOnly
//                 className="w-full p-3 rounded-xl border border-gray-300
// bg-gray-100"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Quantity
//               </label>

//               <input
//                 type="number"
//                 name="quantity"
//                 value={formData.quantity}
//                 onChange={handleChange}
//                 placeholder="Enter quantity"
//                 className="w-full p-3 rounded-xl border border-gray-300
// focus:ring-2 focus:ring-orange-500 focus:outline-none
// transition"
//                 required
//               />
//             </div>

//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Date
//               </label>

//               <input
//                 type="date"
//                 name="createdAt"
//                 value={formData.createdAt}
//                 readOnly
//                 className="w-full p-3 rounded-xl border border-gray-300 bg-gray-100"
//               />
//             </div>
//           </div>

//           <div className="pt-4 flex justify-center">
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               type="submit"
//               className="
// px-12 py-3
// text-white font-semibold
// bg-gradient-to-r from-orange-500 to-purple-600
// shadow-lg
// rounded-full
// tracking-wide
// transition
// hover:shadow-xl
// "
//             >
//               Submit
//             </motion.button>
//           </div>
//         </form>
//       </motion.div>
//     </div>
//   );
// }
import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const bookOptions = [
  { stockCode: "GITA001", title: "Bhagavad Gita", price: 250 },
  { stockCode: "SB001", title: "Srimad Bhagavatam", price: 500 },
  { stockCode: "NOD001", title: "Nectar of Devotion", price: 300 },
  { stockCode: "ISO001", title: "Ishopanishad", price: 200 },
  { stockCode: "KC001", title: "Krishna Book", price: 450 },
  { stockCode: "SSR001", title: "Science of Self Realization", price: 350 },
  { stockCode: "BGD002", title: "Bhagavad Gita Deluxe", price: 650 },
  { stockCode: "TLC001", title: "Teachings of Lord Chaitanya", price: 400 },
  { stockCode: "BTG001", title: "Back To Godhead Magazine", price: 120 },
];

export default function Inventory() {
  const [createdAt] = useState(new Date().toISOString().slice(0, 10));

  const [books, setBooks] = useState([
    { stockCode: "", title: "", price: "", quantity: "" },
  ]);

  const handleStockChange = (index, e) => {
    const code = e.target.value;

    const selectedBook = bookOptions.find((book) => book.stockCode === code);

    const updatedBooks = [...books];

    updatedBooks[index].stockCode = code;
    updatedBooks[index].title = selectedBook?.title || "";
    updatedBooks[index].price = selectedBook?.price || "";

    setBooks(updatedBooks);
  };

  const handleChange = (index, e) => {
    const updatedBooks = [...books];

    updatedBooks[index][e.target.name] = e.target.value;

    setBooks(updatedBooks);
  };

  const addBook = () => {
    setBooks([...books, { stockCode: "", title: "", price: "", quantity: "" }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      createdAt,
      books,
    };

    try {
      await axios.post("http://localhost:8080/api/inventory", payload);

      alert("Inventory Added Successfully");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-20
bg-gradient-to-br from-orange-100 via-purple-100 to-pink-100"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-3xl backdrop-blur-xl bg-white/70 border border-white/40 shadow-2xl rounded-3xl p-8 md:p-12"
      >
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-purple-600 bg-clip-text text-transparent">
            📚 Books Inventory
          </h1>

          <p className="text-gray-600 mt-2">
            Add and manage ISKCON spiritual book stock
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {books.map((book, index) => (
            <div
              key={index}
              className="grid md:grid-cols-2 gap-6 border-b pb-6"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Stock Code
                </label>

                <select
                  value={book.stockCode}
                  onChange={(e) => handleStockChange(index, e)}
                  className="w-full p-3 rounded-xl border border-gray-300
focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
                  required
                >
                  <option value="">Select Book</option>

                  {bookOptions.map((b) => (
                    <option key={b.stockCode} value={b.stockCode}>
                      {b.stockCode} — {b.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title
                </label>

                <input
                  type="text"
                  value={book.title}
                  readOnly
                  className="w-full p-3 rounded-xl border border-gray-300 bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price (₹)
                </label>

                <input
                  type="number"
                  value={book.price}
                  readOnly
                  className="w-full p-3 rounded-xl border border-gray-300 bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Quantity
                </label>

                <input
                  type="number"
                  name="quantity"
                  value={book.quantity}
                  onChange={(e) => handleChange(index, e)}
                  placeholder="Enter quantity"
                  className="w-full p-3 rounded-xl border border-gray-300
focus:ring-2 focus:ring-orange-500 focus:outline-none transition"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>

                <input
                  type="date"
                  value={createdAt}
                  readOnly
                  className="w-full p-3 rounded-xl border border-gray-300 bg-gray-100"
                />
              </div>
            </div>
          ))}

          <div className="flex justify-between pt-4">
            <button
              type="button"
              onClick={addBook}
              className="px-6 py-2 bg-green-500 text-white rounded-xl"
            >
              + Add Another Book
            </button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="px-12 py-3 text-white font-semibold bg-gradient-to-r from-orange-500 to-purple-600 shadow-lg rounded-full tracking-wide transition hover:shadow-xl"
            >
              Submit
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
