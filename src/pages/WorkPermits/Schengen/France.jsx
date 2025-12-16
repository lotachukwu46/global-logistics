const France = () => {
  return (
    <main className="w-full">
      {/* HERO */}
      <section
        className="relative min-h-[60vh] flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://euhelpers.co.uk/uploads/2023/6/france-work-kb.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">France</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
            Discover opportunities for working in France, from career prospects
            to lifestyle, benefits, and work culture.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-6">The Charms of France</h2>
          <p className="mb-4 text-gray-700 leading-relaxed">
            France is a country with immense cultural influence and a strong
            economy. Paris is the capital and a major hub for tourism and work
            opportunities.
          </p>

          <h3 className="text-2xl font-semibold mt-6 mb-2">
            A Thrilling Professional Adventure in France
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Highest minimum wage in Europe: €11.52/hr (2023).</li>
            <li>Member of G7/G8, strong global economy.</li>
            <li>
              Unemployment ~8% (2021), good opportunities for skilled workers.
            </li>
            <li>
              Key industries: Telecommunications, machinery, defense (~20% GDP).
            </li>
            <li>Working hours: 35 hrs/week.</li>
            <li>
              Vacation: minimum 5 weeks/year, up to 10 weeks depending on
              conditions.
            </li>
            <li>Health insurance top-up provided by employers.</li>
            <li>
              Maternity leave: 16-46 weeks depending on number of children.
            </li>
            <li>Paternity leave: 3-18 days depending on children.</li>
            <li>Parental & family solidarity leave provided.</li>
            <li>Personal education account financed by employer.</li>
            <li>Commute cost partially covered by employer (~50% in Paris).</li>
            <li>
              Comité d'Entreprise (CE) provides benefits like discounts,
              vacation packages, etc.
            </li>
          </ul>

          <h3 className="text-2xl font-semibold mt-6 mb-2">
            The Power of Workplace Diversity in France
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            France values punctuality, formal dress code, and cultural
            diversity. Strict laws protect against discrimination and Sunday
            work.
          </p>

          <h3 className="text-2xl font-semibold mt-6 mb-2">
            France's Visa and Work Permit for International Professionals
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Short Stay Visas: 3 months.</li>
            <li>Temporary Work Visas: 3 months – 1 year.</li>
            <li>Long-stay Work Visas: 5–10 years, renewable.</li>
            <li>
              Salaried/Temporary Worker Permit: multi-year residence card.
            </li>
            <li>
              ICT Worker Permit: temporary/multi-year for internal transfers.
            </li>
            <li>
              Talent Passport: for high-skilled workers (entrepreneurs,
              researchers).
            </li>
            <li>
              Self-employed Job Permits: 1-year residence for liberal
              professions.
            </li>
            <li>
              Seasonal Worker Permits: 1-year permit for tourism/agriculture.
            </li>
            <li>
              Special Cases: volunteers and interns temporary/multi-year permit.
            </li>
          </ul>

          <h3 className="text-2xl font-semibold mt-6 mb-2">
            From Passion to Profession
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>
              <strong>Research Scientists:</strong> 40% public, 60% private; avg
              salary €44,750
            </li>
            <li>
              <strong>IT Professionals:</strong> avg salary €45,700
            </li>
            <li>
              <strong>Fashion Designers:</strong> avg salary €59,421
            </li>
            <li>
              <strong>Allied Healthcare Professionals:</strong> avg salary
              €74,000
            </li>
            <li>Construction Workers: needed due to infrastructure growth</li>
            <li>Lawyers: avg salary €107,960</li>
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

export default France;
