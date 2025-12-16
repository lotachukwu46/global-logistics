const Italy = () => {
  return (
    <main className="w-full">
      {/* HERO */}
      <section
        className="relative min-h-[60vh] flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://euhelpers.co.uk/uploads/2023/6/italy-work-kb.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Italy</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
            Explore career opportunities in Italy, from work benefits to visa
            options, labor laws, and top in-demand jobs.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-6">
            Live in the Heart of Italy's Rich Culture, Art, and Gastronomy
          </h2>
          <p className="mb-4 text-gray-700 leading-relaxed">
            Italy, home of pizza, pasta, and Renaissance culture, offers scenic
            beauty, rich traditions, and a chance at a better professional life
            in cities like Rome, Milan, Venice, and Naples.
          </p>

          <h3 className="text-2xl font-semibold mt-6 mb-2">
            6 Enchanting Employee Benefits of Working in Italy
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>
              Minimum Wage: Varies by job; healthcare avg €18,000/year,
              agriculture €9.5/hr.
            </li>
            <li>
              Maternity/Paternity Leave: Mothers 5 months at 80% salary, fathers
              10 days at 100%, extendable if mother absent.
            </li>
            <li>
              Other Leaves: Minimum 20 paid holiday days, sick leave 100% for
              first 3 days, up to 180 days annually.
            </li>
            <li>
              Social Security: Provides coverage for disabled, retirees, family
              allowances, sickness, etc.
            </li>
            <li>
              Pension: Standard age 67; employer contributes 23.5%, employee 9%
              to INPS.
            </li>
            <li>
              Working Hours: 8 hrs/day, 5 days/week, max 2 hrs overtime/day.
            </li>
          </ul>

          <h3 className="text-2xl font-semibold mt-6 mb-2">
            Italy's Labour Laws and Regulations for a Balanced Professional Life
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Civil Code: Governs employment relations and termination.</li>
            <li>
              The Workers' Statute: Protects workers' freedom, dignity, and
              union activity.
            </li>
            <li>
              Employment Contracts: Mandatory for all workers with detailed
              terms.
            </li>
            <li>Right to develop new skills and paid leave for learning.</li>
            <li>Right to strike; illegal for employers to dismiss strikers.</li>
            <li>
              Anti-discrimination laws protect gender, race, and linguistic
              minorities.
            </li>
            <li>
              Employer responsibility for workplace safety and insurance via
              INAIL.
            </li>
          </ul>

          <h3 className="text-2xl font-semibold mt-6 mb-2">
            Types of Visas and Work Permits
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Schengen Visa (C): Short stay up to 90 days.</li>
            <li>Schengen Visa (D): Stay longer than 90 days.</li>
            <li>
              EU Blue Card: Work + residence permit for high-level salaried
              employees.
            </li>
            <li>Residency Permit: Permanent or temporary.</li>
            <li>Work Permit: Required for non-EU nationals.</li>
            <li>Salaried Employment Visa: Employer-funded.</li>
            <li>Self-Employment Visa: For freelancers.</li>
            <li>Seasonal Visa: Tourism and agriculture workers.</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-6 mb-2">
            The Italian Business Magic
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Italian business culture blends hierarchy with informal
            communication. Meetings are open for discussion, and networking is
            crucial. Many companies prioritize social activities like team days
            and business lunches.
          </p>

          <h3 className="text-2xl font-semibold mt-6 mb-2">
            Italy's Most In-Demand Jobs
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Engineering: Requires passing professional exams.</li>
            <li>IT Management: High demand globally and in Italy.</li>
            <li>
              Manufacturing: Skilled factory workers needed; avg salary
              €22,278/year.
            </li>
            <li>
              Tourism & Management: Guides in high demand due to large tourist
              influx.
            </li>
            <li>Language Teachers: Needed for multilingual communication.</li>
            <li>
              Digital Marketing: Rising demand to boost company reach via social
              media.
            </li>
          </ul>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold mb-6">Enquire Now</h2>
          <form
            action="https://forms.zohopublic.com/euhelpers/form/EnquireNow/formperma/SP5iSTxbriGtZEj0UQSP3DrOPjcYMdzFG5VJEBjqWIg/htmlRecords/submit"
            method="POST"
            className="space-y-4"
          >
            <div>
              <label className="block mb-1">First Name *</label>
              <input
                type="text"
                name="Name_First"
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block mb-1">Last Name</label>
              <input
                type="text"
                name="Name_Last"
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block mb-1">Phone *</label>
              <input
                type="number"
                name="PhoneNumber_countrycode"
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block mb-1">Email *</label>
              <input
                type="email"
                name="Email"
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block mb-1">I am</label>
              <select name="Dropdown4" className="w-full p-2 border rounded">
                <option>-Please Select-</option>
                <option>Student</option>
                <option>Job Seeker</option>
                <option>Agent/Recruiter</option>
                <option>Employer</option>
                <option>Institution/University</option>
                <option>Company Registration</option>
              </select>
            </div>
            <div>
              <label className="flex items-center gap-2">
                <input type="checkbox" name="TermsConditions" required />I
                accept the{" "}
                <a
                  href="https://euhelpers.pl/terms-and-conditions"
                  target="_blank"
                  rel="noreferrer"
                >
                  Terms and Conditions
                </a>
              </label>
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded"
            >
              Submit
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Italy;
