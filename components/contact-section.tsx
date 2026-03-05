"use client";

import { useEffect, useRef } from "react";
import { MapPin, Phone, Mail, Clock, Calendar, ArrowRight } from "lucide-react";

export function ContactSection() {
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
    <section ref={sectionRef} className="relative bg-slate-900 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-3xl" />
      
      <div className="relative section-container section-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div>
            <div className="animate-on-scroll opacity-0 inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Calendar className="h-4 w-4" />
              <span>No Appointment Needed</span>
            </div>
            
            <h2 className="animate-on-scroll opacity-0 animation-delay-100 font-heading text-3xl sm:text-4xl font-bold text-white mb-6">
              Get a{" "}
              <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                Free Diagnostic
              </span>
            </h2>
            
            <p className="animate-on-scroll opacity-0 animation-delay-200 text-lg text-slate-300 mb-8 leading-relaxed">
              Bring your device by our shop for a free diagnostic. No appointment
              necessary — just walk in during business hours.
            </p>

            {/* Contact info cards */}
            <div className="space-y-4">
              <div className="animate-on-scroll opacity-0 animation-delay-300 flex items-start gap-4 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">Address</h3>
                  <p className="text-slate-300">247 Main Street, Downtown</p>
                </div>
              </div>

              <div className="animate-on-scroll opacity-0 animation-delay-400 flex items-start gap-4 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">Phone</h3>
                  <a
                    href="tel:5552347890"
                    className="text-slate-300 hover:text-primary transition-colors"
                  >
                    (555) 234-7890
                  </a>
                </div>
              </div>

              <div className="animate-on-scroll opacity-0 animation-delay-500 flex items-start gap-4 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">Email</h3>
                  <a
                    href="mailto:hello@tonysmacrepair.com"
                    className="text-slate-300 hover:text-primary transition-colors"
                  >
                    hello@tonysmacrepair.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Hours card */}
          <div className="animate-on-scroll opacity-0 animation-delay-300">
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-blue-600">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-slate-900">
                  Business Hours
                </h3>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <span className="font-medium text-slate-700">Monday–Friday</span>
                  <span className="font-semibold text-slate-900">9am–6pm</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <span className="font-medium text-slate-700">Saturday</span>
                  <span className="font-semibold text-slate-900">10am–4pm</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <span className="font-medium text-slate-700">Sunday</span>
                  <span className="font-semibold text-slate-400">Closed</span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-50 to-blue-50/50 rounded-xl p-5 border border-slate-200/50">
                <p className="text-sm text-slate-600 mb-3">
                  <strong className="text-slate-900">Can't make it during regular hours?</strong>
                </p>
                <p className="text-sm text-slate-600">
                  Give us a call and we'll try to accommodate your schedule.
                </p>
              </div>

              <a
                href="tel:5552347890"
                className="mt-6 w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-primary/25"
              >
                <Phone className="h-5 w-5" />
                Call Now
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
