const CanadaLMIA = () => {
  return (
    <main className="w-full">
      {/* HERO */}
      <section
        className="relative min-h-[50vh] flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://euhelpers.co.uk/uploads/2023/6/canada-work-kb.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Canada – LMIA Work Permit
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
            Learn about the LMIA process, step-by-step application, document
            uploads, and consultation for working in Canada.
          </p>
        </div>
      </section>

      {/* PAGE CONTENT */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl space-y-8">
          {/* What is LMIA */}
          <div>
            <h2 className="text-3xl font-bold mb-4">What is LMIA?</h2>
            <p className="text-gray-700 leading-relaxed">
              LMIA (Labour Market Impact Assessment) is a document issued by the
              Canadian government to evaluate whether hiring a foreign worker
              will impact the Canadian labor market.
            </p>
          </div>

          {/* Employer-Employee Process */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Employer–Employee Process
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Employers in Canada must first apply for LMIA before hiring a
              foreign worker. Once approved, the foreign employee can apply for
              a work permit based on the LMIA approval.
            </p>
          </div>

          {/* Step-by-Step Application */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Step-by-Step Application
            </h2>
            <ol className="list-decimal list-inside text-gray-700 space-y-2">
              <li>
                Employer applies for LMIA from Employment and Social Development
                Canada (ESDC).
              </li>
              <li>Receive LMIA confirmation letter.</li>
              <li>
                Employee applies for a work permit using the LMIA approval.
              </li>
              <li>
                Prepare supporting documents, including job offer, proof of
                experience, and identification.
              </li>
              <li>Submit application and attend interviews if required.</li>
              <li>Receive approval and start working in Canada.</li>
            </ol>
          </div>

          {/* Upload CV and Documents */}
          <div>
            <h2 className="text-3xl font-bold mb-4">Upload CV and Documents</h2>
            <p className="text-gray-700 mb-2">
              Upload your CV and required documents securely for review and
              assessment.
            </p>
            <form className="space-y-4 border p-4 rounded bg-white">
              <div>
                <label className="block mb-1">Upload CV</label>
                <input
                  type="file"
                  name="cv"
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block mb-1">Supporting Documents</label>
                <input
                  type="file"
                  multiple
                  name="documents"
                  className="w-full p-2 border rounded"
                />
              </div>
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded mt-2"
              >
                Submit
              </button>
            </form>
          </div>

          {/* Consultation Booking */}
          <div>
            <h2 className="text-3xl font-bold mb-4">Consultation Booking</h2>
            <p className="text-gray-700 mb-2">
              Book a consultation with our experts to guide you through the LMIA
              process.
            </p>
            <form className="space-y-4 border p-4 rounded bg-white">
              <div>
                <label className="block mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="w-full p-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  className="w-full p-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block mb-1">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  className="w-full p-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block mb-1">Preferred Date & Time</label>
                <input
                  type="datetime-local"
                  name="datetime"
                  className="w-full p-2 border rounded"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-2 rounded mt-2"
              >
                Book Consultation
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CanadaLMIA;
