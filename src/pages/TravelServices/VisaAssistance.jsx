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

export default function VisaAssistance() {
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
              Visa & Immigration Support
            </span>

            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Visa Applications Done Properly
            </h1>

            <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
              We help individuals and families apply for tourist, study, and
              work visas with accuracy, compliance, and professional guidance
              from start to finish.
            </p>
          </motion.div>
        </div>
      </section>

      {/* VISA SERVICES */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            Visa Services We Provide
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Tourist */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl border shadow-lg p-8"
            >
              <FileText className="text-blue-600 mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Tourist Visas</h3>
              <p className="text-gray-600 mb-4">
                Short-term travel visas for holidays, family visits, and
                business-related travel.
              </p>

              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Application form completion
                </li>
                <li className="flex gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Financial & supporting document checks
                </li>
                <li className="flex gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Embassy appointment guidance
                </li>
              </ul>
            </motion.div>

            {/* Student */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl border shadow-lg p-8"
            >
              <GraduationCap className="text-blue-600 mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Student Visas</h3>
              <p className="text-gray-600 mb-4">
                Support for students applying to universities, colleges, and
                language schools abroad.
              </p>

              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  School & offer letter review
                </li>
                <li className="flex gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Proof of funds & sponsorship guidance
                </li>
                <li className="flex gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Interview & biometrics preparation
                </li>
              </ul>
            </motion.div>

            {/* Work */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl border shadow-lg p-8"
            >
              <Briefcase className="text-blue-600 mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Work Visas & Permits</h3>
              <p className="text-gray-600 mb-4">
                Employment-based visa and work permit support for approved
                destinations.
              </p>

              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Eligibility assessment
                </li>
                <li className="flex gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Employer & permit documentation
                </li>
                <li className="flex gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Application monitoring & follow-up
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
            How We Handle Your Application
          </motion.h2>

          <p className="text-gray-700 mb-10 max-w-3xl mx-auto">
            Our process is structured to reduce errors, delays, and avoidable
            refusals.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 border rounded-xl">
              <h4 className="font-bold mb-2">1. Assessment</h4>
              <p className="text-sm text-gray-600">
                We review your profile and advise on the most realistic visa
                option.
              </p>
            </div>
            <div className="p-6 border rounded-xl">
              <h4 className="font-bold mb-2">2. Documentation</h4>
              <p className="text-sm text-gray-600">
                Required documents are reviewed for accuracy and compliance.
              </p>
            </div>
            <div className="p-6 border rounded-xl">
              <h4 className="font-bold mb-2">3. Submission</h4>
              <p className="text-sm text-gray-600">
                Guidance through submission, biometrics, interviews, and
                follow-up.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERTS */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            Our Visa Experts
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Expert
              name="Isaac Asare"
              title="UK & Global Visa Document Specialist"
              services={[
                "UK visas (work, study, family, tourism)",
                "International visas (US, Canada, Australia)",
                "Document preparation & review",
                "Application tracking",
              ]}
              contact="CV_sirIke@mcaidelogistics.com | +233200994893"
            />

            <Expert
              name="Mr. Osei Samuel"
              title="Canada, UK, USA & Schengen Study Visa Expert"
              services={[
                "Study visas & school placement",
                "Passport services",
                "Land documentation",
                "Birth certificate processing",
                "Global visa assistance",
              ]}
              contact="mcaidelogistics@gmail.com | +233247240343"
            />

            <Expert
              name="Dudkina Alyona"
              title="Work Permit & Schengen Study Visa Specialist"
              services={[
                "Work permits",
                "Schengen study visas",
                "School applications",
                "Civil & passport documentation",
              ]}
              contact="mcaidelogistics@gmail.com | +233206435188"
            />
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
            Ready to Begin Your Visa Application?
          </motion.h2>

          <p className="text-lg mb-8 opacity-90">
            Speak with a qualified consultant and get clear guidance before you
            apply.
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
}

function Expert({ name, title, services, contact }) {
  return (
    <div className="bg-white rounded-xl border shadow-lg p-8">
      <h3 className="text-xl font-bold mb-2">{name}</h3>
      <p className="text-sm text-blue-700 font-semibold mb-3">{title}</p>
      <ul className="text-sm text-gray-700 space-y-2 mb-4">
        {services.map((s, i) => (
          <li key={i}>• {s}</li>
        ))}
      </ul>
      <p className="text-sm text-gray-600">{contact}</p>
    </div>
  );
}
