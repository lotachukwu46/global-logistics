import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  BriefcaseMedical,
  ClipboardCheck,
  DollarSign,
  FileCheck,
  ListOrdered,
  MapPin,
  Stethoscope,
} from "lucide-react";
import { Link } from "react-router-dom";

// --- Components ---

// Animation utility
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

// New component for a single process step
const ProcessStep = ({ number, title, description, icon: Icon }) => (
  <motion.div
    variants={fadeUp}
    transition={{ duration: 0.5, delay: number * 0.15 }}
    className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-lg border-l-4 border-primary"
  >
    <div className="flex-shrink-0 flex flex-col items-center">
      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-white text-xl font-bold">
        {number}
      </div>
      <div className="h-12 w-0.5 bg-gray-300 last:hidden" />
    </div>
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
        <Icon size={20} className="text-primary" />
        {title}
      </h3>
      <p className="text-gray-600 text-base">{description}</p>
    </div>
  </motion.div>
);

// --- Main Component ---

const USANclex = () => {
  // Define NCLEX-specific features for the sidebar
  const NCLEX_FEATURES = [
    { icon: Stethoscope, title: "Targeted Nursing Visas (H-1B, EB-3)" },
    { icon: BookOpen, title: "NCLEX Exam Preparation & Strategy" },
    { icon: ClipboardCheck, title: "State-Specific Licensing Compliance" },
    { icon: Award, title: "Credential Evaluation (CGFNS/NACES)" },
  ];

  const NCLEX_PROCESS_STEPS = [
    {
      number: 1,
      title: "Credential Evaluation & Eligibility",
      description:
        "We manage the verification of your foreign nursing education (CGFNS/NACES) to confirm equivalence to U.S. standards. This is the crucial first hurdle.",
      icon: FileCheck,
    },
    {
      number: 2,
      title: "NCLEX Exam Readiness",
      description:
        "We guide you through the process of obtaining an Authorization to Test (ATT) and provide resources and strategies for passing the NCLEX-RN.",
      icon: BookOpen,
    },
    {
      number: 3,
      title: "State-Specific Licensing",
      description:
        "Once the NCLEX is passed, we assist in meeting the unique requirements of the specific U.S. state Board of Nursing where you plan to practice.",
      icon: ClipboardCheck,
    },
    {
      number: 4,
      title: "Job Placement Support & Sponsorship",
      description:
        "Leverage our job search resources (resume/LinkedIn) and connect with U.S. healthcare employers willing to provide visa sponsorship (EB-3 or H-1B).",
      icon: BriefcaseMedical,
    },
    {
      number: 5,
      title: "Visa Petition & Immigration",
      description:
        "Our legal support coordinates the filing of your visa petition (I-140 for EB-3) to secure your Lawful Permanent Resident status or temporary work visa.",
      icon: ArrowRight,
    },
  ];

  return (
    <main className="w-full">
      {/* HERO */}
      <section className="relative min-h-[65vh] flex items-center bg-gradient-to-br from-blue-900 via-gray-900 to-red-800 overflow-hidden">
        <div className="absolute inset-0 opacity-80 bg-black" aria-hidden />
        <div className="relative z-10 container mx-auto px-4 py-32 max-w-6xl text-white">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium uppercase mb-6">
              <Stethoscope size={16} /> USA Healthcare Pathway
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              NCLEX Pathway: Your U.S. Nursing Career
            </h1>
            <p className="mt-6 text-xl text-gray-200 max-w-3xl">
              Guided program for international nurses: pass NCLEX, obtain state
              license, and secure a work-authorized visa.
            </p>
            <div className="mt-12 flex flex-wrap gap-4">
              <Link
                to="/consultation"
                className="bg-primary text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-primary/90 transition transform hover:scale-[1.02]"
              >
                Start My Assessment
              </Link>
              <Link
                to="#process"
                className="border-2 border-white/50 px-10 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition"
              >
                View Process Steps
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* NEW: STEP-BY-STEP PROCESS SECTION */}
      <section id="process" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.h2
            className="text-4xl font-bold text-gray-900 mb-4 text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <ListOrdered size={32} className="inline-block mr-2 text-primary" />
            The 5-Step NCLEX Immigration Roadmap
          </motion.h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-16 text-center">
            We break down the complex pathway into clear, manageable stages,
            providing support at every checkpoint.
          </p>

          <div className="grid lg:grid-cols-2 gap-10">
            {NCLEX_PROCESS_STEPS.map((step) => (
              <ProcessStep key={step.number} {...step} />
            ))}
          </div>
        </div>
      </section>

      {/* CORE CONTENT & SIDEBAR SECTION (Reworked to fit new flow) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-3 gap-12 items-start">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-2"
          >
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              U.S. Nursing: Career, Life, and Visa Pathways
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              Working as a registered nurse in the United States is one of the
              most rewarding and secure career paths for international
              professionals. It offers immense earning potential and stability.
            </p>

            <div className="featured-desc">
              <h3 className="text-2xl font-semibold mt-10 mb-4 border-b pb-2">
                The U.S. Healthcare Ecosystem & Lifestyle
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                The U.S. healthcare system, known for its cutting-edge
                technology and patient-focused care, is constantly in need of
                skilled professionals. This demand translates directly into high
                demand and competitive salaries for Registered Nurses (RNs)
                nationwide.
              </p>

              <h4 className="text-xl font-bold mt-8 mb-3">
                Working and Living Advantages
              </h4>
              <ul className="list-disc list-inside space-y-3 text-gray-700 pl-4">
                <li>
                  **High Demand & Pay:** Highly competitive salaries and stable
                  employment across all U.S. states.
                </li>
                <li>
                  **Professional Growth:** Access to top medical research,
                  specialized training, and career ladder programs.
                </li>
                <li>
                  **Multicultural Environment:** Welcoming, diverse communities
                  and cities that cater to global professionals.
                </li>
              </ul>

              <h3 className="text-2xl font-semibold mt-10 mb-4 border-b pb-2">
                Common Visa Pathways for Nurses
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                The most secure long-term visa options for nurses are
                employment-based immigrant visas (Green Cards), primarily the
                EB-3 category.
              </p>

              <ul className="list-disc list-inside space-y-3 text-gray-700 pl-4">
                <li>
                  **Immigrant Visas (Green Card - EB-3):** This is the **most
                  common and preferred** path. It is often sponsored by a U.S.
                  hospital and leads directly to Lawful Permanent Residency,
                  offering long-term security.
                </li>
                <li>
                  **Non-Immigrant Visas (H-1B):** Available for specialty roles
                  that qualify as a "specialty occupation" (requiring a
                  Bachelor's degree or higher in a specialized field). This is a
                  temporary visa.
                </li>
              </ul>
              <p className="text-gray-700 mt-4 italic">
                Our consultants specialize in coordinating the visa application
                with your licensing process to minimize gaps and delays,
                ensuring a smooth transition to the U.S.
              </p>
            </div>
          </motion.div>

          {/* SIDEBAR: Specific Program Features (Unchanged) */}
          <motion.div
            className="p-8 bg-red-50 border-r-4 border-red-600 rounded-xl shadow-inner mt-8 lg:mt-0 sticky top-10"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin size={24} className="text-red-600" /> **NCLEX Program
              Focus**
            </h3>
            <ul className="space-y-4 text-gray-700">
              {NCLEX_FEATURES.map((item, index) => (
                <li key={index} className="flex items-start gap-3 font-medium">
                  <item.icon
                    className="text-red-600 flex-shrink-0 mt-1"
                    size={20}
                  />
                  {item.title}
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-4 border-t">
              <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                <DollarSign size={20} className="text-green-600" /> Salary
                Potential
              </h4>
              <p className="text-sm text-gray-600">
                U.S. Registered Nurses often command salaries significantly
                higher than global averages. Our job placement support helps
                connect you with employers offering competitive compensation and
                benefits, including healthcare insurance.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* DISCLAIMER / JOB PLACEMENT CTA (Unchanged) */}
      <section className="bg-gray-100 py-16 border-t">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="p-6 bg-white rounded-xl shadow-md border-l-4 border-primary grid md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2">
              <h5 className="font-extrabold text-xl mb-2 text-primary">
                Disclaimer on Job Services
              </h5>
              <p className="text-sm text-gray-700">
                Our support includes Resume Writing, LinkedIn Optimization, and
                Job Search Strategy (Resume Marketing). We **do not** act as a
                placement or recruitment agency and **cannot guarantee job
                placement** with any U.S. employer.
              </p>
            </div>
            <div className="md:col-span-1 text-center">
              <Link
                to="/work-permits/job-search"
                className="inline-flex items-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
              >
                Job Search Support <Briefcase size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION (CTA) (Unchanged) */}
      <section className="bg-primary/95 py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center text-white">
          <motion.h2
            className="text-4xl font-extrabold mb-4"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Don't Guess Your Credentials — Verify Them.
          </motion.h2>
          <p className="text-lg mb-10 opacity-90">
            The first step is verifying your foreign education. Start your
            professional assessment now to confirm your eligibility for the
            NCLEX and subsequent U.S. visa sponsorship.
          </p>

          <Link
            to="/consultation"
            className="inline-flex items-center gap-3 bg-white text-primary px-12 py-4 rounded-xl font-bold text-lg shadow-2xl transition transform hover:scale-[1.05]"
          >
            Start My Credential Review <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default USANclex;
