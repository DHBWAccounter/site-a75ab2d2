"use client";

import { Clock, DollarSign, Award, Shield, Database, MapPin } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Same-Day Service",
    description:
      "Most repairs completed within hours, not days. We know you can't afford to be without your Mac.",
    color: "primary",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description:
      "No hidden fees, no surprise charges. We'll tell you exactly what's wrong and what it'll cost before we touch anything.",
    color: "accent",
  },
  {
    icon: Award,
    title: "Experienced Technicians",
    description:
      "Over 15 years of Apple device experience. We've seen it all and fixed most of it.",
    color: "amber",
  },
  {
    icon: Shield,
    title: "Quality Parts",
    description:
      "We use premium components that meet or exceed OEM specifications, backed by our 90-day warranty.",
    color: "primary",
  },
  {
    icon: Database,
    title: "Data Safety First",
    description:
      "Your photos, documents, and memories are safe with us. We never wipe your drive without asking.",
    color: "accent",
  },
  {
    icon: MapPin,
    title: "Convenient Location",
    description:
      "Right downtown with parking out front. Drop off your device and grab a coffee while we work.",
    color: "amber",
  },
];

const colorClasses = {
  primary: {
    bg: "bg-primary/10",
    text: "text-primary",
    hover: "group-hover:bg-primary",
  },
  accent: {
    bg: "bg-accent/10",
    text: "text-accent",
    hover: "group-hover:bg-accent",
  },
  amber: {
    bg: "bg-amber-100",
    text: "text-amber-600",
    hover: "group-hover:bg-amber-500",
  },
};

export function Features() {
  return (
    <section id="why-choose" className="relative bg-white">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-transparent" />
      
      <div className="section-container relative">
        <div className="section-padding">
          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="heading-lg mb-4">
              Why Choose{" "}
              <span className="text-primary">Tony's</span>?
            </h2>
            <p className="body-lg">
              We're not just another repair shop. We're your neighbors who happen to be
              Apple experts.
            </p>
          </div>

          {/* Features grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => {
              const colors = colorClasses[feature.color as keyof typeof colorClasses];
              const Icon = feature.icon;
              
              return (
                <div
                  key={feature.title}
                  className="group relative bg-white rounded-2xl p-6 border border-slate-100 hover-lift cursor-default"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Icon */}
                  <div className="mb-4">
                    <div
                      className={`inline-flex p-3 rounded-xl ${colors.bg} ${colors.text} transition-colors ${colors.hover} group-hover:text-white`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="font-heading text-xl font-semibold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Hover accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-blue-400 to-accent rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
