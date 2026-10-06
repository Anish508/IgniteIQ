import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import TimingsBadge from "@/components/TimingsBadge";
import BentoGrid from "@/components/BentoGrid";
import ClassroomGallery from "@/components/ClassroomGallery";
import ProgramsSection from "@/components/ProgramsSection";
import TeachingProcess from "@/components/TeachingProcess";
import ParentStudentTabs from "@/components/ParentStudentTabs";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "IgniteIQ Coaching Centre | Derebail–Konchady, Mangaluru",
  description: "IgniteIQ Coaching Centre in Derebail–Konchady, Mangaluru. Concept-based learning, small batches, and personal attention for school and board exam preparation.",
  alternates: {
    canonical: "https://igniteiq.in",
  },
  openGraph: {
    title: "IgniteIQ Coaching Centre - Unlock Your Potential",
    description: "Concept-based learning, small batches, and personal attention for school and board exam preparation in Mangaluru.",
    url: "https://igniteiq.in",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TimingsBadge />
      <BentoGrid />
      <ClassroomGallery />
      <ProgramsSection />
      <TeachingProcess />
      <ParentStudentTabs />
      <ContactForm />
    </>
  );
}
