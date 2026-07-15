"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Trash2,
  Eye,
  Loader2,
  AlertCircle,
  ExternalLink,
  Plus,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

interface Item {
  _id: string;
  title: string;
  shortDescription: string;
  price: number;
  category: string;
  location: string;
  rating: number;
  reviewCount: number;
  createdAt: string;
}

function ManageItemsTable() {
  const router = useRouter();
  const { token } = useAuth();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchItems = async () => {
    try {
      const data = await apiFetch<{
        success: boolean;
        data: Item[];
        pagination: { total: number };
      }>("/api/items?limit=100", { token });
      setItems(data.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load services");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [token]);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;
    setDeletingId(id);
    try {
      await apiFetch(`/api/items/${id}`, {
        method: "DELETE",
        token,
      });
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete service");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="bg-slate-50 py-12">
      <div className="container-main">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Manage Services
            </h1>
            <p className="mt-2 text-slate-600">
              View and delete the services you have listed.
            </p>
          </div>
          <Link href="/items/add" className="btn-primary">
            <Plus className="h-4 w-4" />
            Add Service
          </Link>
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-3 rounded-lg bg-red-50 p-4 text-red-700">
            <AlertCircle className="h-5 w-5" />
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex min-h-[40vh] items-center justify-center">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <h3 className="text-lg font-semibold text-slate-900">
              No services listed yet
            </h3>
            <p className="mt-2 text-slate-600">
              Start by adding your first service to SkillBridge.
            </p>
            <Link href="/items/add" className="btn-primary mt-6 inline-flex">
              <Plus className="h-4 w-4" />
              Add Service
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-700">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Service</th>
                    <th className="px-6 py-4 font-semibold">Category</th>
                    <th className="px-6 py-4 font-semibold">Price</th>
                    <th className="px-6 py-4 font-semibold">Rating</th>
                    <th className="px-6 py-4 font-semibold">Listed</th>
                    <th className="px-6 py-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {items.map((item) => (
                    <tr key={item._id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900">{item.title}</div>
                        <div className="max-w-xs truncate text-slate-500">
                          {item.shortDescription}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-900">
                        ${item.price}
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-amber-500">★</span>{" "}
                        {item.rating.toFixed(1)} ({item.reviewCount})
                      </td>
                      <td className="px-6 py-4 text-slate-500">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/items/${item._id}`}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-primary hover:text-primary"
                            aria-label="View"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(item._id)}
                            disabled={deletingId === item._id}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                            aria-label="Delete"
                          >
                            {deletingId === item._id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Trash2 className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ManageItemsPage() {
  return (
    <ProtectedRoute>
      <ManageItemsTable />
    </ProtectedRoute>
  );
}
