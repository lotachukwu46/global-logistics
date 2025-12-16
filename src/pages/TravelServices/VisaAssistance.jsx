import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CheckCircle,
  FileText,
  Globe,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const VisaAssistance = () => {
  return (
    <main className="w-full text-gray-800">
      {/* HERO */}
      <section className="relative min-h-[55vh] flex items-center bg-gray-900">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-gray-900 to-black opacity-90" />
        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm mb-6">
              <Globe size={16} />
              Visa Assistance Services
            </span>

            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Professional Visa Support for Global Travel
            </h1>

            <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
              From tourist visits to study and work visas, we guide you through
              the entire application process with accuracy and compliance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* VISA TYPES */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            Visa Categories We Handle
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Tourist Visa */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-8 border"
            >
              <FileText className="text-blue-600 mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Tourist Visas</h3>
              <p className="text-gray-600 mb-4">
                Assistance for short-term travel, holidays, family visits, and
                sightseeing across multiple destinations.
              </p>

              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Application form preparation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Document & financial review
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Embassy appointment guidance
                </li>
              </ul>
            </motion.div>

            {/* Student Visa */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-8 border"
            >
              <GraduationCap className="text-blue-600 mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Student Visas</h3>
              <p className="text-gray-600 mb-4">
                End-to-end support for students pursuing education abroad at
                universities, colleges, and language institutions.
              </p>

              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Admission & offer letter review
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Proof of funds & sponsorship guidance
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Visa interview preparation
                </li>
              </ul>
            </motion.div>

            {/* Work Visa */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-8 border"
            >
              <Briefcase className="text-blue-600 mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Work Visas</h3>
              <p className="text-gray-600 mb-4">
                Professional assistance for employment-based visas and work
                permits in approved countries.
              </p>

              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Eligibility & job offer assessment
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Employer & permit documentation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Application tracking & follow-up
                </li>
              </ul>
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
            Our Visa Support Process
          </motion.h2>

          <p className="text-gray-700 mb-10 max-w-3xl mx-auto">
            We follow a structured, compliant approach to ensure your
            application meets embassy and immigration requirements.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 border rounded-xl">
              <h4 className="font-bold mb-2">1. Eligibility Review</h4>
              <p className="text-sm text-gray-600">
                We assess your profile and advise on the most suitable visa
                option.
              </p>
            </div>
            <div className="p-6 border rounded-xl">
              <h4 className="font-bold mb-2">2. Documentation</h4>
              <p className="text-sm text-gray-600">
                We guide you on required documents and review them for accuracy.
              </p>
            </div>
            <div className="p-6 border rounded-xl">
              <h4 className="font-bold mb-2">3. Submission & Follow-up</h4>
              <p className="text-sm text-gray-600">
                Support through submission, biometrics, and interview stages.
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
            Start Your Visa Application the Right Way
          </motion.h2>

          <p className="text-lg mb-8 opacity-90">
            Avoid delays and rejections. Speak with our visa consultants today.
          </p>

          <Link
            to="/consultation"
            className="inline-flex items-center gap-3 bg-white text-blue-700 px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-105 transition"
          >
            Book a Consultation <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default VisaAssistance;
