import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CheckCircle,
  Clock,
  FileText,
  Globe,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

// --- Components ---

// Animation utility
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

// Component for a single country/program card
const ProgramCard = ({
  flag,
  title,
  subtitle,
  link,
  features,
  color,
  textColor,
}) => (
  <motion.div
    variants={fadeUp}
    className={`p-6 rounded-xl shadow-lg border-t-4 ${color} transition duration-300 hover:shadow-2xl flex flex-col h-full`}
  >
    <h3 className="text-2xl font-bold mb-2 flex items-center">
      <span className="mr-3 text-3xl">{flag}</span>
      {title}
    </h3>
    <p className={`text-sm font-semibold mb-4 ${textColor}`}>{subtitle}</p>

    <div className="space-y-2 mt-auto">
      {features.map((item) => (
        <div
          key={item}
          className="flex items-start gap-2 text-gray-700 text-sm"
        >
          <CheckCircle
            size={16}
            className="text-primary flex-shrink-0 mt-0.5"
          />
          <span>{item}</span>
        </div>
      ))}
    </div>

    <Link
      to={link}
      className={`mt-6 inline-flex items-center justify-center gap-2 bg-primary/90 text-white px-5 py-2.5 rounded-lg font-semibold text-center text-sm transition hover:bg-primary`}
    >
      Explore Program <ArrowRight size={18} />
    </Link>
  </motion.div>
);

// --- Main Component ---

