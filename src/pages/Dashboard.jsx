import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { motion } from "framer-motion";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { FaFileExcel } from "react-icons/fa";

const COLORS = ["#ff7a18", "#ffb347", "#6a11cb", "#2575fc"];

const inventoryData = [
  { name: "Bhagavad Gita", stock: 120, distributed: 60 },
  { name: "Srimad Bhagavatam", stock: 80, distributed: 30 },
  { name: "Nectar of Devotion", stock: 40, distributed: 20 },
  { name: "Krishna Book", stock: 60, distributed: 40 },
];

const pieData = inventoryData.map((b) => ({
  name: b.name,
  value: b.stock,
}));

export default function Dashboard() {
  const totalBooks = inventoryData.reduce((a, b) => a + b.stock, 0);
  const distributed = inventoryData.reduce((a, b) => a + b.distributed, 0);
  const remaining = totalBooks - distributed;

  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(inventoryData);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Inventory");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const data = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(data, "iskcon_inventory.xlsx");
  };

  return (
    <div className="p-10 mt-20 bg-gradient-to-br from-orange-50 to-purple-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-spiritual font-bold bg-gradient-to-r from-orange-500 to-purple-600 bg-clip-text text-transparent">
          Inventory Analytics Dashboard
        </h1>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={exportExcel}
          className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full shadow-lg"
        >
          <FaFileExcel />
          Export Excel
        </motion.button>
      </div>

      {/* Stats Cards */}

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white p-8 rounded-2xl shadow-xl"
        >
          <h3 className="text-gray-500">Total Books</h3>
          <h2 className="text-4xl font-bold text-orange-600">{totalBooks}</h2>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white p-8 rounded-2xl shadow-xl"
        >
          <h3 className="text-gray-500">Distributed</h3>
          <h2 className="text-4xl font-bold text-purple-600">{distributed}</h2>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white p-8 rounded-2xl shadow-xl"
        >
          <h3 className="text-gray-500">Remaining</h3>
          <h2 className="text-4xl font-bold text-green-600">{remaining}</h2>
        </motion.div>
      </div>

      {/* Charts */}

      <div className="grid md:grid-cols-2 gap-10">
        {/* PIE CHART */}

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-2xl shadow-xl p-6"
        >
          <h2 className="text-xl font-dashboard font-semibold mb-4">
            Book Stock Distribution
          </h2>

          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={110}
                innerRadius={60}
                paddingAngle={4}
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* BAR CHART */}

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-2xl shadow-xl p-6"
        >
          <h2 className="text-xl font-semibold mb-4">
            Inventory vs Distributed
          </h2>

          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={inventoryData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />

              <Bar dataKey="stock" radius={[10, 10, 0, 0]} />
              <Bar dataKey="distributed" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* BOOK TABLE */}

      <div className="bg-white mt-12 rounded-2xl shadow-xl p-6">
        <h2 className="text-xl font-semibold mb-6">Book Wise Inventory</h2>

        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th className="p-3">Book</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Distributed</th>
              <th className="p-3">Remaining</th>
            </tr>
          </thead>

          <tbody>
            {inventoryData.map((b, i) => {
              const remaining = b.stock - b.distributed;

              return (
                <tr key={i} className="border-b hover:bg-orange-50 transition">
                  <td className="p-3">{b.name}</td>
                  <td className="p-3">{b.stock}</td>
                  <td className="p-3">{b.distributed}</td>
                  <td className="p-3 font-semibold">{remaining}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
