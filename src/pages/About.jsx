import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function AboutUs() {
  const founder = {
    name: "Michael Aidoo",
    role: "Founder & Chief Executive Officer",
    photo:
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=400&q=80",
    bio: `
Michael Aidoo is the Founder and Chief Executive Officer of Mcaide Travel & Global Logistics.
He holds a Master’s Degree in Advanced Hospitality Management, with specialization in
Tourism and Aviation.

With strong expertise in travel management, aviation services, tourism development, and
global logistics, Michael leads the company with a clear focus on professionalism,
operational efficiency, and customer satisfaction. He is committed to building trusted
global partnerships and delivering reliable, high-quality travel and logistics solutions.
    `,
  };

  const certifications = [
    {
      title: "IATA Licensed",
      logo: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=200&q=80",
    },
    {
      title: "Global Logistics Certified",
      logo: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=200&q=80",
    },
    {
      title: "ISO 9001 Compliance",
      logo: "https://images.unsplash.com/photo-1581091215367-59ab6b7c1f45?auto=format&fit=crop&w=200&q=80",
    },
  ];

  return (
    <main className="w-full">
      {/* HERO */}
      <section
        className="relative min-h-[60vh] flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <motion.h1
            className="text-3xl md:text-5xl font-extrabold mb-4"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            About Mcaide Travel & Global Logistics
          </motion.h1>
          <motion.p
            className="text-base md:text-xl max-w-2xl mx-auto text-gray-200"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.1 }}
          >
            A structured travel and logistics company focused on compliant
            global movement and reliable international services.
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
            Mcaide Travel & Global Logistics operates at the intersection of
            international travel, visa facilitation, and logistics. We
            prioritize compliance, clarity, and operational excellence —
            eliminating risk, delays, and uncertainty for individuals and
            businesses.
          </motion.p>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.h2
            className="text-2xl md:text-4xl font-bold mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            Leadership
          </motion.h2>

          <motion.div
            className="grid gap-10 md:grid-cols-2 items-center bg-white p-8 rounded-xl border"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <img
              src={founder.photo}
              alt={founder.name}
              className="w-48 h-48 rounded-full object-cover mx-auto"
            />

            <div>
              <h3 className="text-2xl font-bold">{founder.name}</h3>
              <p className="text-primary font-semibold mb-4">{founder.role}</p>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {founder.bio}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="py-16 bg-white">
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
                className="flex flex-col items-center gap-3"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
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
          Structured processes, verified partners, and transparent operations —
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
