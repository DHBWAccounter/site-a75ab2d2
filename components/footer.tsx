import Link from "next/link";
import { Apple, Phone, MapPin, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Main footer */}
      <div className="section-container">
        <div className="py-12 sm:py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-primary to-blue-600 p-2 rounded-xl">
                  <Apple className="h-5 w-5 text-white" />
                </div>
                <div>
                  <span className="font-heading font-bold text-lg text-white">
                    Tony's
                  </span>
                  <span className="font-heading font-bold text-lg text-primary ml-1">
                    Mac Repair
                  </span>
                </div>
              </Link>
              <p className="text-slate-400 max-w-sm mb-6">
                Your trusted neighborhood Mac repair shop. Expert diagnostics,
                quality parts, and honest pricing since 2009.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href="tel:5552347890"
                  className="bg-primary/10 hover:bg-primary/20 text-primary p-2 rounded-lg transition-colors"
                  aria-label="Call us"
                >
                  <Phone className="h-5 w-5" />
                </a>
                <a
                  href="https://www.google.com/maps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary/10 hover:bg-primary/20 text-primary p-2 rounded-lg transition-colors"
                  aria-label="Find us on maps"
                >
                  <MapPin className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-heading font-semibold text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/services"
                    className="text-slate-400 hover:text-primary transition-colors"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <a
                    href="#why-choose"
                    className="text-slate-400 hover:text-primary transition-colors"
                  >
                    Why Choose Us
                  </a>
                </li>
                <li>
                  <a
                    href="#testimonials"
                    className="text-slate-400 hover:text-primary transition-colors"
                  >
                    Reviews
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-slate-400 hover:text-primary transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-heading font-semibold text-white mb-4">
                Contact Info
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-slate-400">
                    247 Main Street
                    <br />
                    Downtown
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                  <a
                    href="tel:5552347890"
                    className="text-slate-400 hover:text-primary transition-colors"
                  >
                    (555) 234-7890
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-slate-400">
                    Mon–Fri: 9am–6pm
                    <br />
                    Sat: 10am–4pm
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="section-container">
          <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Tony's Mac Repair Store. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <span className="text-slate-500">
                Trusted by 5,000+ customers
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-500">
                4.9★ Google Rating
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
