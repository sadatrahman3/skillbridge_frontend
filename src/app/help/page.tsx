import { HelpCircle, MessageCircle, BookOpen, Shield } from "lucide-react";

const helpTopics = [
  {
    icon: HelpCircle,
    title: "Getting Started",
    description:
      "Create an account, verify your email, and start browsing or listing services in minutes.",
  },
  {
    icon: MessageCircle,
    title: "Managing Listings",
    description:
      "Use the Manage Services page to view, edit, or remove your listings at any time.",
  },
  {
    icon: BookOpen,
    title: "Best Practices",
    description:
      "Write clear titles, add detailed descriptions, and use high-quality images to attract more clients.",
  },
  {
    icon: Shield,
    title: "Safety & Trust",
    description:
      "Check ratings and reviews, keep communication respectful, and report suspicious activity.",
  },
];

export default function HelpPage() {
  return (
    <div className="bg-slate-50">
      <div className="bg-slate-900 py-16 text-white">
        <div className="container-main text-center">
          <h1 className="text-3xl font-bold md:text-4xl">Help Center</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            Find answers to common questions and learn how to get the most out of SkillBridge.
          </p>
        </div>
      </div>

      <div className="container-main section-padding">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {helpTopics.map((topic) => (
            <div
              key={topic.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-center"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <topic.icon className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                {topic.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{topic.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-8">
          <h2 className="mb-6 text-xl font-semibold text-slate-900">
            Frequently asked questions
          </h2>
          <div className="space-y-4">
            <details className="rounded-xl border border-slate-200 p-4">
              <summary className="cursor-pointer font-medium text-slate-900">
                How do I create a service listing?
              </summary>
              <p className="mt-3 text-sm text-slate-600">
                Log in and visit the Add Service page. Fill in the required details and submit your listing.
              </p>
            </details>
            <details className="rounded-xl border border-slate-200 p-4">
              <summary className="cursor-pointer font-medium text-slate-900">
                Is SkillBridge free to use?
              </summary>
              <p className="mt-3 text-sm text-slate-600">
                Yes, browsing and basic listings are free.
              </p>
            </details>
            <details className="rounded-xl border border-slate-200 p-4">
              <summary className="cursor-pointer font-medium text-slate-900">
                How can I contact support?
              </summary>
              <p className="mt-3 text-sm text-slate-600">
                Use the Contact page or email support@skillbridge.com.
              </p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
