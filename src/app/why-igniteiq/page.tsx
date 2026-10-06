import { Metadata } from "next";
import Link from "next/link";
import BentoGrid from "@/components/BentoGrid";
import ClassroomGallery from "@/components/ClassroomGallery";
import TeachingProcess from "@/components/TeachingProcess";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Why Choose IgniteIQ | Concept-Based Learning",
  description: "Discover why IgniteIQ Coaching Centre in Derebail–Konchady is the preferred choice for students and parents in Mangaluru. Small batches, personal attention, and concept clarity.",
  alternates: {
    canonical: "https://igniteiq.in/why-igniteiq",
  },
  openGraph: {
    title: "Why Choose IgniteIQ | Academic Guidance in Mangaluru",
    description: "Small batches, concept-based coaching, and dedicated faculty in Derebail–Konchady.",
    url: "https://igniteiq.in/why-igniteiq",
  },
};

export default function WhyIgniteIQPage() {
  return (
    <div className="pt-28 pb-16">
      {/* Banner */}
      <section className="bg-primary text-on-primary py-16 px-margin-mobile md:px-margin-desktop relative overflow-hidden">
        <div className="max-w-container-max mx-auto space-y-4 relative z-10">
          <h1 className="font-headline font-bold text-4xl sm:text-5xl text-white">
            Why Choose IgniteIQ Coaching Centre?
          </h1>
          <p className="text-base sm:text-lg text-on-primary-container max-w-2xl leading-relaxed">
            We provide small focused batches, expert guidance, regular assessments, and a positive atmosphere that helps every student unlock their potential.
          </p>
        </div>
      </section>

      <BentoGrid />
      <ClassroomGallery />
      <TeachingProcess />

      <section className="py-12 bg-surface text-center">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop space-y-4">
          <h3 className="font-headline font-bold text-2xl text-primary">
            Ready to experience better learning?
          </h3>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-container font-headline font-bold px-8 py-4 rounded-full shadow-md hover:bg-secondary-container/90 transition-all"
          >
            <span>Book a Visit or Free Counseling</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
