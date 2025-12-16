import { motion } from "framer-motion";
import { Calendar, CreditCard, MapPin, Video } from "lucide-react";

export default function Consultation() {
  return (
    <main className="w-full">
      {/* HERO */}
      <section className="bg-secondary py-20">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.h1
            className="text-4xl font-extrabold mb-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Book a Professional Consultation
          </motion.h1>
          <p className="text-muted-foreground text-lg">
            Speak directly with licensed consultants. No assumptions. No
            guesswork.
          </p>
        </div>
      </section>

      {/* OPTIONS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Video,
              title: "Online Consultation",
              desc: "Video call via Zoom or Google Meet.",
            },
            {
              icon: MapPin,
              title: "Physical Consultation",
              desc: "In-person session at our office.",
            },
            {
              icon: Calendar,
              title: "Flexible Scheduling",
              desc: "Choose a convenient date and time.",
            },
          ].map((item) => (
            <div key={item.title} className="border p-8 rounded-xl text-center">
              <item.icon className="mx-auto text-primary mb-4" size={32} />
              <h3 className="font-bold text-xl mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PAYMENT */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <CreditCard className="mx-auto text-primary mb-4" size={36} />
          <h2 className="text-3xl font-bold mb-4">
            Payment Required Before Booking
          </h2>
          <p className="text-muted-foreground mb-10">
            Consultation sessions are paid to ensure seriousness and
            preparation. Once payment is confirmed, booking access is unlocked.
          </p>

          {/* Replace with Stripe / Paystack button */}
          <button className="bg-primary text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-primary-dark transition">
            Proceed to Payment
          </button>
        </div>
      </section>

      {/* CALENDAR PLACEHOLDER */}
      <section className="py-24 bg-white text-center">
        <h2 className="text-3xl font-bold mb-6">Schedule Your Session</h2>
        <p className="text-muted-foreground mb-10">
          Booking calendar becomes available after payment confirmation.
        </p>

        {/* Embed Calendly / custom calendar after payment */}
        <div className="border border-dashed rounded-xl p-16 max-w-3xl mx-auto">
          <p className="text-muted-foreground">
            Calendar will appear here after payment.
          </p>
        </div>
      </section>
    </main>
  );
}
