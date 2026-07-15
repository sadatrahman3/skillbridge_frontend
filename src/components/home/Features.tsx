import { Search, Shield, Zap, Globe, Clock, HeartHandshake } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Discover Easily",
    description:
      "Search and filter through hundreds of professional services by category, price, and location.",
  },
  {
    icon: Shield,
    title: "Trusted Profiles",
    description:
      "Every service includes ratings, reviews, and transparent pricing so you can hire with confidence.",
  },
  {
    icon: Zap,
    title: "Fast Posting",
    description:
      "List your service in minutes with a clean, guided form and instant public visibility.",
  },
  {
    icon: Globe,
    title: "Remote & Local",
    description:
      "Browse services available worldwide or narrow down to professionals in your city.",
  },
  {
    icon: Clock,
    title: "Save Time",
    description:
      "Find everything you need in one place instead of browsing scattered platforms.",
  },
  {
    icon: HeartHandshake,
    title: "Community Driven",
    description:
      "Join a network that values quality, clear communication, and long-term partnerships.",
  },
];

export default function Features() {
  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Why SkillBridge
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Built for professionals and clients
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            We combine powerful discovery tools with simple listing management to help you focus on what matters — great work.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-slate-100 bg-slate-50 p-6 transition-shadow hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
