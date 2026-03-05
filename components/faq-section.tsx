"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "How long does a typical repair take?",
    answer:
      "Most screen replacements and battery swaps are done same-day, often within 2–4 hours. SSD upgrades and simpler repairs can sometimes be completed while you wait. Liquid damage and data recovery cases vary — we'll give you a time estimate with your quote.",
  },
  {
    question: "Do you use genuine Apple parts?",
    answer:
      "We use premium third-party components that meet or exceed OEM specifications. This allows us to offer significantly lower prices than the Apple Store while maintaining excellent quality. All parts are backed by our 90-day warranty.",
  },
  {
    question: "Will my warranty be voided?",
    answer:
      "Apple's warranty typically doesn't cover accidental damage anyway. For devices still under AppleCare+, we recommend checking with Apple first — but for out-of-warranty repairs, we offer excellent value without compromising quality.",
  },
  {
    question: "Can you recover data from a dead Mac?",
    answer:
      "In many cases, yes. Our success rate for data recovery is over 90%. We always attempt the least invasive methods first and never wipe your drive without explicit permission.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "No appointment needed! Drop by during business hours and we'll get you checked in. For faster service, feel free to call ahead so we can prepare for your specific device.",
  },
  {
    question: "What payment do you accept?",
    answer:
      "We accept all major credit cards, debit cards, cash, Apple Pay, and Google Pay. Payment is due at pickup unless other arrangements are made in advance.",
  },
];

export function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
    <section ref={sectionRef} className="relative bg-gradient-to-b from-white to-slate-50">
      <div className="section-container section-padding">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="animate-on-scroll opacity-0 inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <HelpCircle className="h-4 w-4" />
            <span>Got Questions?</span>
          </div>
          <h2 className="animate-on-scroll opacity-0 animation-delay-100 heading-lg mb-4">
            Frequently Asked Questions
          </h2>
          <p className="animate-on-scroll opacity-0 animation-delay-200 body-base max-w-2xl mx-auto">
            Everything you need to know about our repair services. Can't find
            your answer? Give us a call!
          </p>
        </div>

        {/* FAQ accordion */}
        <div className="max-w-3xl mx-auto">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className={cn(
                "animate-on-scroll opacity-0 mb-4",
                index < 3 && "animation-delay-" + ((index % 3) * 100 + 300)
              )}
              style={{ animationDelay: `${(index % 3) * 100 + 300}ms` }}
            >
              <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-heading font-semibold text-slate-900 pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={cn(
                      "flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center transition-all duration-300",
                      openIndex === index && "bg-primary text-white rotate-180"
                    )}
                  >
                    <ChevronDown className="h-5 w-5" />
                  </div>
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300 ease-in-out",
                    openIndex === index ? "max-h-96" : "max-h-0"
                  )}
                >
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
