"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import ServiceCard from "@/components/shared/ServiceCard";
import ServiceCardSkeleton from "@/components/shared/ServiceCardSkeleton";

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

interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

const categories = [
  "All",
  "Development",
  "Design",
  "Marketing",
  "Writing",
  "Consulting",
  "Photography",
  "Music",
  "Other",
];

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

function ItemsListing() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [items, setItems] = useState<Item[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    limit: 12,
    total: 0,
    pages: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);

    const params = new URLSearchParams();
    params.set("page", pagination.page.toString());
    params.set("limit", pagination.limit.toString());
    params.set("sort", sort);
    if (search.trim()) params.set("search", search.trim());
    if (category && category !== "All") params.set("category", category);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);

    try {
      const data = await apiFetch<{
        success: boolean;
        data: Item[];
        pagination: Pagination;
      }>(`/api/items?${params.toString()}`);
      setItems(data.data);
      setPagination(data.pagination);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load services");
    } finally {
      setLoading(false);
    }
  }, [pagination.page, pagination.limit, sort, search, category, minPrice, maxPrice]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPagination((prev) => ({ ...prev, page: 1 }));
    fetchItems();
  };

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > pagination.pages) return;
    setPagination((prev) => ({ ...prev, page: newPage }));
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-900">
          Category
        </label>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label
              key={cat}
              className="flex cursor-pointer items-center gap-2 text-sm text-slate-700"
            >
              <input
                type="radio"
                name="category"
                value={cat}
                checked={category === cat}
                onChange={() => {
                  setCategory(cat);
                  setPagination((prev) => ({ ...prev, page: 1 }));
                }}
                className="h-4 w-4 accent-primary"
              />
              {cat}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-900">
          Price Range
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value);
              setPagination((prev) => ({ ...prev, page: 1 }));
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <span className="text-slate-400">-</span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              setPagination((prev) => ({ ...prev, page: 1 }));
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-900">
          Sort By
        </label>
        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPagination((prev) => ({ ...prev, page: 1 }));
          }}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={clearFilters}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
      >
        <X className="h-4 w-4" />
        Clear Filters
      </button>
    </div>
  );

  return (
    <div className="bg-slate-50 py-12">
      <div className="container-main">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Explore Services
          </h1>
          <p className="mt-2 text-slate-600">
            Discover professional services from talented providers around the world.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <form onSubmit={handleSearchSubmit} className="relative max-w-lg flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, description, or location..."
              className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md bg-primary px-4 py-1.5 text-sm font-medium text-white hover:bg-primary-dark"
            >
              Search
            </button>
          </form>

          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-3 text-sm font-medium text-slate-700 hover:bg-white lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="hidden w-full lg:block lg:w-72">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">
                Filters
              </h2>
              <FilterPanel />
            </div>
          </aside>

          {showMobileFilters && (
            <div className="lg:hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <FilterPanel />
            </div>
          )}

          <div className="flex-1">
            <div className="mb-4 flex items-center justify-between text-sm text-slate-600">
              <span>
                {loading ? "Loading..." : `${pagination.total} results found`}
              </span>
              <span>
                Page {pagination.page} of {pagination.pages || 1}
              </span>
            </div>

            {error ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-red-700">
                {error}
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {loading
                  ? Array.from({ length: 6 }).map((_, index) => (
                      <ServiceCardSkeleton key={index} />
                    ))
                  : items.map((item) => <ServiceCard key={item._id} item={item} />)}
              </div>
            )}

            {!loading && pagination.pages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                <button
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={pagination.page === 1}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-600 transition-colors hover:bg-white disabled:opacity-50"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                {Array.from({ length: pagination.pages }).map((_, index) => {
                  const page = index + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                        page === pagination.page
                          ? "bg-primary text-white"
                          : "border border-slate-300 text-slate-600 hover:bg-white"
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}

                <button
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={pagination.page === pagination.pages}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-600 transition-colors hover:bg-white disabled:opacity-50"
                  aria-label="Next page"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ItemsPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-slate-50 py-12">
          <div className="container-main">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <ServiceCardSkeleton key={index} />
              ))}
            </div>
          </div>
        </div>
      }
    >
      <ItemsListing />
    </Suspense>
  );
}
