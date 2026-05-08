import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="mt-20 bg-gradient-to-br from-orange-50 via-purple-50 to-yellow-50 min-h-screen">
      {/* HERO SECTION */}

      <div className="relative h-[420px] flex items-center justify-center text-center">
        <img
          src="https://images.unsplash.com/photo-1608500218890-c4d8c0c44a4e"
          className="absolute w-full h-full object-cover opacity-30"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 px-6"
        >
          <h1 className="text-5xl font-spiritual font-bold bg-gradient-to-r from-orange-500 to-purple-600 text-transparent bg-clip-text mb-4">
            About ISKCON Book Distribution
          </h1>

          <p className="text-gray-700 max-w-2xl mx-auto text-lg font-clean">
            Sharing the timeless wisdom of Lord Krishna through sacred
            literature and spiritual knowledge across the world.
          </p>
        </motion.div>
      </div>

      {/* MAIN CONTENT */}

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* IMAGE */}

          <motion.img
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            src="https://upload.wikimedia.org/wikipedia/commons/3/3e/Bhagavad-gita_As_It_Is.jpg"
            className="rounded-2xl shadow-xl"
          />

          {/* TEXT */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-bold font-spiritual mb-4 text-orange-600">
              The Mission
            </h2>

            <p className="text-gray-700 leading-8 font-clean">
              ISKCON book distribution is one of the most important spiritual
              missions of the International Society for Krishna Consciousness.
              Devotees distribute sacred literature like the Bhagavad Gita,
              Srimad Bhagavatam, and other transcendental books written by His
              Divine Grace A.C. Bhaktivedanta Swami Prabhupada.
            </p>

            <p className="text-gray-700 leading-8 mt-4 font-clean">
              These books provide guidance on spiritual life, devotion,
              meditation, and understanding the eternal relationship between the
              soul and the Supreme Lord Krishna.
            </p>
          </motion.div>
        </div>
      </div>

      {/* SPIRITUAL QUOTE SECTION */}

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="bg-gradient-to-r from-orange-500 to-purple-600 text-white py-20 text-center px-6"
      >
        <h2 className="text-3xl font-spiritual font-semibold max-w-3xl mx-auto leading-relaxed">
          "If you simply chant Hare Krishna and read Bhagavad Gita, your life
          will become sublime."
        </h2>

        <p className="mt-6 text-lg opacity-90">— Srila Prabhupada</p>
      </motion.div>

      {/* FOUNDER SECTION */}

      <div className="max-w-6xl mx-auto py-16 px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-bold font-spiritual text-purple-700 mb-4">
              Founder Acharya
            </h2>

            <p className="text-gray-700 leading-8 font-clean">
              His Divine Grace A.C. Bhaktivedanta Swami Prabhupada founded the
              International Society for Krishna Consciousness (ISKCON) in 1966
              in New York City. He translated and commented on numerous Vedic
              scriptures and inspired a worldwide movement of spiritual
              awakening.
            </p>

            <p className="text-gray-700 leading-8 mt-4 font-clean">
              His books have been translated into more than 80 languages and
              distributed across millions of people around the world.
            </p>
          </motion.div>

          <motion.img
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            src="https://upload.wikimedia.org/wikipedia/commons/a/a3/A._C._Bhaktivedanta_Swami_Prabhupada.jpg"
            className="rounded-2xl shadow-xl"
          />
        </div>
      </div>
    </div>
  );
}
