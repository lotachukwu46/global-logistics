import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function CredentialEvaluation() {
  const services = [
    {
      title: "Educational Credential Assessment (ECA)",
      desc: "Official evaluation of foreign education for Canada, UK, EU & other work permit and immigration programs (WES, IQAS, ICES).",
    },
    {
      title: "Nursing Credential Evaluation (CGFNS / NCLEX)",
      desc: "Mandatory credential review for nurses applying to the USA, Canada, and regulated healthcare destinations.",
    },
    {
      title: "Academic & Professional Records Review",
      desc: "Verification, correction, and preparation of transcripts and documents to meet embassy and licensing standards.",
    },
  ];

  const steps = [
    "Eligibility & destination review",
    "Correct evaluating authority selection",
    "Document validation & formatting",
    "Submission guidance and follow-up",
  ];

  return (
    <main className="w-full">
      {/* HERO */}
      <section
        className="relative min-h-[65vh] flex items-center bg-cover bg-center"
        style={{ backgroundImage: "url('/credential-hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative z-10 container mx-auto px-4 max-w-4xl text-center text-white">
          <motion.h1
            className="text-4xl md:text-5xl font-extrabold mb-6"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            Your Work Permit Depends on This Step
          </motion.h1>

          <motion.p
            className="text-lg opacity-90 mb-10"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.1 }}
          >
            If you studied outside your destination country, credential
            evaluation is often mandatory. Choosing the wrong body can delay or
            permanently block your application.
          </motion.p>

          <Link
            to="/consultation"
            className="inline-flex items-center gap-2 bg-primary px-10 py-4 rounded-lg font-bold text-lg hover:bg-primary-dark transition"
          >
            Check If You Qualify <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* WARNING / QUALIFIER */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex gap-4 items-start bg-white p-6 rounded-xl shadow-sm">
            <AlertTriangle className="text-primary mt-1" />
            <p className="text-gray-700">
              <strong>Important:</strong> Credential evaluation is not optional
              for many work permit and professional visa programs (e.g. Canada
              LMIA, USA NCLEX, points-based immigration). Submitting the wrong
              evaluation wastes time and money.
            </p>
          </div>
        </div>
      </section>

      {/* WHO NEEDS IT */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.h2
            className="text-3xl font-bold mb-10 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            You Need Credential Evaluation If You Are:
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Applying for a work permit using foreign education",
              "A nurse or healthcare professional (USA / Canada)",
              "Applying through points-based immigration programs",
              "Educated outside your destination country",
            ].map((item) => (
              <div
                key={item}
                className="flex gap-3 items-start bg-secondary p-6 rounded-xl"
              >
                <CheckCircle className="text-primary mt-1" />
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.h2
            className="text-3xl font-bold mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            What We Handle for You
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                className="bg-white rounded-xl p-8 shadow-sm"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
              >
                <FileText className="text-primary mb-4" />
                <h3 className="font-bold text-xl mb-3">{s.title}</h3>
                <p className="text-gray-700">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.h2
            className="text-3xl font-bold mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            Our Proven Process
          </motion.h2>

          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div
                key={step}
                className="bg-secondary p-6 rounded-xl text-center"
              >
                <div className="text-primary font-extrabold text-3xl mb-2">
                  {i + 1}
                </div>
                <p className="text-gray-700">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 bg-primary text-white text-center">
        <ShieldCheck className="mx-auto mb-6" size={42} />
        <h2 className="text-4xl font-extrabold mb-6">
          Don’t Risk a Rejected Application
        </h2>
        <p className="text-lg mb-10 opacity-90 max-w-2xl mx-auto">
          A single mistake in credential evaluation can delay your work permit
          for months. Speak with an expert before you submit anything.
        </p>

        <Link
          to="/consultation"
          className="bg-white text-primary px-12 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow-lg"
        >
          Book Credential Consultation
        </Link>
      </section>
    </main>
  );
}
