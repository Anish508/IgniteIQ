"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall, Send } from "lucide-react";
import { businessData } from "@/lib/businessData";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Programs", href: "/programs" },
    { name: "Why IgniteIQ", href: "/why-igniteiq" },
    { name: "Parents & Students", href: "/#parents" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass-nav shadow-nav py-3"
            : "bg-surface-container-lowest py-4 border-b border-outline-variant/20"
        }`}
      >
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex justify-between items-center h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
              IQ
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-2xl font-bold tracking-tight text-primary">
                {businessData.shortName}
              </span>
              <span className="text-[10px] text-on-surface-variant font-medium tracking-wider uppercase">
                Coaching Centre
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                    isActive
                      ? "text-primary bg-primary-fixed/40 font-semibold"
                      : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href={`tel:${businessData.contact.phone}`}
              className="flex items-center gap-2 text-xs font-semibold text-primary px-3 py-2 rounded-lg hover:bg-surface-container-low transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-secondary" />
              <span>{businessData.contact.phoneDisplay}</span>
            </a>
            <Link
              href="/contact"
              className="bg-secondary-container text-on-secondary-container hover:bg-secondary-container/90 text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Enquire Now</span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-primary p-2 rounded-lg hover:bg-surface-container-high focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-primary/40 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer */}
          <aside className="fixed top-0 left-0 bottom-0 w-80 max-w-[85vw] bg-surface z-50 p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-left duration-300">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-outline-variant/30">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary text-on-primary flex items-center justify-center font-bold text-lg">
                    IQ
                  </div>
                  <span className="font-headline text-xl font-bold text-primary">
                    IgniteIQ
                  </span>
                </Link>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-on-surface-variant p-2 rounded-lg hover:bg-surface-container-high"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 flex flex-col space-y-2">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-4 py-3 rounded-xl font-medium text-base transition-colors ${
                        isActive
                          ? "bg-primary text-on-primary"
                          : "text-on-surface-variant hover:bg-surface-container-high"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-outline-variant/30 space-y-3">
              <div className="text-xs text-on-surface-variant space-y-1">
                <p className="font-semibold text-primary">Location:</p>
                <p>{businessData.location.fullAddress}</p>
              </div>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full block text-center bg-secondary-container text-on-secondary-container font-semibold px-6 py-3 rounded-full shadow hover:opacity-90 transition-opacity"
              >
                Enquire Now
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
