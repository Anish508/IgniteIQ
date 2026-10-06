import { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import TimingsBadge from "@/components/TimingsBadge";

export const metadata: Metadata = {
  title: "Contact & Admissions | Derebail–Konchady Centre",
  description: "Contact IgniteIQ Coaching Centre in Derebail–Konchady, Mangaluru. Call: +91 83103 74609, Email: igniteiq.in@gmail.com. Located at Seetharama Complex, 1st floor.",
  alternates: {
    canonical: "https://igniteiq.in/contact",
  },
  openGraph: {
    title: "Contact & Admissions | IgniteIQ Coaching Centre",
    description: "Connect with our admissions desk or visit our centre at Seetharama Complex, Derebail–Konchady, Mangaluru.",
    url: "https://igniteiq.in/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-28 pb-16">
      {/* Banner */}
      <section className="bg-primary text-on-primary py-16 px-margin-mobile md:px-margin-desktop relative overflow-hidden">
        <div className="max-w-container-max mx-auto space-y-4 relative z-10">
          <h1 className="font-headline font-bold text-4xl sm:text-5xl text-white">
            Contact IgniteIQ Coaching Centre
          </h1>
          <p className="text-base sm:text-lg text-on-primary-container max-w-2xl leading-relaxed">
            Reach out to our academic team or visit our Derebail–Konchady center to discuss your child's learning journey.
          </p>
        </div>
      </section>

      <TimingsBadge />
      <ContactForm />
    </div>
  );
}
