import HeroSection from "@/components/HeroSection";
import TimingsBadge from "@/components/TimingsBadge";
import BentoGrid from "@/components/BentoGrid";
import ProgramsSection from "@/components/ProgramsSection";
import TeachingProcess from "@/components/TeachingProcess";
import ParentStudentTabs from "@/components/ParentStudentTabs";
import ContactForm from "@/components/ContactForm";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TimingsBadge />
      <BentoGrid />
      <ProgramsSection />
      <TeachingProcess />
      <ParentStudentTabs />
      <ContactForm />
    </>
  );
}
