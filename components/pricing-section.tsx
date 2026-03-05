"use client";

import { useEffect, useRef, useState } from "react";
import { Monitor, Battery, HardDrive, Cpu, Droplets, Database, Keyboard, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface PricingCategory {
  icon: React.ElementType;
  title: string;
  gradient: string;
  items: {
    name: string;
    price: string;
    note?: string;
  }[];
}

const pricingData: PricingCategory[] = [
  {
    icon: Monitor,
    title: "Screen Replacements",
    gradient: "from-blue-500 to-cyan-500",
    items: [
      { name: "MacBook Air (2018+)", price: "$299–$449", note: "depending on model" },
      { name: "MacBook Pro 13\" (2016+)", price: "$349–$549", note: "depending on model" },
      { name: "MacBook Pro 14\"/16\" (2021+)", price: "$549–$749", note: "depending on model" },
      { name: "Older models", price: "Contact us", note: "for pricing" },
    ],
  },
  {
    icon: Battery,
    title: "Battery Service",
    gradient: "from-green-500 to-emerald-500",
    items: [
      { name: "MacBook Air", price: "$129–$179" },
      { name: "MacBook Pro 13\"", price: "$149–$199" },
      { name: "MacBook Pro 15\"/16\"", price: "$179–$249" },
    ],
  },
  {
    icon: HardDrive,
    title: "SSD Upgrades",
    gradient: "from-purple-500 to-violet-500",
    items: [
      { name: "256GB", price: "$79", note: "+ installation" },
      { name: "512GB", price: "$119", note: "+ installation" },
      { name: "1TB", price: "$179", note: "+ installation" },
      { name: "2TB", price: "$299", note: "+ installation" },
    ],
  },
  {
    icon: Cpu,
    title: "Memory (RAM) Upgrades",
    gradient: "from-orange-500 to-amber-500",
    items: [
      { name: "8GB to 16GB", price: "$59", note: "+ installation" },
      { name: "8GB to 32GB", price: "$119", note: "+ installation" },
      { name: "Note", price: "Varies by model", note: "some Macs have non-upgradable RAM" },
    ],
  },
  {
    icon: Droplets,
    title: "Liquid Damage Treatment",
    gradient: "from-cyan-500 to-teal-500",
    items: [
      { name: "Diagnostic and cleaning", price: "$79", note: "credited toward repair if you proceed" },
      { name: "Component-level repair", price: "Varies", note: "based on damage; we'll provide a detailed quote" },
    ],
  },
  {
    icon: Database,
    title: "Data Recovery",
    gradient: "from-rose-500 to-pink-500",
    items: [
      { name: "Software-based recovery", price: "$99–$199" },
      { name: "Hardware-level recovery", price: "$199–$499" },
      { name: "Severe cases", price: "Partner lab", note: "we'll discuss options upfront" },
    ],
  },
  {
    icon: Keyboard,
    title: "Keyboard & Trackpad",
    gradient: "from-indigo-500 to-blue-500",
    items: [
      { name: "MacBook keyboard replacement", price: "$179–$299" },
      { name: "Trackpad replacement", price: "$129–$199" },
      { name: "Top case assembly", price: "$299–$449", note: "keyboard + trackpad + battery" },
    ],
  },
];

export function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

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
    <section id="pricing" ref={sectionRef} className="relative bg-white">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-transparent" />
      
      <div className="relative section-container section-padding">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="animate-on-scroll opacity-0 inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <HelpCircle className="h-4 w-4" />
            <span>Transparent Pricing</span>
          </div>
          <h2 className="animate-on-scroll opacity-0 animation-delay-100 heading-lg mb-4">
            Repair Pricing
          </h2>
          <p className="animate-on-scroll opacity-0 animation-delay-200 body-base max-w-2xl mx-auto">
            No hidden fees, no surprises. We provide upfront pricing on all our
            services. Prices may vary based on model and condition.
          </p>
        </div>

        {/* Pricing grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pricingData.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className={cn(
                  "animate-on-scroll opacity-0 group relative bg-white rounded-2xl border border-slate-200/80 overflow-hidden transition-all duration-300",
                  hoveredCard === index
                    ? "shadow-xl shadow-slate-200/50 -translate-y-1"
                    : "shadow-sm hover:shadow-lg hover:shadow-slate-200/30"
                )}
                style={{ animationDelay: `${(index % 4) * 100 + 200}ms` }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Gradient accent line */}
                <div
                  className={cn(
                    "h-1.5 bg-gradient-to-r transition-opacity duration-300",
                    category.gradient,
                    hoveredCard === index ? "opacity-100" : "opacity-60"
                  )}
                />

                {/* Card content */}
                <div className="p-6">
                  {/* Icon and title */}
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className={cn(
                        "p-2.5 rounded-xl bg-gradient-to-br transition-transform duration-300",
                        category.gradient,
                        hoveredCard === index && "scale-110"
                      )}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-heading font-semibold text-lg text-slate-900">
                      {category.title}
                    </h3>
                  </div>

                  {/* Pricing items */}
                  <ul className="space-y-3">
                    {category.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100 last:border-0 last:pb-0"
                      >
                        <span className="text-sm text-slate-600 leading-snug">
                          {item.name}
                        </span>
                        <div className="text-right flex-shrink-0">
                          <span className="text-sm font-semibold text-slate-900">
                            {item.price}
                          </span>
                          {item.note && (
                            <p className="text-xs text-slate-500 mt-0.5">
                              {item.note}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hover glow effect */}
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 pointer-events-none",
                    hoveredCard === index && "opacity-100"
                  )}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="animate-on-scroll opacity-0 mt-12 text-center">
          <p className="text-sm text-slate-500 max-w-2xl mx-auto">
            <strong className="text-slate-700">Not sure what you need?</strong>{" "}
            Bring your device in for a free diagnostic. We'll identify the issue
            and provide an accurate quote before any work begins.
          </p>
        </div>
      </div>
    </section>
  );
}
