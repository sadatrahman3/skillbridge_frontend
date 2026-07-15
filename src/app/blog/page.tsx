import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "10 Tips for Writing a Service Listing That Converts",
    excerpt:
      "Learn how to write clear titles, compelling descriptions, and transparent pricing that attract the right clients.",
    author: "Sadat Rahman",
    date: "July 10, 2026",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    category: "Growth",
  },
  {
    id: 2,
    title: "Why Remote Work Is Reshaping Service Marketplaces",
    excerpt:
      "Remote talent is now the default for many businesses. Explore how marketplaces like SkillBridge are adapting.",
    author: "Amina Khatun",
    date: "July 5, 2026",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc2b67b?auto=format&fit=crop&w=800&q=80",
    category: "Industry",
  },
  {
    id: 3,
    title: "How to Price Your Freelance Services",
    excerpt:
      "Pricing is one of the hardest parts of freelancing. Here is a practical framework to charge what you are worth.",
    author: "Tanvir Hossain",
    date: "June 28, 2026",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
    category: "Finance",
  },
  {
    id: 4,
    title: "Building Trust Online with Ratings and Reviews",
    excerpt:
      "Social proof matters. Understand how reviews influence buying decisions and how to collect better feedback.",
    author: "Nusrat Jahan",
    date: "June 20, 2026",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80",
    category: "Trust",
  },
];

export default function BlogPage() {
  return (
    <div className="bg-slate-50">
      <div className="bg-slate-900 py-20 text-white">
        <div className="container-main text-center">
          <h1 className="text-3xl font-bold md:text-5xl">SkillBridge Blog</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            Insights, guides, and updates for professionals and clients.
          </p>
        </div>
      </div>

      <div className="container-main section-padding">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="card flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary">
                  {post.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="mb-3 text-xl font-semibold text-slate-900">
                  {post.title}
                </h2>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600">
                  {post.excerpt}
                </p>
                <div className="mb-4 flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <User className="h-3.5 w-3.5" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </span>
                </div>
                <Link
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  Read more
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
