"use client";

import { useState, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { businessData } from "@/lib/businessData";

function createHumanizedWAMessage(data: {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  grade: string;
  program: string;
  message: string;
}) {
  let text = `Hello IgniteIQ Team,\n\nI would like to inquire about admission details for your Derebail–Konchady center:\n\n`;
  text += `• Student Name: ${data.studentName}\n`;
  if (data.parentName) {
    text += `• Parent Name: ${data.parentName}\n`;
  }
  text += `• Grade / Class: ${data.grade}\n`;
  text += `• Program Interested: ${data.program}\n`;
  text += `• Contact Phone: ${data.phone}\n`;
  if (data.email) {
    text += `• Email: ${data.email}\n`;
  }
  if (data.message) {
    text += `\nNote: ${data.message}\n`;
  }
  text += `\nPlease share the available batch timings and fee details. Thank you!`;
  return text;
}

function ContactFormContent() {
  const searchParams = useSearchParams();
  const initialProgram = searchParams?.get("program") || "";

  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    grade: "Middle School (Class 5 - 7)",
    program: initialProgram || "School Academic Coaching",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.phone) {
      setError("Please fill in Student Name and Phone Number.");
      return;
    }
    setError("");
    setLoading(true);

    const waMessage = createHumanizedWAMessage(formData);
    const waUrl = `https://wa.me/91${businessData.contact.phone}?text=${encodeURIComponent(waMessage)}`;

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      if (typeof window !== "undefined") {
        window.open(waUrl, "_blank");
      }
    }, 400);
  };

  return (
    <div className="lg:col-span-7 bg-surface-container-lowest p-8 sm:p-10 rounded-3xl border border-outline-variant/30 shadow-md">
      {submitted ? (
        <div className="py-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="font-headline font-bold text-2xl text-primary">
            Enquiry Sent to WhatsApp!
          </h3>
          <p className="text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
            Thank you for contacting IgniteIQ Coaching Centre. Your enquiry details have been formatted and sent directly to our admissions team at <span className="font-semibold text-primary">{businessData.contact.phoneDisplay}</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={`https://wa.me/91${businessData.contact.phone}?text=${encodeURIComponent(
                createHumanizedWAMessage(formData)
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-6 py-3 rounded-full transition-colors flex items-center gap-2 shadow-sm"
            >
              <Send className="w-4 h-4" />
              <span>Open WhatsApp Again</span>
            </a>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  studentName: "",
                  parentName: "",
                  phone: "",
                  email: "",
                  grade: "High School (Class 8-10)",
                  program: "School Academic Coaching",
                  message: "",
                });
              }}
              className="bg-surface-container-high text-primary hover:bg-primary hover:text-on-primary text-xs font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <h3 className="font-headline font-bold text-2xl text-primary mb-2">
            Send Admission Inquiry
          </h3>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="studentName" className="block text-xs font-semibold text-primary mb-1.5">
                Student Name *
              </label>
              <input
                id="studentName"
                type="text"
                required
                placeholder="e.g. Rahul Sharma"
                value={formData.studentName}
                onChange={(e) =>
                  setFormData({ ...formData, studentName: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-surface border border-outline-variant/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label htmlFor="parentName" className="block text-xs font-semibold text-primary mb-1.5">
                Parent Name
              </label>
              <input
                id="parentName"
                type="text"
                placeholder="e.g. Suresh Sharma"
                value={formData.parentName}
                onChange={(e) =>
                  setFormData({ ...formData, parentName: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-surface border border-outline-variant/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-primary mb-1.5">
                Phone Number *
              </label>
              <input
                id="phone"
                type="tel"
                required
                placeholder="e.g. 8310374609"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-surface border border-outline-variant/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-primary mb-1.5">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="e.g. name@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-surface border border-outline-variant/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="grade" className="block text-xs font-semibold text-primary mb-1.5">
                Current Grade / Standard
              </label>
              <select
                id="grade"
                value={formData.grade}
                onChange={(e) =>
                  setFormData({ ...formData, grade: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-surface border border-outline-variant/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="L.K.G. / U.K.G.">L.K.G. & U.K.G.</option>
                <option value="Primary School (Class 1 - 4)">Class 1 - 4 (Primary Foundation)</option>
                <option value="Middle School (Class 5 - 7)">Class 5 - 7 (Middle School)</option>
                <option value="High School (Class 8 - 10)">Class 8 - 10 (High School / SSLC / CBSE / ICSE)</option>
                <option value="Pre-University / Board (Class 11 - 12)">Class 11 - 12 (1st & 2nd PUC / State & Central)</option>
                <option value="Subject Specific">Subject-Focused Coaching</option>
              </select>
            </div>

            <div>
              <label htmlFor="program" className="block text-xs font-semibold text-primary mb-1.5">
                Program Interested In
              </label>
              <select
                id="program"
                value={formData.program}
                onChange={(e) =>
                  setFormData({ ...formData, program: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-surface border border-outline-variant/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="School Academic Coaching">School Academic Coaching</option>
                <option value="Board Examination Preparation">Board Examination Preparation</option>
                <option value="Subject-Focused Coaching">Subject-Focused Coaching</option>
                <option value="Foundation Programs">Foundation Course</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-semibold text-primary mb-1.5">
              Your Question or Batch Preference
            </label>
            <textarea
              id="message"
              rows={3}
              placeholder="Tell us about any specific subject difficulties or preferred batch timings..."
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full px-4 py-3 rounded-xl bg-surface border border-outline-variant/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-secondary-container hover:bg-secondary-container/90 text-on-secondary-container font-headline font-bold text-sm py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <span>Submitting...</span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Inquiry</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}

export default function ContactForm() {
  return (
    <section className="py-stack-lg bg-surface relative" id="contact">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-12 max-w-2xl mx-auto space-y-3">
          <h2 className="font-headline font-bold text-3xl sm:text-4xl text-primary">
            Start Your Learning Journey Today
          </h2>
          <p className="text-base text-on-surface-variant">
            Have questions about our batch timings, coaching fees, or programs? Send us an inquiry or visit our center in Derebail–Konchady.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-primary text-on-primary rounded-3xl p-8 shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-secondary-container/20 rounded-full blur-xl pointer-events-none" />

              <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/20 shadow-inner relative">
                <Image
                  src="/images/coaching_center.jpeg"
                  alt="IgniteIQ Coaching Centre Seetharama Complex Exterior in Mangaluru"
                  width={500}
                  height={280}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent flex items-end p-2.5">
                  <span className="text-xs font-semibold text-white">Seetharama Complex, 1st Floor</span>
                </div>
              </div>

              <h3 className="font-headline font-bold text-2xl text-white">
                Contact Information
              </h3>
              <p className="text-sm text-on-primary-container leading-relaxed">
                We invite parents and students to visit our coaching center to meet our faculty and discuss personalized learning goals.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-secondary-container flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-secondary-container uppercase tracking-wider">
                      Center Address
                    </h4>
                    <a
                      href={businessData.location.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white font-medium hover:underline flex items-center gap-1 mt-0.5 group/map"
                    >
                      <span>{businessData.location.fullAddress}</span>
                      <span className="text-secondary-container text-xs group-hover/map:translate-x-0.5 transition-transform">↗</span>
                    </a>
                  </div>
                </div>

                <div className="pt-1">
                  <a
                    href={businessData.location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs py-2.5 px-4 rounded-xl border border-white/20 transition-all shadow-xs"
                  >
                    <MapPin className="w-4 h-4 text-secondary-container" />
                    <span>Open Location on Google Maps</span>
                  </a>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-secondary-container flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-secondary-container uppercase tracking-wider">
                      Phone Number
                    </h4>
                    <a
                      href={`tel:${businessData.contact.phone}`}
                      className="text-sm text-white font-semibold hover:underline"
                    >
                      {businessData.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-secondary-container flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-secondary-container uppercase tracking-wider">
                      Email Address
                    </h4>
                    <a
                      href={`mailto:${businessData.contact.email}`}
                      className="text-sm text-white font-semibold hover:underline"
                    >
                      {businessData.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-secondary-container flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-secondary-container uppercase tracking-wider">
                      Center Schedule
                    </h4>
                    <p className="text-sm text-white font-medium">
                      Opens at {businessData.contact.openingTime} Daily
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Call Box */}
            <div className="bg-secondary-fixed p-6 rounded-3xl border border-secondary-container/30 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-secondary uppercase tracking-wider">
                  Direct Admission Hotline
                </p>
                <p className="font-headline font-bold text-xl text-primary">
                  {businessData.contact.phoneDisplay}
                </p>
              </div>
              <a
                href={`tel:${businessData.contact.phone}`}
                className="bg-primary text-on-primary font-semibold text-xs px-5 py-2.5 rounded-full hover:bg-primary-container transition-colors"
              >
                Call Now
              </a>
            </div>
          </div>

          {/* Form Column Wrapped in Suspense */}
          <Suspense fallback={<div className="lg:col-span-7 p-8 rounded-3xl bg-surface-container-lowest animate-pulse h-96" />}>
            <ContactFormContent />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
