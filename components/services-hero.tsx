"use client";

import { useEffect, useRef } from "react";
import { Wrench, Shield, Clock, CheckCircle } from "lucide-react";

export function ServicesHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-radial-glow opacity-60" />
      
      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-float animation-delay-300" />

      <div className="relative section-container section-padding">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="animate-on-scroll opacity-0 inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Wrench className="h-4 w-4" />
            <span>Professional Mac Repairs</span>
          </div>

          {/* Heading */}
          <h1 className="animate-on-scroll opacity-0 animation-delay-100 heading-xl mb-6">
            Full-Service{" "}
            <span className="bg-gradient-to-r from-primary via-blue-600 to-accent bg-clip-text text-transparent">
              Mac Repairs
            </span>
          </h1>

          {/* Description */}
          <p className="animate-on-scroll opacity-0 animation-delay-200 body-lg max-w-2xl mx-auto mb-8">
            From cracked screens to crashed drives, we fix it all. Every repair
            starts with a{" "}
            <strong className="text-primary">free diagnostic</strong> — we'll
            tell you exactly what's wrong and provide a no-obligation quote
            before any work begins.
          </p>

          {/* Trust badges */}
          <div className="animate-on-scroll opacity-0 animation-delay-300 flex flex-wrap items-center justify-center gap-6 mb-12">
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2.5 rounded-full shadow-sm border border-slate-200/50">
              <Shield className="h-5 w-5 text-accent" />
              <span className="text-sm font-semibold text-slate-700">
                90-Day Warranty
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2.5 rounded-full shadow-sm border border-slate-200/50">
              <Clock className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold text-slate-700">
                Same-Day Service
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2.5 rounded-full shadow-sm border border-slate-200/50">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-sm font-semibold text-slate-700">
                Free Diagnostics
              </span>
            </div>
          </div>

          {/* CTA */}
          <div className="animate-on-scroll opacity-0 animation-delay-400">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-4 rounded-full transition-all hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5"
            >
              View Pricing
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
