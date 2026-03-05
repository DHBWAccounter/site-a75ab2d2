"use client";

import Link from "next/link";
import { Phone, MapPin, Clock, ChevronRight } from "lucide-react";

export function CTA() {
  return (
    <section id="contact" className="relative bg-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-white" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      
      <div className="section-container relative">
        <div className="section-padding">
          <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute inset-0 bg-grid-pattern opacity-5" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
            
            <div className="relative grid lg:grid-cols-2 gap-8 lg:gap-12 p-8 sm:p-12 lg:p-16">
              {/* Content */}
              <div>
                <h2 className="heading-lg text-white mb-4">
                  Ready to Get Your Mac Fixed?
                </h2>
                <p className="text-slate-300 text-lg mb-8 max-w-md">
                  Stop by our shop or give us a call. Free diagnostics, no appointment
                  necessary. Most repairs completed same-day.
                </p>

                {/* CTA buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="tel:5552347890"
                    className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-4 rounded-full transition-all hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5"
                  >
                    <Phone className="h-5 w-5" />
                    Call (555) 234-7890
                  </a>
                  <a
                    href="https://www.google.com/maps"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full border border-white/20 transition-all"
                  >
                    <MapPin className="h-5 w-5" />
                    Get Directions
                    <ChevronRight className="h-5 w-5" />
                  </a>
                </div>
              </div>

              {/* Info cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Hours */}
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-primary/20 p-2 rounded-lg">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-white">Hours</h3>
                  </div>
                  <div className="space-y-1 text-slate-300 text-sm">
                    <p>Monday – Friday: 9am – 6pm</p>
                    <p>Saturday: 10am – 4pm</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>

                {/* Location */}
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-accent/20 p-2 rounded-lg">
                      <MapPin className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="font-semibold text-white">Location</h3>
                  </div>
                  <div className="text-slate-300 text-sm">
                    <p className="font-medium text-white">247 Main Street</p>
                    <p>Downtown</p>
                    <p className="mt-2 text-accent">Free parking out front</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 sm:col-span-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-amber-500/20 p-2 rounded-lg">
                        <Phone className="h-5 w-5 text-amber-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">Phone</h3>
                        <p className="text-slate-300 text-sm">(555) 234-7890</p>
                      </div>
                    </div>
                    <a
                      href="tel:5552347890"
                      className="bg-white/10 hover:bg-white/20 text-white font-medium px-4 py-2 rounded-full text-sm transition-all"
                    >
                      Call Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
