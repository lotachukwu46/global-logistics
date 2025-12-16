import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };

// Optional reusable component for list items
const ListItem = ({ children }) => (
  <li className="text-gray-700 leading-relaxed">{children}</li>
);

const Poland = () => {
  return (
    <main className="w-full">
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-br from-blue-800 via-gray-900 to-blue-600 overflow-hidden">
        <div className="absolute inset-0 opacity-80 bg-black" aria-hidden />
        <div className="relative z-10 container mx-auto px-4 text-white text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
              Poland's Dynamic Workforce & Business Landscape
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
              Explore the opportunities in Poland’s growing job market,
              competitive salaries, and vibrant culture.
            </p>
            <div className="mt-8 flex justify-center gap-4 flex-wrap">
              <Link
                to="/consultation"
                className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-dark transition"
              >
                Check Eligibility
              </Link>
              <Link
                to="#work-permit"
                className="border border-white/50 px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition"
              >
                Learn About Work Permits
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURED IMAGE */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <motion.img
            src="https://euhelpers.co.uk/uploads/2023/6/pw-1.jpg"
            alt="Poland Work Opportunities"
            className="rounded-xl shadow-lg mx-auto mb-6"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Poland, the ninth-largest European country, offers promising
              opportunities for job seekers. With a population exceeding 38
              million, strategic location, scenic landscapes, and a strong
              education system, Poland is an ideal destination for immigrants
              seeking employment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              Advantages of Working in Poland
            </h2>
            <ul className="list-disc list-inside space-y-3">
              <ListItem>
                Poland offers a balanced mix of cultural heritage, modernity,
                and affordability.
              </ListItem>
              <ListItem>
                High standard of healthcare and education ensures good quality
                of life.
              </ListItem>
              <ListItem>
                Competitive salaries relative to cost of living; approx. 3,600
                PLN gross per month, varying by sector and experience.
              </ListItem>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* VISA AND WORK PERMIT */}
      <section id="work-permit" className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              Visa & Work Permit Options
            </h2>
            <ul className="list-disc list-inside space-y-3 text-gray-700">
              <ListItem>
                Foreign nationals generally need a work permit and visa unless
                they hold EU/EEA citizenship.
              </ListItem>
              <ListItem>
                <strong>Work Permit (Type A):</strong> For stays over 90 days;
                usually tied to a specific job.
              </ListItem>
              <ListItem>
                <strong>Schengen Visa (C-Type):</strong> Short-term stays (max
                90/180 days) for business; does <em>not</em> allow employment.
              </ListItem>
              <ListItem>
                Consult Polish authorities or immigration lawyers for the latest
                requirements.
              </ListItem>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* BENEFITS OF WORK PERMIT */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              Why Obtain a Work Permit?
            </h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <ListItem>
                Legal authorization to work in Poland and compliance with
                immigration laws.
              </ListItem>
              <ListItem>
                Broader employment opportunities in local and international
                companies.
              </ListItem>
              <ListItem>
                Access to residence permits, enabling legal living arrangements.
              </ListItem>
              <ListItem>
                Job security via verified legal employment status.
              </ListItem>
              <ListItem>
                Career growth and skill development opportunities.
              </ListItem>
              <ListItem>
                Immersive cultural experience, language learning, and personal
                growth.
              </ListItem>
              <ListItem>
                Access to EU labor market and potential opportunities in other
                member states.
              </ListItem>
            </ol>
          </motion.div>
        </div>
      </section>

      {/* JOB REQUIREMENTS */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              Job Requirements
            </h2>
            <p className="text-gray-700 mb-4">
              Requirements vary by sector; English proficiency is usually
              essential, Polish preferred for local interaction.
            </p>
            <ul className="list-disc list-inside space-y-3 text-gray-700">
              <ListItem>
                <strong>IT & Technology:</strong> Software development,
                cybersecurity, data analysis, AI, web/cloud solutions.
              </ListItem>
              <ListItem>
                <strong>Engineering:</strong> Mechanical, electrical, civil,
                automotive; project management and R&D skills.
              </ListItem>
              <ListItem>
                <strong>Finance & Accounting:</strong> Financial analysis,
                auditing, tax, ACCA/CFA certifications valued.
              </ListItem>
              <ListItem>
                <strong>Marketing & Advertising:</strong> Digital marketing,
                brand management, PR, content creation.
              </ListItem>
              <ListItem>
                <strong>Tourism & Hospitality:</strong> Hotel management, event
                planning, tour guiding, restaurant management.
              </ListItem>
              <ListItem>
                <strong>Renewable Energy:</strong> Engineering, project
                management, R&D, sustainability consulting.
              </ListItem>
              <ListItem>
                <strong>Healthcare:</strong> Hospitals, clinics, pharmaceutical
                companies; fluency in Polish often required.
              </ListItem>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* LIVING COSTS */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              Living Costs in Poland
            </h2>
            <div className="overflow-x-auto">
              <table className="table-auto w-full border border-gray-200 rounded-lg">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left">Expense</th>
                    <th className="px-4 py-2 text-left">
                      Cost Range (Monthly)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Rent (1-bedroom city centre)", "2,000-3,500 PLN"],
                    ["Rent (1-bedroom outside centre)", "1,500-2,800 PLN"],
                    ["Utilities (electricity, heating, water)", "250-600 PLN"],
                    ["Internet", "60-100 PLN"],
                    ["Groceries", "600-1,200 PLN"],
                    ["Dining out", "20-60 PLN per meal"],
                    ["Public transport", "90-150 PLN"],
                    ["Gym membership", "100-200 PLN"],
                    ["Mobile plan", "40-80 PLN"],
                    ["Health insurance", "150-300 PLN"],
                    ["Entertainment & leisure", "Varies"],
                  ].map(([expense, cost], i) => (
                    <tr key={i} className="border-t">
                      <td className="px-4 py-2 text-gray-700">{expense}</td>
                      <td className="px-4 py-2 text-gray-700">{cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary/95 py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center text-white">
          <motion.h2
            className="text-4xl font-extrabold mb-4"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Start Your Work Permit Journey in Poland
          </motion.h2>
          <p className="text-lg mb-10 opacity-90">
            Verify your eligibility, understand visa requirements, and secure
            your future career in Poland.
          </p>
          <Link
            to="/consultation"
            className="inline-flex items-center gap-3 bg-white text-primary px-12 py-4 rounded-xl font-bold text-lg shadow-2xl transition transform hover:scale-[1.05]"
          >
            Get Started <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Poland;
