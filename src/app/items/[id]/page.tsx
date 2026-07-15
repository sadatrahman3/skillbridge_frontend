"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Star,
  MapPin,
  Tag,
  User,
  Calendar,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import ServiceCard from "@/components/shared/ServiceCard";
import ServiceCardSkeleton from "@/components/shared/ServiceCardSkeleton";

interface Item {
  _id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  category: string;
  location: string;
  rating: number;
  reviewCount: number;
  image: string;
  createdBy: { name: string; email: string };
  createdAt: string;
}

export default function ItemDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [item, setItem] = useState<Item | null>(null);
  const [related, setRelated] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const [itemData, relatedData] = await Promise.all([
          apiFetch<{ success: boolean; data: Item }>(`/api/items/${id}`),
          apiFetch<{ success: boolean; data: Item[] }>(
            `/api/items?limit=4`
          ),
        ]);

        setItem(itemData.data);
        setRelated(
          relatedData.data.filter((i) => i._id !== itemData.data._id).slice(0, 4)
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load item details");
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="bg-slate-50 py-12">
        <div className="container-main">
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-red-700">
            {error || "Item not found"}
          </div>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(item.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="bg-slate-50 py-12">
      <div className="container-main">
        <Link
          href="/items"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to services
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-[16/9] w-full bg-slate-200">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>

              <div className="p-6 md:p-8">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-slate-500">
                    <MapPin className="h-4 w-4" />
                    {item.location}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-amber-500">
                    <Star className="h-4 w-4 fill-current" />
                    {item.rating.toFixed(1)} ({item.reviewCount} reviews)
                  </span>
                </div>

                <h1 className="mb-4 text-2xl font-bold text-slate-900 md:text-3xl">
                  {item.title}
                </h1>
                <p className="mb-6 text-slate-600">{item.shortDescription}</p>

                <div className="mb-8">
                  <h2 className="mb-3 text-lg font-semibold text-slate-900">
                    Description
                  </h2>
                  <p className="leading-relaxed text-slate-600">
                    {item.fullDescription}
                  </p>
                </div>

                <div className="mb-8">
                  <h2 className="mb-3 text-lg font-semibold text-slate-900">
                    Reviews
                  </h2>
                  <div className="flex items-center gap-2 text-amber-500">
                    <Star className="h-5 w-5 fill-current" />
                    <span className="text-lg font-semibold text-slate-900">
                      {item.rating.toFixed(1)}
                    </span>
                    <span className="text-slate-500">
                      based on {item.reviewCount} reviews
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-6">
                <span className="text-sm text-slate-500">Price</span>
                <div className="text-3xl font-bold text-primary">${item.price}</div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <User className="h-4 w-4 text-primary" />
                  <span>Provider: {item.createdBy.name}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Tag className="h-4 w-4 text-primary" />
                  <span>Category: {item.category}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>Location: {item.location}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>Listed on {formattedDate}</span>
                </div>
              </div>

              <button className="btn-primary mt-6 w-full">
                Contact Provider
              </button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 text-2xl font-bold text-slate-900">
              Related Services
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ServiceCard key={item._id} item={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
