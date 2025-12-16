import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function AboutUs() {
  const team = [
    {
      name: "Jane Doe",
      role: "CEO & Founder",
      photo: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
    {
      name: "Mark Smith",
      role: "Head of Travel Operations",
      photo: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
    {
      name: "Alice Johnson",
      role: "Logistics Lead",
      photo: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
  ];

  const certifications = [
    {
      title: "IATA Licensed",
      logo: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
    {
      title: "Global Logistics Certified",
      logo: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
    {
      title: "ISO 9001",
      logo: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
  ];

  return (
    <main className="w-full">
      {/* HERO */}
      <section
        className="relative min-h-[60vh] flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542291026-7eec264c27ff')",
        }}
      >
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <motion.h1
            className="text-3xl md:text-5xl font-extrabold mb-4"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            About GlobalVoyage
          </motion.h1>
          <motion.p
            className="text-base md:text-xl max-w-2xl mx-auto text-gray-200"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.1 }}
          >
            A structured travel and logistics company with a clear focus:
            reliable journeys and compliant global movement.
          </motion.p>
        </div>
      </section>

      {/* COMPANY PROFILE */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.h2
            className="text-2xl md:text-4xl font-bold mb-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            Who We Are
          </motion.h2>
          <motion.p
            className="text-gray-700 text-base md:text-lg leading-relaxed"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.1 }}
          >
            GlobalVoyage operates at the intersection of travel, visas, and
            logistics. We prioritize compliance, clarity, and operational
            efficiency — no shortcuts, no guesswork.
          </motion.p>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl grid gap-10 md:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h3 className="text-xl md:text-3xl font-bold mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To become a dependable global partner for individuals and
              businesses navigating international travel and logistics.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl md:text-3xl font-bold mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To deliver structured, transparent, and compliant services that
              reduce risk and eliminate uncertainty across borders.
            </p>
          </motion.div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <motion.h2
            className="text-2xl md:text-4xl font-bold mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            Leadership & Operations Team
          </motion.h2>

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                className="bg-gray-50 p-6 rounded-xl border"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-28 h-28 mx-auto rounded-full mb-4 object-cover"
                />
                <h4 className="font-bold text-lg">{member.name}</h4>
                <p className="text-primary text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <motion.h2
            className="text-2xl md:text-4xl font-bold mb-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            Certifications & Compliance
          </motion.h2>

          <div className="grid gap-10 grid-cols-2 sm:grid-cols-3 place-items-center">
            {certifications.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center gap-3"
              >
                <img
                  src={c.logo}
                  alt={c.title}
                  className="h-14 object-contain"
                />
                <span className="text-sm font-semibold text-gray-700">
                  {c.title}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <motion.h2
          className="text-2xl md:text-4xl font-extrabold mb-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          Travel and Ship With Confidence
        </motion.h2>
        <motion.p
          className="text-base md:text-lg mb-10 opacity-90 max-w-2xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.1 }}
        >
          Structured processes, verified partners, and full transparency —
          exactly how international services should work.
        </motion.p>
        <motion.a
          href="/consultation"
          className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.2 }}
        >
          Book Consultation
        </motion.a>
      </section>
    </main>
  );
}
