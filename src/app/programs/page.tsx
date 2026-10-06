import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight, BookOpen, Clock, ShieldCheck } from "lucide-react";
import { businessData } from "@/lib/businessData";

export const metadata: Metadata = {
  title: "School Academic Coaching & Board Exam Preparation",
  description: "Explore Coaching Programs at IgniteIQ Mangaluru: School Academic Coaching, Board Exam Preparation, Subject-Focused Coaching, and Foundation Courses.",
  alternates: {
    canonical: "https://igniteiq.in/programs",
  },
  openGraph: {
    title: "Coaching Programs | IgniteIQ Coaching Centre",
    description: "School Academic Coaching, Class 10 Board Exam Prep, and Foundation batches in Mangaluru.",
    url: "https://igniteiq.in/programs",
  },
};

export default function ProgramsPage() {
  return (
    <div className="pt-28 pb-16">
      {/* Header Banner */}
      <section className="bg-primary text-on-primary py-16 px-margin-mobile md:px-margin-desktop relative overflow-hidden">
        <div className="max-w-container-max mx-auto space-y-4 relative z-10">
          <h1 className="font-headline font-bold text-4xl sm:text-5xl text-white">
            Our Coaching Programs
          </h1>
          <p className="text-base sm:text-lg text-on-primary-container max-w-2xl leading-relaxed">
            Tailored learning modules designed to build core concepts, exam confidence, and lifelong academic discipline.
          </p>
        </div>
      </section>

      {/* Programs List */}
      <section className="py-16 bg-surface">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop space-y-12">
          {businessData.programs.map((prog, idx) => (
            <div
              key={prog.id}
              id={prog.id}
              className="bg-surface-container-lowest p-8 sm:p-10 rounded-3xl border border-outline-variant/30 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-secondary uppercase bg-secondary-fixed/60 px-3 py-1 rounded-full">
                    {prog.tag}
                  </span>
                  {prog.popular && (
                    <span className="text-xs font-bold text-on-secondary-container bg-secondary-container px-3 py-1 rounded-full">
                      Popular Choice
                    </span>
                  )}
                </div>

                <h2 className="font-headline font-bold text-2xl sm:text-3xl text-primary">
                  {prog.title}
                </h2>

                <p className="text-base text-on-surface-variant leading-relaxed">
                  {prog.fullDesc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {prog.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-sm font-medium text-primary">
                      <CheckCircle2 className="w-4 h-4 text-secondary-container shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 bg-surface p-6 rounded-2xl border border-outline-variant/20 space-y-4 text-center">
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden shadow-xs relative">
                  <Image
                    src={
                      idx === 0
                        ? "/images/classroom.jpeg"
                        : idx === 1
                        ? "/images/img5.jpeg"
                        : idx === 2
                        ? "/images/img4.jpeg"
                        : "/images/img2.jpeg"
                    }
                    alt={`${prog.title} study sessions at IgniteIQ Coaching Centre Mangaluru`}
                    width={480}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex items-end p-2">
                    <span className="text-[11px] font-bold text-white">Real Student Batch</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-on-surface-variant uppercase font-semibold">
                    Schedule & Availability
                  </p>
                  <p className="font-headline font-bold text-lg text-primary">
                    Flexible Batch Timings
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Opens at {businessData.contact.openingTime} Daily
                  </p>
                </div>

                <Link
                  href={`/contact?program=${encodeURIComponent(prog.title)}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-semibold text-sm py-3 px-6 rounded-xl hover:bg-primary-container transition-colors shadow-sm"
                >
                  <span>Enquire For This Batch</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
