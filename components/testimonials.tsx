"use client";

import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Tony saved my thesis.",
    content:
      "I spilled water on my MacBook Pro two days before my thesis was due. Tony recovered all my data and had me back up and running in 24 hours. I literally couldn't have graduated without him.",
    author: "Sarah M.",
    role: "Graduate Student",
    rating: 5,
  },
  {
    quote: "Honest and fair.",
    content:
      "The Apple Store wanted $800 to fix my screen. Tony did it for $350 with a better warranty. He also told me my battery was fine when Apple said it needed replacing. That's the kind of honesty that earns loyal customers.",
    author: "James K.",
    role: "Small Business Owner",
    rating: 5,
  },
  {
    quote: "My 2012 MacBook runs like new.",
    content:
      "I thought I needed a new computer. Tony added an SSD and some RAM, and now my ancient MacBook boots in 15 seconds. Best $200 I ever spent on tech.",
    author: "Patricia L.",
    role: "Graphic Designer",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-slate-900 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="section-container relative">
        <div className="section-padding">
          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              4.9 Google Rating
            </div>
            <h2 className="heading-lg text-white mb-4">
              What Our Customers Say
            </h2>
            <p className="text-slate-300 text-lg">
              Don't just take our word for it — hear from the people who've trusted us
              with their Macs.
            </p>
          </div>

          {/* Testimonials grid */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.author}
                className="group relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-primary/30 transition-all duration-300"
              >
                {/* Quote icon */}
                <div className="absolute -top-3 left-6 bg-primary p-2 rounded-lg">
                  <Quote className="h-4 w-4 text-white" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4 mt-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                {/* Quote headline */}
                <h3 className="font-heading text-xl font-semibold text-white mb-3">
                  "{testimonial.quote}"
                </h3>

                {/* Content */}
                <p className="text-slate-300 leading-relaxed mb-6">
                  {testimonial.content}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-700/50">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.author.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <div className="font-semibold text-white">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-slate-400">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
