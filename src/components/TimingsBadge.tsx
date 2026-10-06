import { Clock, MapPin, Calendar, CheckCircle } from "lucide-react";
import { businessData } from "@/lib/businessData";

export default function TimingsBadge() {
  return (
    <section className="py-stack-md bg-surface-container-lowest border-y border-outline-variant/20">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <h2 className="sr-only">Centre Operating Hours, Schedule and Location</h2>
        <div className="bg-gradient-to-r from-surface-container-low via-surface to-surface-container-low p-6 sm:p-8 rounded-3xl border border-outline-variant/30 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {/* Timings Block */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0 shadow-sm">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Centre Operating Hours
              </span>
              <h3 className="font-headline font-bold text-xl text-primary">
                Opens at {businessData.timings.opens}
              </h3>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {businessData.timings.tagline}
              </p>
            </div>
          </div>

          {/* Batches Block */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center shrink-0 shadow-sm">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Batch Flexibility
              </span>
              <h3 className="font-headline font-semibold text-sm text-primary">
                Weekday & Weekend Slots
              </h3>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {businessData.timings.weekday}
              </p>
            </div>
          </div>

          {/* Location Block */}
          <a
            href={businessData.location.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-4 p-2 rounded-2xl hover:bg-surface-container-lowest transition-colors group cursor-pointer"
            title="Open location on Google Maps"
          >
            <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed text-tertiary flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
              <MapPin className="w-6 h-6 text-secondary-container" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-1">
                <span>Convenient Location</span>
                <span className="text-[10px] font-normal underline">Google Maps ↗</span>
              </span>
              <h3 className="font-headline font-semibold text-sm text-primary group-hover:text-secondary-container transition-colors">
                Derebail–Konchady, Mangaluru
              </h3>
              <p className="text-xs text-on-surface-variant mt-0.5 underline decoration-dotted">
                Seetharama Complex, 1st floor
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
