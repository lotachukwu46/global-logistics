import {
  Briefcase,
  CreditCard,
  FileText,
  Smartphone,
  Truck,
  Video,
} from "lucide-react";
import { useState } from "react";

export default function Payments() {
  const [service, setService] = useState("");
  const [method, setMethod] = useState("");

  const services = [
    {
      id: "visa",
      label: "Visa Processing",
      icon: FileText,
      amount: "Varies by country",
    },
    {
      id: "work-permit",
      label: "Work Permit Application",
      icon: Briefcase,
      amount: "Program dependent",
    },
    {
      id: "consultation",
      label: "Consultation Fee",
      icon: Video,
      amount: "₦25,000",
    },
    {
      id: "logistics",
      label: "Logistics Shipment",
      icon: Truck,
      amount: "Based on shipment",
    },
  ];

  const methods = [
    {
      id: "card",
      label: "Debit / Credit Card (Mastercard)",
      icon: CreditCard,
    },
    {
      id: "momo",
      label: "Mobile Money (MoMo)",
      icon: Smartphone,
    },
  ];

  const canProceed = service && method;

  return (
    <main className="w-full bg-secondary min-h-screen py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* HEADER */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold mb-4">Make a Payment</h1>
          <p className="text-muted-foreground text-lg">
            Secure payments for immigration, consultation, and logistics
            services.
          </p>
        </div>

        {/* SERVICE SELECTION */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Select Service</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((s) => (
              <button
                key={s.id}
                onClick={() => setService(s.id)}
                className={`flex items-start gap-4 p-6 rounded-xl border transition text-left ${
                  service === s.id
                    ? "border-primary bg-white shadow-md"
                    : "bg-white hover:bg-gray-50"
                }`}
              >
                <s.icon className="text-primary mt-1" />
                <div>
                  <p className="font-bold text-lg">{s.label}</p>
                  <p className="text-sm text-muted-foreground">{s.amount}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* PAYMENT METHOD */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {methods.map((m) => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`flex items-center gap-4 p-6 rounded-xl border transition ${
                  method === m.id
                    ? "border-primary bg-white shadow-md"
                    : "bg-white hover:bg-gray-50"
                }`}
              >
                <m.icon className="text-primary" />
                <span className="font-semibold">{m.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* SUMMARY */}
        <section className="mb-12 bg-white p-8 rounded-xl border">
          <h3 className="text-xl font-bold mb-4">Payment Summary</h3>
          <div className="space-y-2 text-muted-foreground">
            <p>
              <strong>Service:</strong>{" "}
              {service
                ? services.find((s) => s.id === service)?.label
                : "Not selected"}
            </p>
            <p>
              <strong>Payment Method:</strong>{" "}
              {method
                ? methods.find((m) => m.id === method)?.label
                : "Not selected"}
            </p>
          </div>
        </section>

        {/* ACTION */}
        <button
          disabled={!canProceed}
          className={`w-full py-4 rounded-lg font-bold text-lg transition ${
            canProceed
              ? "bg-primary text-white hover:bg-primary-dark"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Proceed to Secure Payment
        </button>

        {/* NOTE */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          Payments are processed securely. You will be redirected to our payment
          provider to complete the transaction.
        </p>
      </div>
    </main>
  );
}
