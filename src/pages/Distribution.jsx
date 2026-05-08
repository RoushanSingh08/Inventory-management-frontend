import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const departments = [
  "Temple",
  "College",
  "Corporate",
  "Street Distribution",
  "Home Program",
  "Book Stall",
];

const languages = ["English", "Hindi", "Bengali"];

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

export default function Distribution() {
  const [formData, setFormData] = useState({
    department: "",
    issueTo: "",
    contactNo: "",
    paid: "N",
    date: new Date().toISOString().slice(0, 10),

    issuedItems: [
      {
        stockCode: "",
        title: "",
        price: "",
        quantity: "",
        language: "",
      },
    ],
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleItemChange = (index, e) => {
    const items = [...formData.issuedItems];
    items[index][e.target.name] = e.target.value;

    setFormData({
      ...formData,
      issuedItems: items,
    });
  };

  const handleStockChange = (index, code) => {
    const selectedBook = bookOptions.find((b) => b.stockCode === code);

    const items = [...formData.issuedItems];

    items[index].stockCode = code;
    items[index].title = selectedBook?.title || "";
    items[index].price = selectedBook?.price || "";

    setFormData({
      ...formData,
      issuedItems: items,
    });
  };

  const addItem = () => {
    setFormData({
      ...formData,
      issuedItems: [
        ...formData.issuedItems,
        {
          stockCode: "",
          title: "",
          price: "",
          quantity: "",
          language: "",
        },
      ],
    });
  };

  const removeItem = (index) => {
    const items = [...formData.issuedItems];
    items.splice(index, 1);

    setFormData({
      ...formData,
      issuedItems: items,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/api/distribution", formData);

      alert("Distribution Saved Successfully");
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
        className="w-full max-w-5xl
      backdrop-blur-xl bg-white/70
      border border-white/40
      shadow-2xl
      rounded-3xl
      p-8 md:p-12"
      >
        <div className="text-center mb-10">
          <h1
            className="text-4xl font-bold
      bg-gradient-to-r from-orange-500 to-purple-600
      bg-clip-text text-transparent"
          >
            📖 Book Distribution
          </h1>

          <p className="text-gray-600 mt-2">
            Record ISKCON book distribution details
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div>
            <h2 className="text-xl font-semibold mb-6 text-purple-700">
              Personal Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="p-3 rounded-xl border"
                required
              >
                <option value="">Department</option>

                {departments.map((dep) => (
                  <option key={dep}>{dep}</option>
                ))}
              </select>

              <input
                type="text"
                name="issueTo"
                placeholder="Issue To"
                value={formData.issueTo}
                onChange={handleChange}
                className="p-3 rounded-xl border"
                required
              />

              <input
                type="tel"
                name="contactNo"
                placeholder="Contact Number"
                value={formData.contactNo}
                onChange={handleChange}
                className="p-3 rounded-xl border"
                required
              />

              <select
                name="paid"
                value={formData.paid}
                onChange={handleChange}
                className="p-3 rounded-xl border"
              >
                <option value="Y">Paid</option>
                <option value="N">Not Paid</option>
              </select>

              <input
                type="date"
                name="date"
                value={formData.date}
                readOnly
                className="p-3 rounded-xl border bg-gray-100"
              />
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-6 text-orange-600">
              Issued Items
            </h2>

            {formData.issuedItems.map((item, index) => (
              <div
                key={index}
                className="grid md:grid-cols-5 gap-4 mb-4 items-center"
              >
                <select
                  value={item.stockCode}
                  onChange={(e) => handleStockChange(index, e.target.value)}
                  className="p-3 rounded-xl border"
                  required
                >
                  <option value="">Stock Code</option>

                  {bookOptions.map((book) => (
                    <option key={book.stockCode} value={book.stockCode}>
                      {book.stockCode}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  value={item.title}
                  readOnly
                  className="p-3 rounded-xl border bg-gray-100"
                />

                <input
                  type="number"
                  value={item.price}
                  readOnly
                  className="p-3 rounded-xl border bg-gray-100"
                />

                <input
                  type="number"
                  name="quantity"
                  placeholder="Qty"
                  value={item.quantity}
                  onChange={(e) => handleItemChange(index, e)}
                  className="p-3 rounded-xl border"
                  required
                />

                <select
                  name="language"
                  value={item.language}
                  onChange={(e) => handleItemChange(index, e)}
                  className="p-3 rounded-xl border"
                  required
                >
                  <option value="">Language</option>

                  {languages.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>

                {formData.issuedItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="text-red-500 text-sm"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addItem}
              className="text-purple-600 font-semibold"
            >
              + Add Another Book
            </button>
          </div>

          <div className="flex justify-center pt-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="px-16 py-3
text-white font-semibold
bg-gradient-to-r from-orange-500 to-purple-600
shadow-lg
rounded-full
tracking-wide
hover:shadow-xl"
            >
              Submit
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
