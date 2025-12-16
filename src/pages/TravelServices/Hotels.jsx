import { motion } from "framer-motion";
import {
  ArrowRight,
  BedDouble,
  Calendar,
  MapPin,
  Star,
  Users,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const Hotels = () => {
  return (
    <main className="w-full text-gray-800">
      {/* HERO */}
      <section
        className="relative min-h-[50vh] flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm mb-6">
              <BedDouble size={16} />
              Hotel & Accommodation
            </span>

            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Comfortable Stays, Anywhere You Travel
            </h1>

            <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
              Book hotels, serviced apartments, and short stays at competitive
              rates worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SEARCH BOX */}
      <section className="-mt-20 relative z-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <BedDouble className="text-blue-600" />
              Search Accommodation
            </h2>

            <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Destination */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Destination
                </label>
                <div className="relative">
                  <MapPin
                    size={18}
                    className="absolute left-3 top-3 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="City or hotel name"
                    className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              {/* Check-in */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Check-in
                </label>
                <div className="relative">
                  <Calendar
                    size={18}
                    className="absolute left-3 top-3 text-gray-400"
                  />
                  <input
                    type="date"
                    className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              {/* Check-out */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Check-out
                </label>
                <div className="relative">
                  <Calendar
                    size={18}
                    className="absolute left-3 top-3 text-gray-400"
                  />
                  <input
                    type="date"
                    className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              {/* Guests */}
              <div>
                <label className="block text-sm font-medium mb-1">Guests</label>
                <div className="relative">
                  <Users
                    size={18}
                    className="absolute left-3 top-3 text-gray-400"
                  />
                  <select className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-600">
                    <option>1 Guest</option>
                    <option>2 Guests</option>
                    <option>3 Guests</option>
                    <option>4+ Guests</option>
                  </select>
                </div>
              </div>

              <div className="lg:col-span-4 text-center">
                <button className="inline-flex items-center gap-2 bg-blue-600 text-white px-10 py-3 rounded-xl font-bold hover:bg-blue-700 transition">
                  Search Hotels <ArrowRight size={18} />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Available Hotels
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg overflow-hidden border"
              >
                <img
                  src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
                  alt="Hotel"
                  className="h-48 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">Premium City Hotel</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Central location · Free Wi-Fi · Breakfast included
                  </p>

                  <div className="flex items-center gap-1 text-yellow-500 mb-4">
                    <Star size={16} />
                    <Star size={16} />
                    <Star size={16} />
                    <Star size={16} />
                  </div>

                  <button className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition">
                    Reserve Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Hotels;
