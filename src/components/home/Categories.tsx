import Link from "next/link";
import {
  Code,
  PenTool,
  Megaphone,
  FileText,
  Briefcase,
  Camera,
  Music,
  MoreHorizontal,
} from "lucide-react";

const categories = [
  { name: "Development", icon: Code, count: "2,400+" },
  { name: "Design", icon: PenTool, count: "1,800+" },
  { name: "Marketing", icon: Megaphone, count: "1,200+" },
  { name: "Writing", icon: FileText, count: "900+" },
  { name: "Consulting", icon: Briefcase, count: "700+" },
  { name: "Photography", icon: Camera, count: "600+" },
  { name: "Music", icon: Music, count: "400+" },
  { name: "Other", icon: MoreHorizontal, count: "300+" },
];

export default function Categories() {
  return (
    <section className="section-padding bg-slate-50">
      <div className="container-main">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Browse Categories
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Find services by category
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            From development to creative arts, explore services tailored to your needs.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/items?category=${encodeURIComponent(category.name)}`}
              className="card flex flex-col items-center p-6 text-center"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                <category.icon className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                {category.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{category.count} services</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
