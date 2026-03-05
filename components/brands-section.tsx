"use client";

import { useEffect, useRef } from "react";
import { Apple, Laptop, Monitor, Server, CheckCircle } from "lucide-react";

interface BrandItem {
  name: string;
  years: string;
}

const brandsData: BrandItem[] = [
  { name: "MacBook Air", years: "all years" },
  { name: "MacBook Pro", years: "all years" },
  { name: "MacBook", years: "2015–2019" },
  { name: "iMac", years: "all years" },
  { name: "Mac mini", years: "all years" },
  { name: "Mac Pro", years: "all years" },
  { name: "Mac Studio", years: "all years" },
];

export function BrandsSection() {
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
    <section ref={sectionRef} className="relative bg-gradient-to-b from-slate-50 to-white">
      <div className="section-container section-padding">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="animate-on-scroll opacity-0 inline-flex items-center gap-2 bg-slate-200/50 text-slate-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Apple className="h-4 w-4" />
            <span>Apple Specialists</span>
          </div>
          <h2 className="animate-on-scroll opacity-0 animation-delay-100 heading-lg mb-4">
            Brands We Service
          </h2>
          <p className="animate-on-scroll opacity-0 animation-delay-200 body-base max-w-2xl mx-auto">
            We specialize exclusively in Apple devices. If it has an Apple logo,
            we probably can help.
          </p>
        </div>

        {/* Brands grid */}
        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {brandsData.map((brand, index) => (
              <div
                key={index}
                className={cn(
                  "animate-on-scroll opacity-0 group relative bg-white rounded-xl border border-slate-200/80 p-5 transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/50 hover:-translate-y-0.5",
                  index < 3 && "animation-delay-" + ((index % 3) * 100 + 300)
                )}
                style={{ animationDelay: `${(index % 3) * 100 + 300}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-slate-100 to-slate-50 flex items-center justify-center group-hover:from-primary/10 group-hover:to-blue-50 transition-colors">
                    {index < 3 ? (
                      <Laptop className="h-5 w-5 text-slate-600 group-hover:text-primary transition-colors" />
                    ) : index < 5 ? (
                      <Monitor className="h-5 w-5 text-slate-600 group-hover:text-primary transition-colors" />
                    ) : (
                      <Server className="h-5 w-5 text-slate-600 group-hover:text-primary transition-colors" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{brand.name}</h3>
                    <p className="text-sm text-slate-500">{brand.years}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional info card */}
          <div className="animate-on-scroll opacity-0 bg-gradient-to-br from-primary/5 via-blue-50/50 to-accent/5 rounded-2xl p-6 sm:p-8 border border-primary/10">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-slate-900 mb-2">
                  We Also Service Older Models
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  We also service older Apple laptops including the original MacBook,
                  MacBook Pro (non-Retina), and MacBook Air (pre-2018). Not sure if we
                  can help? Give us a call — if it has an Apple logo, we probably can.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Helper function to avoid import
function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}
