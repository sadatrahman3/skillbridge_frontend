"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

const categories = [
  "Development",
  "Design",
  "Marketing",
  "Writing",
  "Consulting",
  "Photography",
  "Music",
  "Other",
];

function AddItemForm() {
  const router = useRouter();
  const { token } = useAuth();
  const [formData, setFormData] = useState({
    title: "",
    shortDescription: "",
    fullDescription: "",
    price: "",
    category: "Development",
    location: "",
    image: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!formData.title.trim() || formData.title.length < 3) {
      setError("Title must be at least 3 characters");
      return false;
    }
    if (!formData.shortDescription.trim() || formData.shortDescription.length < 10) {
      setError("Short description must be at least 10 characters");
      return false;
    }
    if (!formData.fullDescription.trim() || formData.fullDescription.length < 30) {
      setError("Full description must be at least 30 characters");
      return false;
    }
    if (!formData.price || Number(formData.price) < 0) {
      setError("Please enter a valid price");
      return false;
    }
    if (!formData.location.trim()) {
      setError("Location is required");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validate()) return;

    setLoading(true);
    try {
      await apiFetch("/api/items", {
        method: "POST",
        token,
        body: JSON.stringify({
          title: formData.title,
          shortDescription: formData.shortDescription,
          fullDescription: formData.fullDescription,
          price: Number(formData.price),
          category: formData.category,
          location: formData.location,
          image: formData.image,
        }),
      });

      setSuccess(true);
      setTimeout(() => {
        router.push("/items/manage");
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create service");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="bg-slate-50 py-12">
      <div className="container-main">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Add a Service
            </h1>
            <p className="mt-2 text-slate-600">
              Create a new listing and reach clients looking for your skills.
            </p>
          </div>

          {success && (
            <div className="mb-6 flex items-center gap-3 rounded-lg bg-green-50 p-4 text-green-700">
              <CheckCircle className="h-5 w-5" />
              Service created successfully. Redirecting...
            </div>
          )}

          {error && (
            <div className="mb-6 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
          >
            <div className="space-y-5">
              <div>
                <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Title
                </label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g., Full-Stack Web Development"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="shortDescription" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Short Description
                </label>
                <input
                  id="shortDescription"
                  name="shortDescription"
                  type="text"
                  value={formData.shortDescription}
                  onChange={handleChange}
                  placeholder="A brief summary of your service"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="fullDescription" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Full Description
                </label>
                <textarea
                  id="fullDescription"
                  name="fullDescription"
                  rows={5}
                  value={formData.fullDescription}
                  onChange={handleChange}
                  placeholder="Describe your service in detail..."
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="price" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Price ($)
                  </label>
                  <input
                    id="price"
                    name="price"
                    type="number"
                    min="0"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Category
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="location" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Location
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g., Remote or New York, USA"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="image" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Image URL (optional)
                </label>
                <input
                  id="image"
                  name="image"
                  type="url"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:opacity-70"
              >
                {loading ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    Add Service
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function AddItemPage() {
  return (
    <ProtectedRoute>
      <AddItemForm />
    </ProtectedRoute>
  );
}
