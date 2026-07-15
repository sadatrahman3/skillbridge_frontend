import Image from "next/image";
import { Target, Users, Zap, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Purpose Driven",
    description:
      "We build tools that help professionals and clients find meaningful work connections.",
  },
  {
    icon: Users,
    title: "Community First",
    description:
      "Every feature is designed with feedback from real freelancers, agencies, and hiring teams.",
  },
  {
    icon: Zap,
    title: "Fast & Simple",
    description:
      "From listing to discovery, our platform removes friction so you can focus on results.",
  },
  {
    icon: Heart,
    title: "Fair & Transparent",
    description:
      "Clear pricing, open ratings, and honest profiles create trust across the marketplace.",
  },
];

const team = [
  { name: "Sadat Rahman", role: "Founder & Developer", initial: "S" },
  { name: "Amina Khatun", role: "Product Designer", initial: "A" },
  { name: "Tanvir Hossain", role: "Backend Engineer", initial: "T" },
  { name: "Nusrat Jahan", role: "Community Manager", initial: "N" },
];

export default function AboutPage() {
  return (
    <div className="bg-slate-50">
      <div className="bg-slate-900 py-20 text-white">
        <div className="container-main text-center">
          <h1 className="text-3xl font-bold md:text-5xl">About SkillBridge</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            A modern marketplace built to bridge the gap between skilled professionals and the clients who need them.
          </p>
        </div>
      </div>

      <div className="container-main section-padding">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
              alt="Team collaboration"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Our mission
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              SkillBridge was created to solve a simple problem: finding the right professional should be as easy as finding the right product. We believe talent deserves visibility, and clients deserve clarity.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Whether you are a freelance developer, a design agency, a marketing consultant, or a startup looking for expertise, SkillBridge gives you a clean, trustworthy platform to connect and grow.
            </p>
          </div>
        </div>

        <div className="mt-20">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Our values
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <value.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Meet the team
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-center"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-secondary/10 text-2xl font-bold text-secondary">
                  {member.initial}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {member.name}
                </h3>
                <p className="text-sm text-slate-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
