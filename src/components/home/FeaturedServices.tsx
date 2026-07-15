"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import ServiceCard from "@/components/shared/ServiceCard";
import ServiceCardSkeleton from "@/components/shared/ServiceCardSkeleton";
import { ArrowRight } from "lucide-react";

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

export default function FeaturedServices() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await apiFetch<{ success: boolean; data: Item[] }>(
          "/api/items?limit=8"
        );
        setItems(data.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load services");
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Featured Services
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Explore top listings
            </h2>
            <p className="mt-4 max-w-2xl text-slate-600">
              Hand-picked services from our community. Browse, compare, and find the perfect match for your project.
            </p>
          </div>
          <Link
            href="/items"
            className="btn-secondary whitespace-nowrap"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-red-700">
            {error}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {loading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <ServiceCardSkeleton key={index} />
                ))
              : items.map((item) => <ServiceCard key={item._id} item={item} />)}
          </div>
        )}
      </div>
    </section>
  );
}
