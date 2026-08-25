"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, BookOpen, Star } from "lucide-react";
import { businessData } from "@/lib/businessData";

export default function ProgramsSection() {
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);

  return (
    <section className="py-stack-lg bg-surface relative" id="programs">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div className="space-y-2">
            <h2 className="font-headline font-bold text-3xl sm:text-4xl text-primary">
              Our Coaching Programs
            </h2>
            <p className="text-base text-on-surface-variant max-w-xl">
              From foundational concepts to intensive board exam preparation, we offer targeted programs for every student's goals.
            </p>
          </div>
          <Link
            href="/contact"
            className="text-secondary-container font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all hover:underline shrink-0"
          >
            <span>Inquire About Batch Timings</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {businessData.programs.map((prog, idx) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/20 shadow-xs hover:shadow-md transition-all flex flex-col justify-between relative ${
                prog.popular ? "ring-2 ring-secondary-container" : ""
              }`}
            >
              {prog.popular && (
                <div className="absolute top-4 right-4 bg-secondary-container text-on-secondary-container text-[11px] font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1 z-10">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>MOST POPULAR</span>
                </div>
              )}

              <div>
                {/* Header Banner */}
                <div className={`h-36 ${prog.accentBg} p-6 flex flex-col justify-between relative overflow-hidden`}>
                  <div className="w-8 h-8 rounded-lg bg-white/40 backdrop-blur flex items-center justify-center text-primary">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <h3 className="font-headline font-bold text-xl text-primary leading-tight">
                    {prog.title}
                  </h3>
                </div>

                {/* Content Body */}
                <div className="p-6 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                    {prog.tag}
                  </p>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {prog.shortDesc}
                  </p>

                  <div className="pt-2 border-t border-outline-variant/20 space-y-2">
                    {prog.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center text-xs font-medium text-primary gap-2">
                        <CheckCircle2 className="w-4 h-4 text-secondary-container shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <Link
                  href={`/contact?program=${encodeURIComponent(prog.title)}`}
                  className="w-full block text-center bg-surface-container-high hover:bg-primary hover:text-on-primary text-primary font-semibold text-xs py-3 px-4 rounded-xl transition-colors"
                >
                  Enquire For This Program
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
