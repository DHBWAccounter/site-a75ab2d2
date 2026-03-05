"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Apple, Phone, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-slate-200/50">
      {/* Top bar */}
      <div className="bg-slate-800 text-slate-300 text-sm py-2">
        <div className="section-container flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href="tel:5552347890"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>(555) 234-7890</span>
            </a>
            <div className="hidden sm:flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" />
              <span>247 Main Street, Downtown</span>
            </div>
          </div>
          <div className="hidden sm:block text-slate-400">
            Mon–Fri 9am–6pm • Sat 10am–4pm
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="section-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-xl blur-lg group-hover:bg-primary/30 transition-colors" />
              <div className="relative bg-gradient-to-br from-primary to-blue-600 p-2.5 rounded-xl">
                <Apple className="h-6 w-6 text-white" />
              </div>
            </div>
            <div>
              <span className="font-heading font-bold text-xl text-slate-900">
                Tony's
              </span>
              <span className="font-heading font-bold text-xl text-primary ml-1">
                Mac Repair
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/services"
              className="text-slate-600 hover:text-primary font-medium transition-colors"
            >
              Services
            </Link>
            <a
              href="#why-choose"
              className="text-slate-600 hover:text-primary font-medium transition-colors"
            >
              Why Choose Us
            </a>
            <a
              href="#testimonials"
              className="text-slate-600 hover:text-primary font-medium transition-colors"
            >
              Reviews
            </a>
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-primary font-medium transition-colors"
            >
              Find Us
            </a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="#contact"
              className="bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-2.5 rounded-full transition-all hover:shadow-lg hover:shadow-primary/25"
            >
              Free Diagnostic
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isMenuOpen ? "max-h-96 pb-6" : "max-h-0"
          )}
        >
          <div className="flex flex-col gap-4 pt-4">
            <Link
              href="/services"
              className="text-slate-600 hover:text-primary font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            <a
              href="#why-choose"
              className="text-slate-600 hover:text-primary font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Why Choose Us
            </a>
            <a
              href="#testimonials"
              className="text-slate-600 hover:text-primary font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Reviews
            </a>
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-primary font-medium transition-colors py-2"
            >
              Find Us
            </a>
            <Link
              href="#contact"
              className="bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-full transition-all text-center mt-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Free Diagnostic
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
