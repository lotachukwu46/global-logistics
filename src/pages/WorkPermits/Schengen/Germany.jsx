import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };

const ListItem = ({ children }) => (
  <li className="text-gray-700 leading-relaxed">{children}</li>
);

const Germany = () => {
  return (
    <main className="w-full">
      {/* HERO */}
      <section
        className="relative min-h-[60vh] flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://euhelpers.co.uk/uploads/2023/6/germany.jpg)",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Germany
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
              Germany's flourishing business atmosphere and career opportunities
              make it an ideal destination for professionals.
            </p>
            <div className="mt-8 flex justify-center gap-4 flex-wrap">
              <Link
                to="/consultation"
                className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-dark transition"
              >
                Check Eligibility
              </Link>
              <Link
                to="#visa-work-permits"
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
            src="https://euhelpers.co.uk/uploads/2023/6/gr.jpg"
            alt="Germany Career Opportunities"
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
              Germany is a top destination for career-minded professionals due
              to its strong economy, excellent public services, and outstanding
              work-life balance. Its bustling cities and scenic landscapes
              create an attractive combination of opportunity and quality of
              life.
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
              Why Germany is an Exceptional Career Choice
            </h2>
            <ul className="list-disc list-inside space-y-3 text-gray-700">
              <ListItem>
                <strong>Strong Economy:</strong> Germany offers abundant
                opportunities across industries, including tech, manufacturing,
                and startups.
              </ListItem>
              <ListItem>
                <strong>Exceptional Social Security Benefits:</strong> Health
                insurance, unemployment benefits, and pensions provide financial
                security.
              </ListItem>
              <ListItem>
                <strong>Multicultural Society:</strong> Diversity is encouraged;
                collaboration with people from various cultures fosters personal
                and professional growth.
              </ListItem>
              <ListItem>
                <strong>Competitive Salaries:</strong> Average minimum wage
                €9.60/hour (~€19,968/year), plus benefits like health insurance
                and vacation.
              </ListItem>
              <ListItem>
                <strong>World-Class Education & Research:</strong> Opportunities
                for skill enhancement and innovation.
              </ListItem>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* TAX SYSTEM */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              Germany's Tax System
            </h2>
            <ul className="list-disc list-inside space-y-3 text-gray-700">
              <ListItem>
                <strong>Income Tax:</strong> Progressive rates from 0% to 45%.
              </ListItem>
              <ListItem>
                <strong>Solidarity Surcharge:</strong> Applied as a portion of
                income tax to aid development in former East Germany.
              </ListItem>
              <ListItem>
                <strong>Value-Added Tax:</strong> Standard 19%; reduced 7% on
                select items (food, education, hotels).
              </ListItem>
              <ListItem>
                <strong>Capital Gains Tax:</strong> 25% on income from selling
                capital assets, with some exemptions.
              </ListItem>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* VISA & WORK PERMITS */}
      <section id="visa-work-permits" className="py-12">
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
                <strong>EU Blue Card:</strong> For highly skilled non-EU
                professionals; valid up to 4 years with a path to permanent
                residency.
              </ListItem>
              <ListItem>
                <strong>Seasonal Work Visa:</strong> Short-term work in
                agriculture, hospitality, or tourism.
              </ListItem>
              <ListItem>
                <strong>Student Visa with Work Permit:</strong> Part-time during
                studies (20 hrs/week) and full-time during vacations.
              </ListItem>
              <ListItem>
                <strong>Employment Visa:</strong> Linked to a specific job offer
                and employer.
              </ListItem>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* EMPLOYEE BENEFITS */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              Employee Benefits
            </h2>
            <ul className="list-disc list-inside space-y-3 text-gray-700">
              <ListItem>
                <strong>Health Insurance:</strong> Mandatory coverage for
                employees and families.
              </ListItem>
              <ListItem>
                <strong>Paid Sick Leave:</strong> Salary is covered during
                illness, per contract/collective agreement.
              </ListItem>
              <ListItem>
                <strong>Family Allowance:</strong> Monthly payments to support
                children’s upbringing and education.
              </ListItem>
              <ListItem>
                <strong>Training & Education:</strong> Employers often provide
                skill development or financial support for further studies.
              </ListItem>
              <ListItem>
                <strong>Pension Scheme:</strong> Contributions from employee and
                employer secure retirement income.
              </ListItem>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* JOB TRENDS */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              Current Job Trends
            </h2>
            <ul className="list-disc list-inside space-y-3 text-gray-700">
              <ListItem>
                <strong>IT & Software Development:</strong> High demand for
                programmers, data analysts, cybersecurity, AI, and e-commerce
                roles.
              </ListItem>
              <ListItem>
                <strong>Engineering:</strong> Automotive, mechanical,
                electrical, and industrial engineers are sought after.
              </ListItem>
              <ListItem>
                <strong>Renewable Energy:</strong> Jobs in solar, wind, water
                energy efficiency, environmental engineering, and green tech.
              </ListItem>
              <ListItem>
                <strong>Finance & Banking:</strong> Opportunities in investment
                banking, fintech, accounting, and risk management.
              </ListItem>
              <ListItem>
                <strong>Digital Marketing & E-commerce:</strong> Roles for
                optimizing online presence and customer engagement.
              </ListItem>
            </ul>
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
            Start Your Career Journey in Germany
          </motion.h2>
          <p className="text-lg mb-10 opacity-90">
            Explore visa requirements, work permits, and employment
            opportunities in Germany today.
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

export default Germany;
