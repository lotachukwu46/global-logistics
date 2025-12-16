import { motion } from "framer-motion";
import {
  ArrowRight,
  ClipboardCheck,
  Package,
  Plane,
  Ship,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const LogisticsServices = () => {
  return (
    <main className="w-full text-gray-800">
      {/* HERO */}
      <section className="relative min-h-[55vh] flex items-center bg-gray-900">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-black opacity-90" />
        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm mb-6">
              <Package size={16} />
              Logistics & Freight Services
            </span>

            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Reliable Logistics & Cargo Solutions
            </h1>

            <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
              Secure, efficient, and compliant cargo handling by air, sea, and
              road — from origin to destination.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            Our Logistics Services
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Cargo Shipping */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-8 border"
            >
              <Package className="text-blue-600 mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Cargo Shipping</h3>
              <p className="text-gray-600">
                End-to-end cargo handling for commercial and personal shipments,
                ensuring safety and timely delivery.
              </p>
            </motion.div>

            {/* Air Freight */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-8 border"
            >
              <Plane className="text-blue-600 mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Air Freight</h3>
              <p className="text-gray-600">
                Fast and secure air freight solutions for urgent and
                time-sensitive cargo across international routes.
              </p>
            </motion.div>

            {/* Sea Freight */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-8 border"
            >
              <Ship className="text-blue-600 mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Sea Freight</h3>
              <p className="text-gray-600">
                Cost-effective sea freight services for bulk goods and
                large-volume shipments worldwide.
              </p>
            </motion.div>

            {/* Road Transport */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-8 border"
            >
              <Truck className="text-blue-600 mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Road Transport</h3>
              <p className="text-gray-600">
                Reliable inland transportation with tracked delivery for local
                and cross-border logistics.
              </p>
            </motion.div>

            {/* Customs Clearance */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-8 border"
            >
              <ClipboardCheck className="text-blue-600 mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Customs Clearance</h3>
              <p className="text-gray-600">
                Professional documentation and compliance support to ensure
                smooth customs processing.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-bold mb-6"
          >
            How Our Logistics Process Works
          </motion.h2>

          <div className="grid md:grid-cols-4 gap-6 mt-10">
            <div className="p-6 border rounded-xl">
              <h4 className="font-bold mb-2">1. Request & Quote</h4>
              <p className="text-sm text-gray-600">
                Share shipment details and receive a tailored logistics quote.
              </p>
            </div>
            <div className="p-6 border rounded-xl">
              <h4 className="font-bold mb-2">2. Pickup & Handling</h4>
              <p className="text-sm text-gray-600">
                Secure pickup, packaging, and cargo preparation.
              </p>
            </div>
            <div className="p-6 border rounded-xl">
              <h4 className="font-bold mb-2">3. Transportation</h4>
              <p className="text-sm text-gray-600">
                Shipment via air, sea, or road with tracking updates.
              </p>
            </div>
            <div className="p-6 border rounded-xl">
              <h4 className="font-bold mb-2">4. Clearance & Delivery</h4>
              <p className="text-sm text-gray-600">
                Customs processing and final delivery to destination.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 py-16">
        <div className="container mx-auto px-6 max-w-4xl text-center text-white">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-bold mb-4"
          >
            Need a Reliable Logistics Partner?
          </motion.h2>

          <p className="text-lg mb-8 opacity-90">
            Get professional cargo handling and freight solutions tailored to
            your needs.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-white text-blue-700 px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-105 transition"
          >
            Request a Quote <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default LogisticsServices;
