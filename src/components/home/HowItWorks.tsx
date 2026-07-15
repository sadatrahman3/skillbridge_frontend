import { UserPlus, Search, FileCheck } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: UserPlus,
    title: "Create an Account",
    description:
      "Sign up in seconds with your email and start your journey as a client or service provider.",
  },
  {
    step: "02",
    icon: Search,
    title: "Explore or List",
    description:
      "Browse services that match your needs, or create a detailed listing to showcase your expertise.",
  },
  {
    step: "03",
    icon: FileCheck,
    title: "Connect & Collaborate",
    description:
      "View details, compare options, and reach out to the right professional to get started.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section-padding bg-slate-900 text-white">
      <div className="container-main">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-secondary">
            How It Works
          </span>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Get started in three simple steps
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            SkillBridge is designed to remove friction so you can focus on finding or offering great services.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((item, index) => (
            <div
              key={item.title}
              className="relative rounded-2xl border border-slate-700 bg-slate-800/50 p-8"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20 text-primary">
                <item.icon className="h-8 w-8" />
              </div>
              <div className="absolute right-6 top-6 text-4xl font-bold text-slate-700">
                {item.step}
              </div>
              <h3 className="mb-3 text-xl font-semibold">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute -right-4 top-1/2 h-px w-8 bg-slate-700" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
