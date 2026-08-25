import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ShieldCheck, Heart } from "lucide-react";
import { businessData } from "@/lib/businessData";

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary border-t border-primary-container">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {/* Brand Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-xl">
              IQ
            </div>
            <span className="font-headline text-2xl font-bold text-secondary-container">
              {businessData.shortName}
            </span>
          </div>
          <p className="text-sm text-on-primary-container leading-relaxed">
            Student-focused coaching centre in Derebail–Konchady, Mangaluru. Empowering
            students with concept-based learning and personalized support.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-container text-xs text-primary-fixed">
            <Clock className="w-3.5 h-3.5 text-secondary-container" />
            <span>Opens at {businessData.contact.openingTime} daily</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-headline font-semibold text-base mb-4 text-on-primary">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-sm text-on-primary-container">
            <li>
              <Link href="/" className="hover:text-on-primary transition-colors">
                Home Page
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="hover:text-on-primary transition-colors"
              >
                About IgniteIQ
              </Link>
            </li>
            <li>
              <Link
                href="/programs"
                className="hover:text-on-primary transition-colors"
              >
                Coaching Programs
              </Link>
            </li>
            <li>
              <Link
                href="/why-igniteiq"
                className="hover:text-on-primary transition-colors"
              >
                Why Choose Us
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-on-primary transition-colors"
              >
                Contact & Location
              </Link>
            </li>
          </ul>
        </div>

        {/* Academic Programs */}
        <div>
          <h4 className="font-headline font-semibold text-base mb-4 text-on-primary">
            Academic Courses
          </h4>
          <ul className="space-y-2.5 text-sm text-on-primary-container">
            {businessData.programs.map((prog) => (
              <li key={prog.id}>
                <Link
                  href={`/programs#${prog.id}`}
                  className="hover:text-on-primary transition-colors flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-secondary-container" />
                  <span>{prog.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-headline font-semibold text-base mb-4 text-on-primary">
            Contact Information
          </h4>
          <ul className="space-y-3 text-sm text-on-primary-container">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-secondary-container shrink-0 mt-0.5" />
              <span>{businessData.location.fullAddress}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-secondary-container shrink-0" />
              <a
                href={`tel:${businessData.contact.phone}`}
                className="hover:underline"
              >
                {businessData.contact.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-secondary-container shrink-0" />
              <a
                href={`mailto:${businessData.contact.email}`}
                className="hover:underline"
              >
                {businessData.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Sub Footer */}
      <div className="border-t border-primary-container/60 py-6 px-margin-mobile md:px-margin-desktop text-center text-xs text-on-primary-container">
        <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} IgniteIQ Coaching Centre. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Built with care for students in</span>
            <span className="font-semibold text-on-primary">Mangaluru</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
