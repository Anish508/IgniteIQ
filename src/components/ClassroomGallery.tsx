"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, MapPin, Building2, Users, BookOpen } from "lucide-react";

interface PhotoItem {
  id: string;
  src: string;
  title: string;
  category: "classroom" | "students" | "facility";
  caption: string;
  tag: string;
}

const photos: PhotoItem[] = [
  {
    id: "coaching-center-ext",
    src: "/images/coaching_center.jpeg",
    title: "IgniteIQ Coaching Centre Exterior",
    category: "facility",
    caption: "Located on 1st Floor, Seetharama Complex, Derebail–Konchady, Mangaluru.",
    tag: "Center Building",
  },
  {
    id: "classroom-1",
    src: "/images/classroom.jpeg",
    title: "Focused Classroom Seating",
    category: "classroom",
    caption: "Spacious individual desk chairs creating a comfortable, disciplined study environment.",
    tag: "Classroom Setup",
  },
  {
    id: "classroom-2",
    src: "/images/classroom2.jpeg",
    title: "Small Batch Interactive Session",
    category: "classroom",
    caption: "Small batch size ensuring teachers provide personal attention to every student.",
    tag: "Small Batches",
  },
  {
    id: "student-1",
    src: "/images/img1.jpeg",
    title: "Dedicated Problem Solving",
    category: "students",
    caption: "Students building core concepts and preparing organized study notes.",
    tag: "Student Focus",
  },
  {
    id: "student-2",
    src: "/images/img2.jpeg",
    title: "Self-Paced Learning & Doubts Support",
    category: "students",
    caption: "Encouraging independent study habits with immediate doubt clarification.",
    tag: "Personal Attention",
  },
  {
    id: "student-3",
    src: "/images/img3.jpeg",
    title: "Primary & Middle Foundation Study",
    category: "students",
    caption: "Building foundational clarity in school subjects from early grades onward.",
    tag: "Foundation Clarity",
  },
  {
    id: "student-4",
    src: "/images/img4.jpeg",
    title: "Analytical & Math Practice",
    category: "students",
    caption: "Step-by-step problem solving to strengthen analytical and reasoning skills.",
    tag: "Exam Readiness",
  },
  {
    id: "student-5",
    src: "/images/img5.jpeg",
    title: "Board Exam Revision & Exercises",
    category: "students",
    caption: "Structured practice and revision strategies for board and school examinations.",
    tag: "Board Prep",
  },
];

export default function ClassroomGallery() {
  const [activeTab, setActiveTab] = useState<"all" | "classroom" | "students" | "facility">("all");
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  const filteredPhotos =
    activeTab === "all"
      ? photos
      : photos.filter((p) => p.category === activeTab);

  return (
    <section className="py-stack-lg bg-surface-container-low border-y border-outline-variant/20" id="gallery">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant/20 pb-6">
          <div>
            <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-1.5">
              Real Campus & Student Photos
            </span>
            <h2 className="font-headline font-bold text-3xl sm:text-4xl text-primary">
              Our Learning Facilities & Classrooms
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant max-w-xl mt-1 leading-relaxed">
              Explore our actual learning environment, disciplined student batches, and facilities in Derebail–Konchady.
            </p>
          </div>

          {/* Clean Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 bg-surface-container-lowest p-1.5 rounded-2xl border border-outline-variant/30 shadow-xs">
            {[
              { id: "all", label: "All Photos" },
              { id: "classroom", label: "Classrooms" },
              { id: "students", label: "Students at Work" },
              { id: "facility", label: "Center Building" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? "bg-primary text-on-primary shadow-xs"
                    : "text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Responsive Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              onClick={() => setSelectedPhoto(photo)}
              className="bg-surface rounded-2xl overflow-hidden border border-outline-variant/30 shadow-xs hover:shadow-lg transition-all duration-300 group cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container">
                <Image
                  src={photo.src}
                  alt={`${photo.title} at IgniteIQ Coaching Centre, Mangaluru`}
                  width={400}
                  height={300}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-80" />

                <div className="absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-xs text-primary text-[10px] font-bold px-2.5 py-1 rounded-md shadow-xs">
                  {photo.tag}
                </div>

                <div className="absolute top-3 right-3 bg-primary/80 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="font-headline font-bold text-sm text-white drop-shadow-sm truncate">
                    {photo.title}
                  </p>
                </div>
              </div>

              <div className="p-4 space-y-1 bg-surface flex-1 flex flex-col justify-between">
                <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2">
                  {photo.caption}
                </p>
                <div className="pt-2 border-t border-outline-variant/20 flex items-center justify-between text-[11px] text-primary font-medium">
                  <span>Derebail–Konchady</span>
                  <span className="text-secondary font-bold hover:underline">View Full Photo</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedPhoto(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-black text-white p-2 rounded-full transition-colors"
                aria-label="Close image lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-black">
                <Image
                  src={selectedPhoto.src}
                  alt={`${selectedPhoto.title} - IgniteIQ Coaching Centre`}
                  width={1000}
                  height={625}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 bg-surface space-y-2 border-t border-outline-variant/20">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container">
                    {selectedPhoto.tag}
                  </span>
                  <span className="text-xs font-medium text-on-surface-variant flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-secondary-container" />
                    <span>IgniteIQ Coaching Centre • Derebail–Konchady, Mangaluru</span>
                  </span>
                </div>
                <h3 className="font-headline font-bold text-2xl text-primary">
                  {selectedPhoto.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {selectedPhoto.caption}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
