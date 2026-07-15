"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-primary py-20 text-white lg:min-h-[70vh]">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-secondary blur-3xl" />
        <div className="absolute bottom-20 right-20 h-96 w-96 rounded-full bg-accent blur-3xl" />
      </div>

      <div className="container-main relative z-10 text-center">
        <span className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur">
          The trusted marketplace for professional services
        </span>
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
          Connect with top talent. <br />
          <span className="text-secondary">Offer your expertise.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-200 md:text-xl">
          SkillBridge makes it easy to discover skilled professionals and list your own services. Join a growing community of clients and creators.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/items" className="btn-primary bg-white text-primary hover:bg-slate-100">
            Explore Services
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link href="/items/add" className="btn-secondary border-white text-white hover:bg-white hover:text-slate-900">
            <Play className="h-5 w-5" />
            List Your Service
          </Link>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-slate-300">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-white">10k+</span>
            <span>Active Listings</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-white">5k+</span>
            <span>Professionals</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-white">98%</span>
            <span>Client Satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  );
}
