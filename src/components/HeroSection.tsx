"use client";

import Link from "next/link";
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
          <div className="relative rounded-3xl overflow-hidden shadow-xl border border-outline-variant/20 bg-surface-container-lowest">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIccm0ywnqBCLztZ7jMsXI0WimKmgk9QiekdlI_2qFB8OatlziRAzRR6H6YY8WKgSie3r45-1I3nnVADYpkx1436o2R17KNmaCnESwPy9AL30qC21uuB2kZWiWvChgyTemLWG83mIRrPM4If36nYlYOSdIqIrW4XX5wahfM4DtiHiRX1uvJ8TDoncu_eSArUBJII8YOqI9HJH8kfjyJc91Kk9q4_Y5ZhUmLYCh1oDclJdAcQv7Shk4"
                alt="Student studying at IgniteIQ Coaching Centre"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="p-4 text-primary space-y-2 bg-surface-container-low border-t border-outline-variant/20">
              <div className="flex items-center justify-between text-xs font-semibold">
                <div className="flex items-center gap-1.5 text-primary">
                  <MapPin className="w-4 h-4 text-secondary" />
                  <span>Derebail–Konchady, Mangaluru</span>
                </div>
                <div className="flex items-center gap-1.5 text-primary">
                  <Clock className="w-4 h-4 text-secondary" />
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
