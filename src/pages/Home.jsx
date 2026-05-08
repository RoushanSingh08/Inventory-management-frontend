// import { motion } from "framer-motion";

// export default function Home() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-purple-50">

//       <section className="relative flex items-center justify-center text-center px-6 py-24">
//         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606293926075-8c3a5b0f9bde')] bg-cover bg-center opacity-20"></div>

//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//           className="relative max-w-4xl"
//         >
//           <h1 className="text-4xl md:text-6xl font-bold text-purple-800 font-[Playfair_Display]">
//             ISKCON Book Inventory System
//           </h1>

//           <p className="mt-6 text-lg text-gray-700 font-[Poppins]">
//             “Books are the basis, preaching is the essence.”
//           </p>

//           <p className="text-orange-600 mt-2 font-semibold">
//             — Srila Prabhupada
//           </p>

//           <div className="mt-8 flex justify-center gap-6 flex-wrap">
//             <button className="px-8 py-3 rounded-full bg-gradient-to-r from-orange-500 to-purple-600 text-white font-semibold hover:scale-105 transition">
//               Login
//             </button>

//             <button className="px-8 py-3 rounded-full border-2 border-purple-600 text-purple-700 hover:bg-purple-600 hover:text-white transition">
//               Register
//             </button>
//           </div>
//         </motion.div>
//       </section>

//       {/* RADHA KRISHNA SECTION */}

//       <section className="py-20 px-6">
//         <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
//           <motion.img
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 1 }}
//             src="https://upload.wikimedia.org/wikipedia/commons/4/4f/Radha_Krishna.jpg"
//             className="rounded-2xl shadow-2xl"
//           />

//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 1 }}
//           >
//             <h2 className="text-3xl font-bold text-purple-800 font-[Playfair_Display]">
//               Radha Krishna
//             </h2>

//             <p className="mt-4 text-gray-700 font-[Poppins] leading-relaxed">
//               The teachings of Lord Krishna guide humanity toward dharma,
//               devotion, and self-realization. ISKCON spreads these teachings
//               through spiritual literature and distribution of sacred books
//               across the world.
//             </p>

//             <p className="mt-4 text-orange-600 italic">
//               “Hare Krishna Hare Krishna Krishna Krishna Hare Hare Hare Rama
//               Hare Rama Rama Rama Hare Hare”
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* PRABHUPADA BANNER */}

//       <section className="py-20 bg-white">
//         <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1 }}
//           >
//             <h2 className="text-3xl font-bold text-purple-800 font-[Playfair_Display]">
//               Founder Acharya
//             </h2>

//             <p className="mt-4 text-gray-700 font-[Poppins] leading-relaxed">
//               His Divine Grace A.C. Bhaktivedanta Swami Prabhupada founded the
//               International Society for Krishna Consciousness in 1966 to spread
//               the teachings of Bhagavad-gita and Srimad Bhagavatam to the entire
//               world.
//             </p>

//             <p className="mt-4 text-orange-600 italic">
//               “If you simply chant Hare Krishna sincerely, everything will be
//               revealed.”
//             </p>
//           </motion.div>

//           <motion.img
//             initial={{ opacity: 0, scale: 0.9 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 1 }}
//             src="https://upload.wikimedia.org/wikipedia/commons/7/79/A._C._Bhaktivedanta_Swami_Prabhupada_1977.jpg"
//             className="rounded-2xl shadow-xl"
//           />
//         </div>
//       </section>

//       {/* SPIRITUAL QUOTES */}

//       <section className="py-20 px-6 bg-gradient-to-r from-orange-100 to-purple-100">
//         <div className="max-w-5xl mx-auto text-center">
//           <h2 className="text-3xl font-bold text-purple-800 mb-10 font-[Playfair_Display]">
//             Spiritual Wisdom
//           </h2>

//           <div className="grid md:grid-cols-3 gap-8">
//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               className="bg-white p-6 rounded-xl shadow"
//             >
//               <p className="italic">
//                 “The goal of life is to return back to Godhead.”
//               </p>

//               <p className="text-orange-600 mt-3">— Srila Prabhupada</p>
//             </motion.div>

//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               className="bg-white p-6 rounded-xl shadow"
//             >
//               <p className="italic">“Chant and be happy.”</p>

