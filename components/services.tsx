"use client";

import Link from "next/link";
import { 
  Monitor, 
  Battery, 
  HardDrive, 
  Droplets, 
  FileSearch, 
  Keyboard,
  ChevronRight 
} from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Screen Replacements",
    description:
      "Cracked MacBook display? We replace Retina and non-Retina screens with precision and care. Most models completed same-day.",
    popular: true,
  },
  {
    icon: Battery,
    title: "Battery Upgrades",
    description:
      "Is your Mac dying by noon? A fresh battery can give you years of additional life. We'll even recycle your old one responsibly.",
    popular: true,
  },
  {
    icon: HardDrive,
    title: "SSD Upgrades",
    description:
      "Still running on an old spinning hard drive? An SSD upgrade is the single best performance boost you can give an older Mac.",
    popular: false,
  },
  {
    icon: Droplets,
    title: "Liquid Damage Recovery",
    description:
      "Spilled coffee on your keyboard? Turn it off immediately and bring it in. The sooner we see it, the better your chances.",
    popular: false,
  },
  {
    icon: FileSearch,
    title: "Data Recovery",
    description:
      "Can't access your files? We specialize in recovering data from failed drives and damaged devices.",
    popular: false,
  },
  {
    icon: Keyboard,
    title: "Keyboard & Trackpad Repair",
    description:
      "Sticky keys or an unresponsive trackpad make your Mac frustrating to use. We'll get you typing smoothly again.",
    popular: false,
  },
];

export function Services() {
  return (
    <section id="services" className="relative bg-gradient-to-b from-white via-slate-50/50 to-white">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      <div className="section-container relative">
        <div className="section-padding">
          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Expert Services
            </div>
            <h2 className="heading-lg mb-4">
              Our Most Popular{" "}
              <span className="text-primary">Repairs</span>
            </h2>
            <p className="body-lg">
              From cracked screens to data recovery, we've got the skills and parts
              to get your Mac back in action.
            </p>
          </div>

          {/* Services grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              
              return (
                <div
                  key={service.title}
                  className="group relative bg-white rounded-2xl p-6 border border-slate-100 hover-lift overflow-hidden"
                >
                  {/* Popular badge */}
                  {service.popular && (
                    <div className="absolute top-4 right-4 bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full">
                      Popular
                    </div>
                  )}

                  {/* Icon */}
                  <div className="mb-4">
                    <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 text-primary group-hover:from-primary group-hover:to-blue-600 group-hover:text-white transition-all duration-300">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="font-heading text-xl font-semibold text-slate-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Learn more link */}
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 text-primary font-medium text-sm group-hover:gap-2 transition-all"
                  >
                    Learn more
                    <ChevronRight className="h-4 w-4" />
                  </Link>

                  {/* Decorative corner */}
                  <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-gradient-to-br from-primary/5 to-accent/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              );
            })}
          </div>

          {/* View all services CTA */}
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-full transition-all hover:shadow-xl hover:-translate-y-0.5"
            >
              View All Services
              <ChevronRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
