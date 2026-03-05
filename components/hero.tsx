"use client";

import Link from "next/link";
import { Clock, Shield, Wrench, ChevronRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/30 to-white">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      <div className="absolute inset-0 bg-radial-glow" />
      
      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float animation-delay-300" />

      <div className="section-container relative">
        <div className="section-padding lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="animate-fade-in-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Clock className="h-4 w-4" />
                Same-Day Service Available
              </div>

              <h1 className="heading-xl mb-6">
                Your Mac Deserves a{" "}
                <span className="relative">
                  <span className="relative z-10">Second Chance</span>
                  <span className="absolute bottom-2 left-0 w-full h-3 bg-accent/30 -z-0" />
                </span>
              </h1>

              <p className="body-lg mb-8 max-w-xl">
                Cracked screen? Dead battery? Running slower than it used to?{" "}
                <strong className="text-slate-800">Tony's Mac Repair Store</strong>{" "}
                brings your Apple devices back to life with expert repairs, genuine
                parts, and honest pricing. No appointments needed, no weeks-long
                waits — just fast, friendly service from people who actually care
                about your tech.
              </p>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-2 text-slate-600">
                  <div className="bg-accent/10 p-1.5 rounded-lg">
                    <Clock className="h-4 w-4 text-accent" />
                  </div>
                  <span className="text-sm font-medium">Same-Day Repairs</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <div className="bg-primary/10 p-1.5 rounded-lg">
                    <Wrench className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm font-medium">Free Diagnostics</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <div className="bg-amber-100 p-1.5 rounded-lg">
                    <Shield className="h-4 w-4 text-amber-600" />
                  </div>
                  <span className="text-sm font-medium">90-Day Warranty</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-4 rounded-full transition-all hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5"
                >
                  Get Free Diagnostic
                  <ChevronRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 font-semibold px-8 py-4 rounded-full border-2 border-slate-200 hover:border-primary/30 transition-all"
                >
                  View All Services
                </Link>
              </div>
            </div>

            {/* Visual */}
            <div className="relative animate-fade-in-up animation-delay-200">
              <div className="relative">
                {/* Main card */}
                <div className="relative bg-white rounded-3xl p-8 soft-shadow">
                  <div className="absolute -top-4 -right-4 bg-accent text-white text-sm font-bold px-4 py-2 rounded-full">
                    Trusted by 5,000+
                  </div>
                  
                  {/* Mac illustration */}
                  <div className="relative bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl p-8 mb-6">
                    <div className="relative mx-auto w-48 h-32 bg-slate-800 rounded-t-lg rounded-b-sm shadow-2xl">
                      <div className="absolute inset-1 bg-gradient-to-br from-blue-400 to-purple-500 rounded-t-md rounded-b-sm opacity-80" />
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-16 h-1 bg-slate-700 rounded-full" />
                    </div>
                    <div className="mx-auto w-56 h-3 bg-gradient-to-b from-slate-300 to-slate-400 rounded-b-lg mt-1" />
                    
                    {/* Floating icons */}
                    <div className="absolute top-4 right-4 bg-white p-2 rounded-xl shadow-lg animate-float">
                      <Wrench className="h-5 w-5 text-primary" />
                    </div>
                    <div className="absolute bottom-8 left-4 bg-white p-2 rounded-xl shadow-lg animate-float animation-delay-200">
                      <Shield className="h-5 w-5 text-accent" />
                    </div>
                  </div>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-slate-900">15+</div>
                      <div className="text-xs text-slate-500">Years Exp.</div>
                    </div>
                    <div className="border-x border-slate-100">
                      <div className="text-2xl font-bold text-primary">4.9★</div>
                      <div className="text-xs text-slate-500">Rating</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-slate-900">90</div>
                      <div className="text-xs text-slate-500">Day Warranty</div>
                    </div>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