export default function WorkPermitsOverview() {
  return (
    <main className="w-full">
      {/* HERO */}
      <section className="relative min-h-[65vh] flex items-center bg-gray-900 overflow-hidden">
        {/* Background Overlay for professional look */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-blue-900 via-gray-900 to-blue-800 opacity-90"
          aria-hidden
        />
        <div className="relative z-10 container mx-auto px-4 py-32 max-w-6xl text-white">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wider mb-6">
              <Globe size={16} />
              Global Mobility Solutions
            </span>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
              Your Career, <br className="hidden sm:inline" />
              **Unbound.**
            </h1>

            <p className="mt-6 text-xl text-gray-200 max-w-4xl">
              Gain professional, guided access to recognized **long-term work
              permit programs** for skilled professionals targeting top global
              destinations: Europe, Canada, and the USA.
            </p>

            <div className="mt-12 flex flex-wrap gap-4">
              <Link
                to="/consultation"
                className="bg-primary text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-primary/90 transition transform hover:scale-[1.02]"
              >
                Check My Eligibility
              </Link>

              <Link
                to="#programs"
                className="border-2 border-white/50 px-10 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition"
              >
                Explore Programs
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VALUE PROPOSITION SECTION */}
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
              Work Abroad With **Clarity and Confidence**
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              Navigating global work permits involves strict legal, financial,
              and country-specific rules. We ensure you follow the **precise
              legal path** from the beginning, drastically reducing the risk of
              rejections, delays, and costly assumptions.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: "Risk Mitigation",
                  text: "Pre-application screening to ensure program suitability and document compliance.",
                },
                {
                  icon: FileText,
                  title: "Documentation Mastery",
                  text: "Program-specific checklists, templates, and guidance for flawless submission.",
                },
                {
                  icon: Clock,
                  title: "Transparent Timelines",
                  text: "Clear, step-by-step process flows and realistic expectation setting.",
                },
                {
                  icon: Briefcase,
                  title: "Career Compliance",
                  text: "Alignment with official immigration frameworks for genuine, long-term employment.",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="p-4 flex items-start gap-4"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  variants={fadeUp}
                >
                  <item.icon
                    className="text-primary flex-shrink-0 mt-1"
                    size={28}
                  />
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Trust Block - Smaller and more impactful */}
          <motion.div
            className="p-8 bg-blue-50 border-l-4 border-primary rounded-xl shadow-inner mt-8 lg:mt-0"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin size={24} className="text-primary" /> Global Footprint
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center gap-3 font-medium">
                🇪🇺 Schengen Zone: Work and Travel
              </li>
              <li className="flex items-center gap-3 font-medium">
                🇨🇦 Canada: Skilled Immigration
              </li>
              <li className="flex items-center gap-3 font-medium">
                🇩🇪 Germany: Direct Access Programs
              </li>
              <li className="flex items-center gap-3 font-medium">
                🇺🇸 USA: Specialty Visa Support
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 2. WORK PERMIT & IMMIGRATION PROGRAMS (NEW DEDICATED SECTION) */}
      <section id="programs" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Premier Work Permit & Visa Programs
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Select the right pathway for your long-term career goals. Each
              program is meticulously detailed with its unique requirements and
              application process.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProgramCard
              flag="🇪🇺"
              title="Schengen Work Permits"
              subtitle="Germany, Netherlands, France, Italy, Poland"
              link="/work-permits/schengen"
              features={[
                "Multi-country work access",
                "Full list of required documents",
                "Dedicated eligibility check form",
                "Structured process timeline",
              ]}
              color="border-primary"
              textColor="text-primary"
            />

            <ProgramCard
              flag="🇨🇦"
              title="Canada – LMIA Work Permit"
              subtitle="The Employer-Driven Immigration Stream"
              link="/work-permits/canada-lmia"
              features={[
                "LMIA approval process guide",
                "Employer–Employee collaboration focus",
                "Step-by-step application walkthrough",
                "CV/Document submission portal",
              ]}
              color="border-red-600"
              textColor="text-red-600"
            />

            <ProgramCard
              flag="🇩🇪"
              title="Germany – Opportunity Card"
              subtitle="Chancenkarte: Point-Based Skilled Migration"
              link="/work-permits/germany-chancenkarte"
              features={[
                "Official Points calculator tool",
                "Detailed language level requirements",
                "Integrated document upload",
                "Appointment scheduling for assessment",
              ]}
              color="border-yellow-500"
              textColor="text-yellow-500"
            />

            <ProgramCard
              flag="🇺🇸"
              title="USA – NCLEX Pathway"
              subtitle="Specialized Visa Support for Nurses"
              link="/work-permits/usa-nclex"
              features={[
                "NCLEX exam prep guidance",
                "Credential evaluation assistance",
                "State licensing support",
                "Job placement resources",
              ]}
              color="border-blue-700"
              textColor="text-blue-700"
            />
          </div>
        </div>
      </section>

      {/* FEATURED CONTENT SECTION - EU Focus (Retained) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">
              Deep Dive
            </span>
            <h2 className="text-4xl font-bold mb-8">
              Life and Career Building in Europe
            </h2>

            <div className="mb-8">
              <img
                className="w-full rounded-xl shadow-xl mb-6 object-cover h-64"
                src="/banner.png"
                alt="Work in Europe"
              />
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Europe, a culturally rich continent with diverse nations, beckons
              individuals worldwide seeking better prospects. With its strong
              commitment to human rights, social welfare, and economic progress,
              Europe allures with opportunities for enriching encounters. The
              European Union (EU) plays a vital role in promoting effortless
              mobility...
            </p>

            {/* Rest of the original content is here, but styled better */}
            {/* The Joys and Realities of Living in Europe */}
            <h3 className="text-2xl font-semibold mt-10 mb-4 border-b pb-2">
              The Joys and Realities of Living in Europe
            </h3>
            <ul className="list-disc list-inside space-y-3 text-gray-700 pl-4">
              <li>
                <strong>Tolerance towards Foreigners:</strong> Europe is known
                for its multiculturalism and acceptance of diversity...
              </li>
              <li>
                <strong>Cost of Living:</strong> The cost of living in Europe
                exhibits substantial variation, contingent upon the specific
                country and city...
              </li>
              <li>
                <strong>Social Life:</strong> Europe offers a vibrant and
                dynamic social scene, with cultural activities, festivals,
                nightlife...
              </li>
            </ul>

            {/* Revealing Europe's Hidden Advantages */}
            <h3 className="text-2xl font-semibold mt-10 mb-4 border-b pb-2">
              Revealing Europe's Hidden Advantages
            </h3>
            <div className="grid sm:grid-cols-2 gap-6 pl-4 text-gray-700">
              <ul className="list-disc list-inside space-y-3">
                <li>
                  <strong>Strong Economy:</strong> Diverse industries, ample job
                  opportunities.
                </li>
                <li>
                  <strong>High Standard of Living:</strong> Robust
                  infrastructure, outstanding healthcare.
                </li>
                <li>
                  <strong>Work-Life Balance:</strong> Shorter hours, generous
                  vacation time, focus on well-being.
                </li>
              </ul>
              <ul className="list-disc list-inside space-y-3">
                <li>
                  <strong>Career Growth:</strong> Leading companies offer
                  professional development.
                </li>
                <li>
                  <strong>Cultural Enrichment:</strong> Exposure to rich
                  cultures, languages, and customs.
                </li>
                <li>
                  <strong>Competitive Salaries:</strong> Many countries offer
                  competitive packages.
                </li>
              </ul>
            </div>

            {/* Decoding the Diverse Job Requirements Landscape */}
            <h3 className="text-2xl font-semibold mt-10 mb-4 border-b pb-2">
              In-Demand Job Sectors
            </h3>
            <ul className="list-disc list-inside space-y-3 text-gray-700 pl-4">
              <li>
                **Technology & IT:** High demand for software developers,
                cybersecurity experts, data analysts, and project managers.
              </li>
              <li>
                **Finance & Banking:** Opportunities in investment banking,
                corporate finance, risk management, and wealth management.
              </li>
              <li>
                **Engineering & Manufacturing:** Roles in mechanical,
                electrical, civil, automotive, aerospace, and industrial
                production.
              </li>
              <li>
                **Healthcare & Life Sciences:** Doctors, nurses, pharmacists,
                researchers, and healthcare administrators.
              </li>
              <li>
                **Marketing, Advertising & PR:** Digital marketers, brand
                managers, and communication specialists.
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION (CTA) */}
      <section className="bg-primary/95 py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center text-white">
          <motion.h2
            className="text-4xl font-extrabold mb-4"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Ready to Take the Next Step?
          </motion.h2>
          <p className="text-lg mb-10 opacity-90">
            Avoid costly errors. Start with a professional, **profile-specific
            eligibility review** to match your skills with the correct global
            program.
          </p>

          <Link
            to="/consultation"
            className="inline-flex items-center gap-3 bg-white text-primary px-12 py-4 rounded-xl font-bold text-lg shadow-2xl transition transform hover:scale-[1.05]"
          >
            Book My Consultation <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}
