"use client";

import { motion } from "framer-motion";
import {
  Award,
  Lightbulb,
  Users,
  ClipboardCheck,
  HelpCircle,
  Target,
  Smile,
  BookOpenCheck,
} from "lucide-react";
import { businessData } from "@/lib/businessData";

const iconMap: Record<string, any> = {
  Award,
  Lightbulb,
  UserCheck: Users,
  ClipboardCheck,
  Users,
  HelpCircle,
  Target,
  Smile,
};

export default function BentoGrid() {
  return (
    <section className="py-stack-lg bg-surface-container-lowest" id="why">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Section Heading */}
        <div className="text-center mb-12 max-w-2xl mx-auto space-y-3">
          <h2 className="font-headline font-bold text-3xl sm:text-4xl text-primary">
            Why Choose IgniteIQ?
          </h2>
          <p className="text-base text-on-surface-variant">
            We combine expert guidance with small batches, structured assessments, and conceptual learning to help every student succeed.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {businessData.whyChooseUs.map((item, index) => {
            const IconComponent = iconMap[item.icon] || BookOpenCheck;
            const isWide = item.id === "personal";

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`bg-surface rounded-3xl p-6 border border-outline-variant/30 bento-hover flex flex-col justify-between ${
                  isWide
                    ? "lg:col-span-2 bg-gradient-to-br from-surface via-surface-container-low to-tertiary-fixed/30"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold shadow-xs ${item.badgeColor}`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-medium text-on-surface-variant/60">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-headline font-bold text-lg text-primary mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {isWide && (
                  <div className="mt-6 pt-4 border-t border-outline-variant/30 flex items-center justify-between text-xs text-primary font-medium">
                    <span>Guaranteed Small Batch Sizes</span>
                    <span className="bg-primary text-on-primary px-3 py-1 rounded-full">
                      Maximum Individual Support
                    </span>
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
