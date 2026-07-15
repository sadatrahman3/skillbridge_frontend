import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Startup Founder",
    content:
      "SkillBridge helped us find a talented developer within days. The filtering and detailed profiles made the hiring process much easier than other platforms.",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "Freelance Designer",
    content:
      "Listing my design services here was effortless. I started receiving inquiries almost immediately and the dashboard keeps everything organized.",
    rating: 5,
  },
  {
    name: "Amina Rahman",
    role: "Marketing Manager",
    content:
      "The search and sort features are excellent. I can quickly compare service providers by rating and price, which saves me hours every month.",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            What our community says
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Real feedback from professionals and clients who use SkillBridge every day.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-2xl border border-slate-100 bg-slate-50 p-6"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < testimonial.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-300"
                    }`}
                  />
                ))}
              </div>
              <p className="mb-6 text-sm leading-relaxed text-slate-700">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-slate-500">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
