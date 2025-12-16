import { useState } from "react";

const FAQItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left py-4 flex justify-between items-center font-semibold text-gray-800"
      >
        {question}
        <span>{open ? "-" : "+"}</span>
      </button>
      {open && <p className="p-4 text-gray-700">{answer}</p>}
    </div>
  );
};

const Netherlands = () => {
  return (
    <main className="w-full">
      {/* HERO */}
      <section
        className="relative min-h-[60vh] flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://euhelpers.co.uk/uploads/2023/6/netherlands-work-kb.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Netherlands</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
            Work in the Netherlands: your guide to jobs, visas, culture, and
            life in this thriving European country.
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-6">
            Creating a World-Class Work Environment
          </h2>
          <p className="mb-4 text-gray-700 leading-relaxed">
            The Netherlands is known for its beautiful landscapes, rich cultural
            heritage, and strong economy. It is a popular destination for
            expatriates seeking work opportunities and a high quality of life.
          </p>
          <p className="mb-4 text-gray-700 leading-relaxed">
            Capital: Amsterdam. Other major cities: Rotterdam, Utrecht, The
            Hague.
          </p>
        </div>
      </section>

      {/* ECONOMY */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-4">Economic Overview</h2>
          <p className="text-gray-700 leading-relaxed">
            The Netherlands has a strong and diverse economy, with key sectors
            including agriculture, manufacturing, technology, and services. It
            is a hub for international trade, business, and innovation.
          </p>
        </div>
      </section>

      {/* WORK PERMITS */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-4">Work Permits & Visas</h2>
          <ul className="list-disc list-inside space-y-3 text-gray-700">
            <li>
              <strong>EU/EEA/Swiss Nationals:</strong> No permit required.
            </li>
            <li>
              <strong>Non-EU/EEA/Swiss:</strong> Requires work & residence
              permit, usually employer-sponsored.
            </li>
            <li>
              <strong>Highly Skilled Migrant Program:</strong> Streamlined path
              for skilled workers.
            </li>
          </ul>
        </div>
      </section>

      {/* COST OF LIVING */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-4">Housing & Cost of Living</h2>
          <p className="text-gray-700 leading-relaxed mb-2">
            Rental market is competitive, especially in Amsterdam and Utrecht.
            Expect deposits and references.
          </p>
          <ul className="list-disc list-inside text-gray-700">
            <li>Types: Apartments, houses, shared accommodations.</li>
            <li>Expat housing assistance sometimes provided by employers.</li>
          </ul>
        </div>
      </section>

      {/* HEALTHCARE & EDUCATION */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-4">Healthcare & Education</h2>
          <p className="text-gray-700 leading-relaxed mb-2">
            Health insurance is mandatory. Dutch education is highly regarded
            with options for local, international, and bilingual schools.
          </p>
        </div>
      </section>

      {/* CULTURE & WORKING STYLE */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-4">Culture & Working Style</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Work-life balance: 40-hour week, generous vacation.</li>
            <li>Meetings: Efficient, punctual, English widely spoken.</li>
            <li>Dress code: Formal but industry-dependent.</li>
            <li>Public transport & cycling widely used for commuting.</li>
            <li>Registration: BSN (Burger Service Nummer) required.</li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-6">FAQs</h2>
          <FAQItem
            question="How can I find a job in the Netherlands as a foreigner?"
            answer="Search on job websites, LinkedIn, and Dutch recruitment agencies. Tailor your CV to Dutch standards. Learning some Dutch can help."
          />
          <FAQItem
            question="What are the typical working conditions in the Netherlands?"
            answer="Standard 40-hour workweek, good work-life balance, paid vacation, parental leave, healthcare, and strong worker rights."
          />
          <FAQItem
            question="What is the income tax rate in the Netherlands?"
            answer="Progressive tax, ranging ~37%-52%, plus an 8% tax on some income. Tax treaties and deductions may apply."
          />
        </div>
      </section>
    </main>
  );
};

export default Netherlands;
