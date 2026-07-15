"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const data = [
  { name: "Development", value: 2400, color: "#4f46e5" },
  { name: "Design", value: 1800, color: "#14b8a6" },
  { name: "Marketing", value: 1200, color: "#f59e0b" },
  { name: "Writing", value: 900, color: "#6366f1" },
  { name: "Consulting", value: 700, color: "#0ea5e9" },
  { name: "Photography", value: 600, color: "#8b5cf6" },
  { name: "Music", value: 400, color: "#ec4899" },
];

const stats = [
  { label: "Total Listings", value: "10,000+" },
  { label: "Active Professionals", value: "5,000+" },
  { label: "Categories Covered", value: "8" },
  { label: "Average Rating", value: "4.7/5" },
];

export default function Statistics() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Platform Growth
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Trusted by thousands of users
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Our community is growing every day. Here is a snapshot of the activity across categories.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-6"
              >
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="mt-1 text-sm font-medium text-slate-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 lg:col-span-3">
            <h3 className="mb-4 text-lg font-semibold text-slate-900">
              Listings by Category
            </h3>
            <div className="h-80 w-full">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: -8 }}>
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 12, fill: "#64748b" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 12, fill: "#64748b" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "0.5rem",
                        border: "1px solid #e2e8f0",
                      }}
                    />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
