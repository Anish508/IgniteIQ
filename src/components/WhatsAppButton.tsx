"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Send,
  MessageCircle,
  Clock,
  CheckCheck,
  BookOpen,
  Award,
  CalendarCheck,
  MapPin,
} from "lucide-react";
import { businessData } from "@/lib/businessData";

// Official WhatsApp brand SVG path
export function WhatsAppIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

const QUICK_INQUIRIES = [
  {
    title: "School Academic Coaching",
    icon: BookOpen,
    message: "Hi IgniteIQ! I would like to inquire about School Academic Coaching for my child.",
  },
  {
    title: "Board Exam Preparation",
    icon: Award,
    message: "Hi IgniteIQ! I want details regarding Class 10 Board Exam preparation batches.",
  },
  {
    title: "Book a Free Demo Class",
    icon: CalendarCheck,
    message: "Hello IgniteIQ! Can I schedule a free demo session to experience your classes?",
  },
  {
    title: "Batch Timings & Fees",
    icon: Clock,
    message: "Hi IgniteIQ! Please share current batch timings and fee structure.",
  },
];

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [customMsg, setCustomMsg] = useState("");
  const [showTooltip, setShowTooltip] = useState(false);

  const phone = businessData.contact.phone; // "8310374609"
  const defaultMessage = "Hi IgniteIQ! I'm interested in learning more about your coaching programs.";

  // Auto-prompt greeting after 3 seconds if user hasn't opened yet
  useEffect(() => {
    const timer = setTimeout(() => {
      const dismissed = sessionStorage.getItem("igniteiq_wa_dismissed");
      if (!dismissed && !hasInteracted) {
        setShowTooltip(true);
      }
    }, 3200);

    return () => clearTimeout(timer);
  }, [hasInteracted]);

  const handleOpenChat = (prefillMessage?: string) => {
    const textToSend = encodeURIComponent(prefillMessage || customMsg.trim() || defaultMessage);
    const url = `https://wa.me/91${phone}?text=${textToSend}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setIsOpen(false);
    setShowTooltip(false);
  };

  const handleToggle = () => {
    setHasInteracted(true);
    setShowTooltip(false);
    setIsOpen((prev) => !prev);
  };

  const handleDismissTooltip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowTooltip(false);
    setHasInteracted(true);
    sessionStorage.setItem("igniteiq_wa_dismissed", "true");
  };

  return (
    <aside
      aria-label="WhatsApp Quick Support"
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end select-none font-sans"
    >
      {/* Floating Interactive Popup Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[370px] bg-white rounded-3xl shadow-2xl border border-outline-variant/30 overflow-hidden flex flex-col"
            style={{ maxHeight: "calc(100vh - 120px)" }}
          >
            {/* Header: WhatsApp Official Teal/Green Tone */}
            <div className="bg-gradient-to-r from-[#075E54] to-[#128C7E] text-white p-4 sm:p-5 relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-11 h-11 rounded-full bg-white/15 border border-white/30 flex items-center justify-center p-2 backdrop-blur-sm">
                      <WhatsAppIcon className="w-7 h-7 text-white" />
                    </div>
                    {/* Live Online Indicator */}
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#25D366] border-2 border-[#075E54] rounded-full"></span>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-white text-base leading-tight">IgniteIQ Support</h4>
                      <span className="bg-[#25D366]/25 border border-[#25D366]/40 text-[#a3ffbf] text-[10px] font-semibold px-1.5 py-0.2 rounded-full">
                        Admissions
                      </span>
                    </div>
                    <p className="text-xs text-white/80 flex items-center gap-1 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse inline-block" />
                      Usually replies within 5 mins
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close WhatsApp chat popup"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white/90 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Body with subtle WhatsApp doodle texture background */}
            <div className="p-4 bg-[#ECE5DD]/40 flex-1 overflow-y-auto space-y-3.5">
              {/* Agent Greeting Bubble */}
              <div className="flex items-start gap-2 max-w-[92%]">
                <div className="bg-white rounded-2xl rounded-tl-sm p-3.5 shadow-sm border border-black/5 text-sm text-slate-800 space-y-1.5">
                  <p className="font-semibold text-slate-900 leading-snug">
                    Welcome to IgniteIQ! How can we assist you today?
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Connect directly with our admissions and academic guidance team in Derebail–Konchady.
                  </p>
                  <div className="flex items-center justify-end gap-1 text-[10px] text-slate-400 pt-0.5">
                    <Clock className="w-2.5 h-2.5" />
                    <span>Active desk</span>
                    <CheckCheck className="w-3.5 h-3.5 text-[#34B7F1]" />
                  </div>
                </div>
              </div>

              {/* Quick Inquiry Options */}
              <div className="space-y-1.5 pt-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 px-1">
                  Choose an inquiry topic:
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {QUICK_INQUIRIES.map((item, idx) => {
                    const IconComponent = item.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleOpenChat(item.message)}
                        className="w-full text-left bg-white hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-300 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-700 hover:text-emerald-900 transition-all shadow-xs flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-6 h-6 rounded-lg bg-emerald-100/70 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-200/80 transition-colors">
                            <IconComponent className="w-3.5 h-3.5" />
                          </div>
                          <span>{item.title}</span>
                        </div>
                        <Send className="w-3 h-3 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom message form */}
              <div className="pt-1.5">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={customMsg}
                    onChange={(e) => setCustomMsg(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleOpenChat();
                      }
                    }}
                    placeholder="Type a custom question..."
                    className="w-full pl-3.5 pr-10 py-2.5 text-xs bg-white rounded-full border border-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-slate-800 placeholder-slate-400"
                  />
                  <button
                    onClick={() => handleOpenChat()}
                    aria-label="Send custom WhatsApp message"
                    className="absolute right-1.5 w-7 h-7 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Direct CTA Bar */}
            <div className="p-3 bg-white border-t border-slate-100 flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-500 truncate">
                Direct phone: <strong className="text-slate-700">{businessData.contact.phoneDisplay}</strong>
              </span>
              <button
                onClick={() => handleOpenChat()}
                className="bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs py-2 px-3.5 rounded-full shadow-md shadow-emerald-500/25 flex items-center gap-1.5 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>Chat Now</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auto-greeting Teaser Tooltip (pops up after ~3s to grab attention) */}
      <AnimatePresence>
        {!isOpen && showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
            className="mb-3 max-w-[270px] sm:max-w-[300px] bg-white rounded-2xl p-3.5 shadow-xl border border-emerald-100/80 relative cursor-pointer group"
            onClick={handleToggle}
          >
            {/* Tooltip speech arrow pointing to the button */}
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-r border-b border-emerald-100/80 rotate-45 transform" />

            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                <MessageCircle className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="flex-1 pr-4">
                <p className="text-xs font-bold text-slate-900 leading-snug">
                  Need Quick Admission Details?
                </p>
                <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                  Chat with our counselor instantly on WhatsApp.
                </p>
              </div>
              <button
                onClick={handleDismissTooltip}
                aria-label="Dismiss message preview"
                className="text-slate-400 hover:text-slate-600 p-0.5 -mt-1 -mr-1 rounded"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-[#128C7E] font-semibold group-hover:underline flex items-center gap-1">
                Tap to chat <Send className="w-2.5 h-2.5" />
              </span>
              <span className="text-slate-400 text-[10px]">Active now</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Action Button */}
      <div className="relative group flex items-center justify-center">
        {/* Continuous attention-grabbing pulsing radar rings */}
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping pointer-events-none"
          style={{ animationDuration: "2.8s" }}
        />
        <span
          className="absolute -inset-1 rounded-full bg-[#25D366]/30 animate-pulse pointer-events-none"
          style={{ animationDuration: "2s" }}
        />

        {/* The Main WhatsApp Button */}
        <motion.button
          onClick={handleToggle}
          aria-label="Open WhatsApp conversation"
          aria-expanded={isOpen}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          animate={{
            rotate: [0, -4, 4, -4, 2, 0],
          }}
          transition={{
            rotate: {
              repeat: Infinity,
              repeatDelay: 5,
              duration: 0.8,
              ease: "easeInOut",
            },
          }}
          className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-[0_8px_25px_rgba(37,211,102,0.45)] hover:shadow-[0_10px_30px_rgba(37,211,102,0.6)] transition-colors focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
        >
          {isOpen ? (
            <X className="w-7 h-7 sm:w-8 sm:h-8 text-white transition-transform duration-200 rotate-90" />
          ) : (
            <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8 text-white drop-shadow-sm" />
          )}

          {/* Unread Message / Online Notification Badge */}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex items-center justify-center rounded-full h-5 w-5 bg-amber-500 text-white font-bold text-[10px] shadow-sm border-2 border-white">
                1
              </span>
            </span>
          )}
        </motion.button>

        {/* Hover Tooltip (Desktop) */}
        {!isOpen && !showTooltip && (
          <div className="hidden sm:block absolute right-[calc(100%+12px)] bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Chat on WhatsApp
            <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-slate-900 rotate-45" />
          </div>
        )}
      </div>
    </aside>
  );
}
