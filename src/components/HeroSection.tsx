"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Brain,
  Users,
  CheckSquare,
  ArrowRight,
  BookOpen,
  Clock,
  MapPin,
} from "lucide-react";
import { businessData } from "@/lib/businessData";

export default function HeroSection() {
  return (
    <section className="hero-pattern pt-24 lg:pt-28 pb-12 lg:pb-16 min-h-[calc(100vh-80px)] flex items-center overflow-hidden relative">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-6 z-10"
        >
          {/* Main Headline */}
          <h1 className="font-headline font-bold text-4xl sm:text-5xl lg:text-5xl xl:text-6xl text-primary leading-[1.12] tracking-tight">
            Unlock Your Potential.<br />
            <span className="text-secondary-container">Ignite Your Future.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base lg:text-lg text-on-surface-variant max-w-xl leading-relaxed">
            {businessData.about.summary} We focus on strengthening fundamentals,
            building conceptual clarity, and empowering independent learners.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
            <Link
              href="/contact"
              className="bg-primary text-on-primary font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full text-center hover:bg-primary-container transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
            >
              <span>Start Your Learning Journey</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/programs"
              className="border-2 border-primary text-primary font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full text-center hover:bg-surface-container-highest transition-colors flex items-center justify-center"
            >
              Explore Our Programs
            </Link>
          </div>

          {/* Core Pillars Bar */}
          <div className="pt-5 border-t border-outline-variant/30 space-y-2.5">
            <p className="text-xs font-bold text-primary uppercase tracking-wider">
              Core Focus Areas:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/20">
                <Brain className="w-4 h-4 text-secondary shrink-0" />
                <span className="text-xs font-semibold text-primary">Concept-Based</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/20">
                <Users className="w-4 h-4 text-primary shrink-0" />
                <span className="text-xs font-semibold text-primary">Personal Attention</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/20">
                <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-xs font-semibold text-primary">Regular Tests</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/20">
                <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="text-xs font-semibold text-primary">Small Batches</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-outline-variant/20 bg-surface-container-lowest group">
            {/* Main Featured Image - Coaching Centre Exterior */}
            <div className="relative aspect-[4/3] sm:aspect-[16/12] w-full overflow-hidden bg-surface-container">
              <Image
                src="/images/coaching_center.jpeg"
                alt="IgniteIQ Coaching Centre at Seetharama Complex, Derebail–Konchady, Mangaluru"
                width={700}
                height={525}
                priority
                className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-75" />
              
              {/* Clean Location Link */}
              <a
                href={businessData.location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-4 left-4 bg-surface-container-lowest/95 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-outline-variant/30 shadow-sm flex items-center gap-2 hover:bg-white hover:shadow-md transition-all group/loc cursor-pointer"
                title="Open location on Google Maps"
              >
                <MapPin className="w-4 h-4 text-secondary-container group-hover/loc:scale-110 transition-transform" />
                <span className="text-xs font-bold text-primary underline underline-offset-2 decoration-secondary-container/50 group-hover/loc:decoration-secondary-container">
                  Seetharama Complex, Derebail–Konchady
                </span>
              </a>

              {/* Inset Classroom Preview Box */}
              <div className="absolute bottom-4 right-4 w-32 h-22 rounded-xl overflow-hidden border-2 border-white shadow-xl bg-surface-container hover:scale-105 transition-transform cursor-pointer hidden sm:block">
                <Image
                  src="/images/classroom.jpeg"
                  alt="IgniteIQ Classroom Interior in Derebail Mangaluru"
                  width={160}
                  height={110}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-end p-1.5">
                  <span className="text-[10px] font-bold text-white leading-tight">Classroom Facility</span>
                </div>
              </div>
            </div>

            {/* Bottom info bar */}
            <div className="p-4 text-primary bg-surface-container-low border-t border-outline-variant/20 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <div className="flex items-center gap-1.5 text-primary">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Admissions Open: L.K.G. to 12th Grade</span>
                </div>
                <div className="flex items-center gap-1.5 text-primary">
                  <Clock className="w-4 h-4 text-secondary-container" />
                  <span>Opens at {businessData.contact.openingTime}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
