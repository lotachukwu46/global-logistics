import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  FileText,
  Globe,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const programs = [
    {
      title: "Germany Opportunity Card",
      desc: "Points-based access to the German labor market without a prior job offer.",
      href: "/work-permits/germany-opportunity",
      primary: true,
    },
    {
      title: "Canada LMIA",
      desc: "Employer-sponsored work permits backed by verified job offers.",
      href: "/work-permits/canada-lmia",
    },
    {
      title: "Schengen Work Permits",
      desc: "Structured routes across major Schengen countries.",
      href: "/work-permits/schengen",
    },
    {
      title: "USA NCLEX (Nurses)",
      desc: "Licensing guidance and placement for healthcare professionals.",
      href: "/work-permits/usa-nclex",
    },
  ];

  const steps = [
    {
      title: "Eligibility Review",
      desc: "Strict assessment against official immigration rules.",
    },
    {
      title: "Program Matching",
      desc: "Only realistic, legally supported pathways are recommended.",
    },
    {
      title: "Document Compliance",
      desc: "All documents reviewed for accuracy and consistency.",
    },
    {
      title: "Submission & Tracking",
      desc: "We submit, track, and communicate outcomes clearly.",
    },
  ];

  return (
    <main className="w-full">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/banner2.png')" }}
        />
        <div className="absolute inset-0 bg-black/80" />

        <div className="relative z-10 container mx-auto px-4 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold bg-white text-primary px-4 py-2 rounded-full mb-6"
          >
            <ShieldCheck size={16} /> Licensed · Risk-Screened
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-5xl font-extrabold text-white leading-tight"
          >
            Know You Qualify <br className="hidden sm:block" />
            <span className="text-primary">Before You Apply</span>
          </motion.h1>

          <p className="mt-6 text-base sm:text-lg text-gray-200 max-w-xl mx-auto">
            We evaluate your eligibility using official immigration criteria —
            no assumptions, no sales talk.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/consultation"
              className="bg-primary text-white px-8 py-4 rounded-lg font-semibold text-base hover:bg-primary/90 transition"
            >
              Check Eligibility
            </Link>
            <Link
              to="/work-permits"
              className="border border-white/30 text-white px-8 py-4 rounded-lg font-medium hover:bg-white/10 transition"
            >
              View Programs
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 text-white/90">
            {[
              { icon: Globe, label: "7+ Countries" },
              { icon: CheckCircle, label: "450+ Approvals" },
              { icon: FileText, label: "Verified Docs" },
              { icon: Users, label: "10+ Years" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center gap-2"
              >
                <item.icon className="text-primary" />
                <span className="text-xs sm:text-sm font-semibold">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="bg-secondary py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Supported Work Permit Programs
          </h2>

          <div className="grid gap-6 sm:grid-cols-2">
            {programs.map((p) => (
              <Link
                key={p.title}
                to={p.href}
                className={`bg-white p-6 rounded-xl shadow hover:shadow-lg transition border ${
                  p.primary ? "border-primary" : ""
                }`}
              >
                <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                <p className="text-gray-600 mb-4">{p.desc}</p>
                <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm">
                  Learn More <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Our Process
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="p-6 rounded-xl border bg-gray-50"
              >
                <div className="text-primary text-3xl font-bold mb-2">
                  {i + 1}
                </div>
                <h4 className="font-semibold mb-2">{step.title}</h4>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20 text-white text-center">
        <div className="container mx-auto px-4 max-w-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Start With Eligibility
          </h2>
          <p className="mb-8 text-white/90">
            Reduce risk. Avoid rejections. Get clarity before applying.
          </p>
          <Link
            to="/consultation"
            className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Book Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
