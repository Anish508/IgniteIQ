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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {businessData.whyChooseUs.map((item, index) => {
            const IconComponent = iconMap[item.icon] || BookOpenCheck;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="bg-surface rounded-2xl p-6 border border-outline-variant/30 hover:border-primary/30 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold shadow-xs ${item.badgeColor}`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-outline">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-headline font-bold text-base sm:text-lg text-primary mb-2.5 group-hover:text-secondary-container transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
