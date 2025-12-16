import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  Globe,
  MapPin,
  Plane,
  Users,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const Flights = () => {
  return (
    <main className="w-full text-gray-800">
      {/* HERO */}
      <section
        className="relative min-h-[60vh] flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542291026-7eec264c27ff')",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-6 py-24 text-white text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm uppercase tracking-wide mb-6">
              <Plane size={16} />
              Flight Booking Services
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Book International & Local Flights
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
              Affordable fares, trusted airlines, and expert travel planning —
              all in one place.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FLIGHT SEARCH */}
      <section className="relative -mt-20 z-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-2xl p-8"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Plane className="text-blue-600" /> Search Flights
            </h2>

            <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-medium mb-1">From</label>
                <div className="relative">
                  <MapPin
                    className="absolute left-3 top-3 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    placeholder="Departure city"
                    className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">To</label>
                <div className="relative">
                  <MapPin
                    className="absolute left-3 top-3 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    placeholder="Destination city"
                    className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Departure Date
                </label>
                <div className="relative">
                  <Calendar
                    className="absolute left-3 top-3 text-gray-400"
                    size={18}
                  />
                  <input
                    type="date"
                    className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Passengers
                </label>
                <div className="relative">
                  <Users
                    className="absolute left-3 top-3 text-gray-400"
                    size={18}
                  />
                  <select className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500">
                    <option>1 Passenger</option>
                    <option>2 Passengers</option>
                    <option>3 Passengers</option>
                    <option>4+ Passengers</option>
                  </select>
                </div>
              </div>

              <div className="lg:col-span-4 text-center">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-blue-600 text-white px-10 py-3 rounded-xl font-bold hover:bg-blue-700 transition"
                >
                  Search Flights <ArrowRight size={18} />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 max-w-7xl grid md:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Why Book With Us?</h2>
            <p className="text-gray-700 mb-6">
              We provide reliable flight booking services for both domestic and
              international routes, partnering with major airlines worldwide.
            </p>

            <ul className="space-y-4">
              <li className="flex gap-3">
                <Globe className="text-blue-600" />
                Access to global & regional airlines
              </li>
              <li className="flex gap-3">
                <Briefcase className="text-blue-600" />
                Corporate & business travel support
              </li>
              <li className="flex gap-3">
                <Plane className="text-blue-600" />
                One-way, round-trip & multi-city flights
              </li>
            </ul>
          </motion.div>

          {/* Right */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white p-8 rounded-xl shadow-lg border"
          >
            <h3 className="text-2xl font-bold mb-4">Custom Travel Packages</h3>
            <p className="text-gray-700 mb-6">
              Need more than just a ticket? We design complete travel packages
              including flights, hotels, airport pickup, and travel insurance.
            </p>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-3 border rounded-lg"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-3 border rounded-lg"
              />
              <textarea
                rows="4"
                placeholder="Describe your travel needs"
                className="w-full p-3 border rounded-lg"
              />
              <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-700 transition w-full">
                Request Custom Package
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Flights;
