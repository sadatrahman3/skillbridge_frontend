"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "How do I list a service on SkillBridge?",
    answer:
      "Sign up or log in, then navigate to the Add Service page. Fill in the title, description, price, category, and location, then submit. Your listing will be visible immediately.",
  },
  {
    question: "Is SkillBridge free to use?",
    answer:
      "Yes, browsing and listing services is free. We only charge optional featured placement fees for users who want to boost their visibility.",
  },
  {
    question: "Can I contact a service provider directly?",
    answer:
      "Each service detail page includes the provider's name and public information. Direct messaging will be available in a future update.",
  },
  {
    question: "How are ratings calculated?",
    answer:
      "Ratings are based on client reviews and feedback submitted after a project is completed. We average all ratings to show a clear score out of 5.",
  },
  {
    question: "Can I manage or delete my listings?",
    answer:
      "Yes. Once logged in, visit the Manage Services page to view all your listings and delete any you no longer want to offer.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-padding bg-slate-50">
      <div className="container-main">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Have questions? We have answers to help you get the most out of SkillBridge.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <button
                className="flex w-full items-center justify-between text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-slate-900">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-primary" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-slate-400" />
                )}
              </button>
              {openIndex === index && (
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
