"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, HeartHandshake, CheckCircle2, Quote } from "lucide-react";
import { businessData } from "@/lib/businessData";

export default function ParentStudentTabs() {
  const [activeTab, setActiveTab] = useState<"students" | "parents">("students");

  return (
    <section className="py-stack-lg bg-surface relative" id="parents">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="bg-gradient-to-br from-primary-container via-primary to-tertiary rounded-3xl p-8 sm:p-12 text-on-primary shadow-xl overflow-hidden relative">
          {/* Ambient shapes */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-container/10 rounded-full blur-3xl pointer-events-none" />

          {/* Section Selector Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-8 pb-8 border-b border-white/10">
            <div>
              <h2 className="font-headline font-bold text-3xl text-white">
                Support For Students & Parents
              </h2>
            </div>

            {/* Toggle Switch */}
            <div className="bg-white/10 p-1.5 rounded-2xl backdrop-blur-md flex items-center gap-1 border border-white/10">
              <button
                onClick={() => setActiveTab("students")}
                className={`px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 ${
                  activeTab === "students"
                    ? "bg-secondary-container text-on-secondary-container shadow-md"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>For Students</span>
              </button>
              <button
                onClick={() => setActiveTab("parents")}
                className={`px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 ${
                  activeTab === "parents"
                    ? "bg-secondary-container text-on-secondary-container shadow-md"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <HeartHandshake className="w-4 h-4" />
                <span>For Parents</span>
              </button>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === "students" ? (
            <motion.div
              key="students"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-6">
                <h3 className="font-headline font-bold text-2xl text-white">
                  Empowering Students To Reach Their Full Potential
                </h3>
                <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 relative">
                  <Quote className="w-8 h-8 text-secondary-container opacity-50 mb-2" />
                  <p className="font-headline font-semibold text-lg text-white italic leading-relaxed">
                    "{businessData.forStudents.quote}"
                  </p>
                </div>
                <p className="text-sm sm:text-base text-on-primary-container leading-relaxed">
                  {businessData.forStudents.text}
                </p>

                <div className="space-y-3 bg-white/5 p-6 rounded-2xl border border-white/10">
                  <h4 className="font-headline font-bold text-sm text-secondary-container uppercase tracking-wider mb-4">
                    What You Gain As An IgniteIQ Student:
                  </h4>
                  {[
                    "Clear conceptual understanding over memorization",
                    "Confidence to ask doubts without any hesitation",
                    "Personalized feedback to fix weak areas fast",
                    "Structured exam strategies for maximum marks",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm text-white">
                      <CheckCircle2 className="w-5 h-5 text-secondary-container shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-xl border border-white/20 relative">
                  <Image
                    src="/images/img2.jpeg"
                    alt="IgniteIQ student receiving personalized guidance in Mangaluru"
                    width={500}
                    height={375}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs font-bold text-white">Individual Guidance & Personal Attention</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="parents"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-6">
                <h3 className="font-headline font-bold text-2xl text-white">
                  Partnering in Your Child's Academic Journey
                </h3>
                <p className="text-sm sm:text-base text-on-primary-container leading-relaxed">
                  {businessData.forParents.text}
                </p>

                <div className="space-y-3 bg-white/5 p-6 rounded-2xl border border-white/10">
                  <h4 className="font-headline font-bold text-sm text-secondary-container uppercase tracking-wider mb-4">
                    Our Assurance To Parents:
                  </h4>
                  {businessData.forParents.points.map((point, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm text-white">
                      <CheckCircle2 className="w-5 h-5 text-secondary-container shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-xl border border-white/20 relative">
                  <Image
                    src="/images/classroom.jpeg"
                    alt="Disciplined and comfortable classroom environment at IgniteIQ Derebail"
                    width={500}
                    height={375}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs font-bold text-white">Disciplined & Positive Atmosphere</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
