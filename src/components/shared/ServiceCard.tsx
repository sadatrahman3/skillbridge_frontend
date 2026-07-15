import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, ArrowRight } from "lucide-react";
import { getImageUrl } from "@/lib/api";

interface Item {
  _id: string;
  title: string;
  shortDescription: string;
  price: number;
  category: string;
  location: string;
  rating: number;
  reviewCount: number;
  image: string;
}

interface ServiceCardProps {
  item: Item;
}

export default function ServiceCard({ item }: ServiceCardProps) {
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <Image
          src={getImageUrl(item.image, "/placeholder.svg")}
          alt={item.title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary shadow-sm">
          {item.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm font-semibold">{item.rating.toFixed(1)}</span>
            <span className="text-xs text-slate-400">({item.reviewCount})</span>
          </div>
          <span className="text-lg font-bold text-primary">${item.price}</span>
        </div>
        <h3 className="mb-2 text-lg font-semibold text-slate-900 line-clamp-1">
          {item.title}
        </h3>
        <p className="mb-4 text-sm text-slate-600 line-clamp-2 flex-1">
          {item.shortDescription}
        </p>
        <div className="mb-4 flex items-center gap-1 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5" />
          {item.location}
        </div>
        <Link
          href={`/items/${item._id}`}
          className="btn-primary w-full text-sm"
        >
          View Details
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
