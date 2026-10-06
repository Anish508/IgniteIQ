import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Target, Eye, Award, CheckCircle2, ArrowRight } from "lucide-react";
import { businessData } from "@/lib/businessData";

export const metadata: Metadata = {
  title: "About Our Centre & Teaching Philosophy",
  description: "Learn about IgniteIQ Coaching Centre in Derebail–Konchady, Mangaluru. Discover our student-first philosophy, small-batch approach, and experienced faculty.",
  alternates: {
    canonical: "https://igniteiq.in/about",
  },
  openGraph: {
    title: "About Our Centre & Teaching Philosophy | IgniteIQ",
    description: "Quality academic guidance, concept clarity, and individualized support in Derebail–Konchady, Mangaluru.",
    url: "https://igniteiq.in/about",
  },
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-16">
      {/* Header Banner */}
      <section className="bg-primary text-on-primary py-16 px-margin-mobile md:px-margin-desktop relative overflow-hidden">
        <div className="max-w-container-max mx-auto space-y-4 relative z-10">
          <h1 className="font-headline font-bold text-4xl sm:text-5xl text-white">
            About IgniteIQ Coaching Centre
          </h1>
          <p className="text-base sm:text-lg text-on-primary-container max-w-2xl leading-relaxed">
            Located in Derebail–Konchady, Mangaluru, IgniteIQ is built on the foundation of quality academic guidance, concept clarity, and individualized support.
          </p>
        </div>
      </section>

      {/* Main Story & Philosophy */}
      <section className="py-16 bg-surface">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-headline font-bold text-3xl text-primary">
                True Learning Begins With Understanding
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed">
                {businessData.about.philosophy}
              </p>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Through structured teaching, regular practice, assessments, revision, and individual attention, we support every student in their academic journey.
              </p>
              <div className="p-4 rounded-2xl bg-secondary-fixed text-on-secondary-fixed-variant font-medium text-sm flex items-center gap-3">
                <Award className="w-5 h-5 text-secondary shrink-0" />
                <span>Located conveniently at Seetharama Complex, Derebail–Konchady.</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/30 shadow-md space-y-6">
              <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-sm relative">
                <Image
                  src="/images/classroom.jpeg"
                  alt="IgniteIQ interactive classroom learning environment in Derebail–Konchady Mangaluru"
                  width={640}
                  height={360}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent flex items-end p-3">
                  <span className="text-xs font-bold text-white">Interactive Classrooms • Derebail</span>
                </div>
              </div>
              <h3 className="font-headline font-bold text-xl text-primary">
                Why Students Thrive Here
              </h3>
              <div className="space-y-3">
                {[
                  "No rote learning — focus on core understanding",
                  "Safe & positive environment to ask doubts",
                  "Structured tests for exam readiness",
                  "Continuous parent-teacher communication",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm font-medium text-primary">
                    <CheckCircle2 className="w-5 h-5 text-secondary-container shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Vision & Mission Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
            <div className="bg-surface-container-low p-8 rounded-3xl border border-outline-variant/20 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-bold">
                <Eye className="w-6 h-6 text-secondary-container" />
              </div>
              <h3 className="font-headline font-bold text-2xl text-primary">
                Our Vision
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {businessData.about.vision}
              </p>
            </div>

            <div className="bg-surface-container-low p-8 rounded-3xl border border-outline-variant/20 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-headline font-bold text-2xl text-primary">
                Our Mission
              </h3>
              <ul className="space-y-2 text-sm text-on-surface-variant">
                {businessData.about.mission.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-secondary font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA banner */}
          <div className="text-center pt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-primary text-on-primary font-semibold px-8 py-4 rounded-full shadow-md hover:bg-primary-container transition-colors"
            >
              <span>Speak With Our Counselors</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