//               <p className="text-orange-600 mt-3">— Srila Prabhupada</p>
//             </motion.div>

//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               className="bg-white p-6 rounded-xl shadow"
//             >
//               <p className="italic">
//                 “The holy name is the spiritual food for the soul.”
//               </p>

//               <p className="text-orange-600 mt-3">— Srila Prabhupada</p>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* FOOTER */}

//       <footer className="py-10 text-center text-gray-600 bg-white">
//         <p>© 2026 ISKCON Book Inventory System</p>
//       </footer>
//     </div>
//   );
// }

import { motion } from "framer-motion";
import PrabhupadaImg from "../assets/image/prabhupada.jpg";
import RadhaKrishnaImg from "../assets/image/radhakrishna.jpg";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-purple-50">
      <section className="relative flex items-center justify-center text-center px-6 py-24">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606293926075-8c3a5b0f9bde')] bg-cover bg-center opacity-20"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative max-w-4xl"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-purple-800 font-[Playfair_Display]">
            ISKCON Book Inventory System
          </h1>

          <p className="mt-6 text-lg text-gray-700 font-[Poppins]">
            "Books are the basis, preaching is the essence."
          </p>

          <p className="text-orange-600 mt-2 font-semibold">
            — Srila Prabhupada
          </p>

          <div className="mt-8 flex justify-center gap-6 flex-wrap">
            <button className="px-8 py-3 rounded-full bg-gradient-to-r from-orange-500 to-purple-600 text-white font-semibold hover:scale-105 transition">
              Login
            </button>

            <button className="px-8 py-3 rounded-full border-2 border-purple-600 text-purple-700 hover:bg-purple-600 hover:text-white transition">
              Register
            </button>
          </div>
        </motion.div>
      </section>

      {/* RADHA KRISHNA SECTION */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <motion.img
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            src={RadhaKrishnaImg}
            className="rounded-2xl shadow-2xl"
          />

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-3xl font-bold text-purple-800 font-[Playfair_Display]">
              Radha Krishna
            </h2>

            <p className="mt-4 text-gray-700 font-[Poppins] leading-relaxed">
              The teachings of Lord Krishna guide humanity toward dharma,
              devotion, and self-realization. ISKCON spreads these teachings
              through spiritual literature and distribution of sacred books
              across the world.
            </p>

            <p className="mt-4 text-orange-600 italic">
              "Hare Krishna Hare Krishna Krishna Krishna Hare Hare Hare Rama
              Hare Rama Rama Rama Hare Hare"
            </p>
          </motion.div>
        </div>
      </section>

      {/* PRABHUPADA BANNER */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-3xl font-bold text-purple-800 font-[Playfair_Display]">
              Founder Acharya
            </h2>

            <p className="mt-4 text-gray-700 font-[Poppins] leading-relaxed">
              His Divine Grace A.C. Bhaktivedanta Swami Prabhupada founded the
              International Society for Krishna Consciousness in 1966 to spread
              the teachings of Bhagavad-gita and Srimad Bhagavatam to the entire
              world.
            </p>

            <p className="mt-4 text-orange-600 italic">
              "If you simply chant Hare Krishna sincerely, everything will be
              revealed."
            </p>
          </motion.div>

          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            src={PrabhupadaImg}
            className="rounded-2xl shadow-xl"
          />
        </div>
      </section>

      {/* SPIRITUAL QUOTES */}
      <section className="py-20 px-6 bg-gradient-to-r from-orange-100 to-purple-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-purple-800 mb-10 font-[Playfair_Display]">
            Spiritual Wisdom
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-xl shadow"
            >
              <p className="italic">
                "The goal of life is to return back to Godhead."
              </p>

              <p className="text-orange-600 mt-3">— Srila Prabhupada</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-xl shadow"
            >
              <p className="italic">"Chant and be happy."</p>

              <p className="text-orange-600 mt-3">— Srila Prabhupada</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-xl shadow"
            >
              <p className="italic">
                "The holy name is the spiritual food for the soul."
              </p>

              <p className="text-orange-600 mt-3">— Srila Prabhupada</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-600 bg-white">
        <p>© 2026 ISKCON Book Inventory System</p>
      </footer>
    </div>
  );
}
