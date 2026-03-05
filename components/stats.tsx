"use client";

import { Wrench, Calendar, Star, Shield } from "lucide-react";

const stats = [
  {
    icon: Wrench,
    value: "5,200+",
    label: "Devices Repaired",
    color: "primary",
  },
  {
    icon: Calendar,
    value: "15",
    label: "Years of Experience",
    color: "accent",
  },
  {
    icon: Star,
    value: "4.9★",
    label: "Google Rating",
    color: "amber",
  },
  {
    icon: Shield,
    value: "90-Day",
    label: "Warranty on All Repairs",
    color: "primary",
  },
];

const colorClasses = {
  primary: "from-primary to-blue-600",
  accent: "from-accent to-emerald-600",
  amber: "from-amber-400 to-orange-500",
};

export function Stats() {
  return (
    <section className="relative bg-gradient-to-r from-primary via-blue-600 to-primary overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjA1Ii8+PC9nPjwvc3ZnPg==')] opacity-30" />
      </div>

      <div className="section-container relative">
        <div className="py-16 sm:py-20">
          {/* Section header */}
          <div className="text-center mb-12">
            <h2 className="heading-lg text-white mb-2">
              Tony's by the Numbers
            </h2>
            <p className="text-blue-100 text-lg">
              Trusted by thousands, proven by results
            </p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              const gradient = colorClasses[stat.color as keyof typeof colorClasses];
              
              return (
                <div
                  key={stat.label}
                  className="group text-center"
                >
                  <div className="relative inline-block mb-4">
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl group-hover:bg-white/30 transition-colors" />
                    
                    {/* Icon container */}
                    <div className="relative bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20 group-hover:bg-white/20 transition-all duration-300">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  <div className="font-heading text-3xl sm:text-4xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-blue-100 text-sm sm:text-base">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
