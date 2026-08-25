"use client";

import { motion } from "framer-motion";
import { BookOpen, Edit3, BarChart2, TrendingUp, Star, ChevronRight } from "lucide-react";
import { businessData } from "@/lib/businessData";

const iconMap: Record<string, any> = {
  BookOpen,
  Edit3,
  BarChart2,
  TrendingUp,
  Star,
};

export default function TeachingProcess() {
  return (
    <section className="py-stack-lg bg-surface-container-lowest border-y border-outline-variant/20" id="approach">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-12 max-w-2xl mx-auto space-y-3">
          <h2 className="font-headline font-bold text-3xl sm:text-4xl text-primary">
            Our Teaching Approach
          </h2>
          <p className="text-base text-on-surface-variant">
            A simple, structured 5-step learning process designed to convert effort into academic mastery and long-term confidence.
          </p>
        </div>

        {/* 5-Step Process Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative">
          {businessData.teachingProcess.map((step, idx) => {
            const Icon = iconMap[step.icon] || Star;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                className="bg-surface rounded-2xl p-5 border border-outline-variant/30 relative flex flex-col justify-between hover:border-primary/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center font-bold text-sm shadow-xs">
                      <Icon className="w-5 h-5 text-secondary-container" />
                    </div>
                    <span className="text-xs font-mono font-bold text-secondary-container bg-secondary-fixed/50 px-2 py-0.5 rounded">
                      Step 0{step.step}
                    </span>
                  </div>
                  <h3 className="font-headline font-bold text-lg text-primary mb-2">
                    {step.name}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {idx < businessData.teachingProcess.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 bg-surface rounded-full p-1 border border-outline-variant/30 text-primary">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
