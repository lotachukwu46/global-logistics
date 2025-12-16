import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle,
  Globe,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };

const SCORING_CRITERIA = {
  education: [
    { label: "German qualification (full recognition)", points: 4 },
    { label: "Foreign degree (partial recognition)", points: 3 },
    { label: "Professional vocational training (2+ years)", points: 2 },
    { label: "None of the above", points: 0 },
  ],
  experience: [
    { label: "3+ years in the last 7 years", points: 3 },
    { label: "2+ years in the last 5 years", points: 2 },
    { label: "Less than 2 years", points: 0 },
  ],
  language: [
    { label: "German B2 or higher", points: 3 },
    { label: "German B1", points: 2 },
    { label: "German A2 (plus English B2)", points: 1 },
    { label: "Only English B2", points: 0 },
  ],
  age: [
    { label: "Under 35 years old", points: 2 },
    { label: "35 to 40 years old", points: 1 },
    { label: "Over 40 years old", points: 0 },
  ],
};

const GermanyOpportunity = () => {
  const [points, setPoints] = useState({
    education: 0,
    experience: 0,
    language: 0,
    age: 0,
  });

  const totalPoints = Object.values(points).reduce((sum, p) => sum + p, 0);
  const isEligible = totalPoints >= 6;
  const handleChange = (field, value) =>
    setPoints((prev) => ({ ...prev, [field]: parseInt(value) || 0 }));

  return (
    <main className="w-full  text-gray-800">
      {/* HERO */}
      <section
        className="relative min-h-[60vh] flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://euhelpers.co.uk/uploads/2023/6/germany-work-kb.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container mx-auto px-6 py-24 text-center text-white">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wide mb-6">
              <Globe size={16} /> Skilled Migration Program
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
              Germany Opportunity Card (Chancenkarte)
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
              The point-based entry route for skilled workers in Germany.
              Calculate your score and prepare your application.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 max-w-7xl grid lg:grid-cols-3 gap-12">
          {/* LEFT: Calculator */}
          <motion.div
            className="lg:col-span-1 lg:sticky lg:top-10 space-y-8"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Calculator */}
            <div className="bg-gray-50 p-6 rounded-xl shadow-lg border-t-4 border-blue-600">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-gray-900">
                <ShieldCheck size={24} className="text-blue-600" /> Eligibility
                Calculator
              </h2>
              <p className="mb-4 text-gray-600 text-sm">
                Minimum 6 points required to qualify.
              </p>
              <div className="space-y-4 mb-6">
                {Object.keys(SCORING_CRITERIA).map((field) => (
                  <div key={field}>
                    <label className="block mb-1 font-semibold capitalize text-sm">
                      {field} Criteria
                    </label>
                    <select
                      value={points[field]}
                      onChange={(e) => handleChange(field, e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    >
                      {SCORING_CRITERIA[field].map((option) => (
                        <option key={option.label} value={option.points}>
                          {option.label} ({option.points} pts)
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 text-center rounded-lg border-2 border-gray-300">
                <span className="text-xl font-bold">Total Points: </span>
                <span
                  className={`text-3xl font-extrabold ${
                    isEligible ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {totalPoints} / 6
                </span>
              </div>
              <div
                className={`mt-4 p-3 rounded-lg text-white font-bold text-center ${
                  isEligible ? "bg-green-500" : "bg-red-500"
                }`}
              >
                {isEligible ? (
                  <span className="flex items-center justify-center gap-2">
                    <CheckCircle size={20} /> Eligible!
                  </span>
                ) : (
                  "Not Yet Eligible"
                )}
              </div>
            </div>

            {/* Language Info */}
            <div className="bg-white p-6 rounded-xl shadow-lg border">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2 text-gray-900">
                <BookOpen size={20} className="text-blue-600" /> Language
                Snapshot
              </h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>Primary: German A1 or English B2</li>
                <li>Point Advantage: German B1/B2 maximizes score</li>
                <li>Proof: Official certificates required</li>
              </ul>
            </div>
          </motion.div>

          {/* RIGHT: Steps */}
          <motion.div
            className="lg:col-span-2 space-y-12"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-3xl font-bold text-gray-900">
              3-Step Application Service
            </h2>
            <p className="text-lg text-gray-700 border-l-4 border-yellow-500 pl-4 italic">
              Chancenkarte allows non-EU skilled workers a one-year visa to find
              employment. We guide you through each step.
            </p>

            {/* Step 1 */}
            <div className="bg-white p-8 rounded-xl shadow-lg border">
              <h3 className="text-3xl font-bold mb-4 flex items-center gap-3 text-blue-600">
                <Upload size={32} /> 1. Secure Document Verification
              </h3>
              <p className="text-gray-700 mb-6">
                Upload diplomas, CV, and certificates. Verified for authenticity
                with German authorities.
              </p>
              <form className="space-y-4">
                <div>
                  <label className="block mb-1 font-medium text-gray-700">
                    Passport/ID & CV (PDF)
                  </label>
                  <input
                    type="file"
                    className="w-full p-3 border rounded-lg bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:bg-blue-600 file:text-white hover:file:bg-blue-700 transition"
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium text-gray-700">
                    Certificates & Language Proof
                  </label>
                  <input
                    type="file"
                    multiple
                    className="w-full p-3 border rounded-lg bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:bg-blue-600 file:text-white hover:file:bg-blue-700 transition"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition flex items-center gap-2"
                >
                  Upload & Submit <ArrowRight size={18} />
                </button>
              </form>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-8 rounded-xl shadow-lg border">
              <h3 className="text-3xl font-bold mb-4 flex items-center gap-3 text-blue-600">
                <CheckCircle size={32} /> 2. Profile Assessment
              </h3>
              <p className="text-gray-700">
                After review, receive your eligibility confirmation and next
                steps guidance.
              </p>
              <Link
                to="/consultation"
                className="inline-flex items-center gap-2 mt-6 text-blue-600 font-semibold hover:underline"
              >
                Learn More <ArrowRight size={16} />
              </Link>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-8 rounded-xl shadow-lg border">
              <h3 className="text-3xl font-bold mb-4 flex items-center gap-3 text-blue-600">
                <Calendar size={32} /> 3. Book Consultation
              </h3>
              <p className="text-gray-700 mb-6">
                Schedule your final consultation for document review and visa
                preparation.
              </p>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-1 font-medium text-gray-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-lg focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full p-3 border rounded-lg focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block mb-1 font-medium text-gray-700">
                    Preferred Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    className="w-full p-3 border rounded-lg focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>
                <div className="md:col-span-2 text-center">
                  <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-700 transition flex items-center justify-center gap-2 mx-auto">
                    Book Consultation <ArrowRight size={18} />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 py-16">
        <div className="container mx-auto px-6 max-w-4xl text-center text-white">
          <motion.h2
            className="text-3xl font-extrabold mb-4"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Ensure Your Document Recognition
          </motion.h2>
          <p className="text-lg mb-8 opacity-90">
            We handle the complex verification process for foreign
            qualifications.
          </p>
          <Link
            to="/consultation"
            className="inline-flex items-center gap-3 bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg shadow-lg transition transform hover:scale-[1.05]"
          >
            Start Verification <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default GermanyOpportunity;
