import { motion } from "framer-motion";
import { CheckCircle, Download, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Documentation() {
  const travelDocs = [
    "International Passport",
    "Visa Application Form",
    "Flight Itinerary",
    "Hotel Reservation",
    "Travel Insurance",
    "Proof of Funds",
  ];

  const workPermitDocs = [
    "Curriculum Vitae (CV)",
    "Educational Certificates",
    "Credential Evaluation (if required)",
    "Job Offer / LMIA (program dependent)",
    "Police Clearance",
    "Medical Examination",
  ];

  const templates = [
    { name: "Professional CV Template", file: "/templates/cv-template.pdf" },
    { name: "Statement of Purpose Guide", file: "/templates/sop-guide.pdf" },
    {
      name: "Work Experience Letter Sample",
      file: "/templates/experience-letter.pdf",
    },
  ];

  return (
    <main className="w-full">
      {/* HERO */}
      <section className="bg-secondary py-20">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.h1
            className="text-4xl font-extrabold mb-4"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            Required Documentation
          </motion.h1>
          <p className="text-muted-foreground text-lg">
            Accurate documentation is critical. Missing or incorrect documents
            can delay or permanently affect your application.
          </p>
        </div>
      </section>

      {/* TRAVEL DOCS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold mb-10">Travel Documentation</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {travelDocs.map((doc) => (
              <div
                key={doc}
                className="flex items-start gap-3 bg-secondary p-6 rounded-xl"
              >
                <CheckCircle className="text-primary mt-1" />
                <p>{doc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORK PERMIT DOCS */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold mb-10">
            Work Permit Documentation
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {workPermitDocs.map((doc) => (
              <div
                key={doc}
                className="flex items-start gap-3 bg-white p-6 rounded-xl shadow-sm"
              >
                <CheckCircle className="text-primary mt-1" />
                <p>{doc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOWNLOADS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold mb-10">Downloadable Templates</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {templates.map((t) => (
              <a
                key={t.name}
                href={t.file}
                download
                className="border p-6 rounded-xl flex items-center gap-4 hover:bg-secondary transition"
              >
                <FileText className="text-primary" />
                <span className="font-semibold">{t.name}</span>
                <Download className="ml-auto text-muted-foreground" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-white text-center">
        <h2 className="text-4xl font-extrabold mb-6">
          Need Help With Your Documents?
        </h2>
        <p className="mb-10 text-lg opacity-90">
          Get professional guidance before submission.
        </p>
        <Link
          to="/consultation"
          className="bg-white text-primary px-10 py-4 rounded-lg font-bold hover:bg-gray-100 transition"
        >
          Book Consultation
        </Link>
      </section>
    </main>
  );
}
