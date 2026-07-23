import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { supabaseAdmin } from "@/lib/supabase/server";
import { formatPrice, formatMileage } from "@/lib/format";
import type { Car } from "@/lib/supabase/types";
import CarsFilters from "./CarsFilters";
import { WA_NUMBER } from "@/lib/constants";
import Pagination from "@/components/ui/Pagination";

function CarCard({ car }: { car: Car }) {
  const waMsg = encodeURIComponent(
    `Hi Sultan Autohub, I'm interested in the ${car.title} (${formatPrice(car.price)}). Is it still available?`
  );
  const firstImage = car.images?.[0];

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gold/40 hover:shadow-xl hover:shadow-gold/10 transition-all duration-300 group flex flex-col">
      {/* Image */}
      <div className="relative h-52 bg-gradient-to-br from-navy/10 to-navy/20 overflow-hidden shrink-0">
        {firstImage ? (
          <Image
            src={firstImage}
            alt={car.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-16 h-16 text-navy/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2m0 0h10m-10 0h10m0 0l2-2V8a1 1 0 00-1-1h-3.5" />
            </svg>
          </div>
        )}

        <div className="absolute top-3 left-3">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
            car.status === "sold"
              ? "bg-red-100 text-red-700"
              : "bg-green-100 text-green-700"
          }`}>
            {car.status === "sold" ? "Sold" : "Available"}
          </span>
        </div>

        {car.images.length > 1 && (
          <div className="absolute top-3 right-3 bg-black/50 text-white text-xs px-2.5 py-1 rounded-full font-medium">
            {car.images.length} photos
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-bold text-navy text-lg leading-tight mb-3">{car.title}</h3>

        {/* Spec chips */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {car.mileage && (
            <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
              {formatMileage(car.mileage)}
            </span>
          )}
          {car.engine_size && (
            <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
              {car.engine_size}
            </span>
          )}
          {car.transmission && (
            <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
              {car.transmission}
            </span>
          )}
          {car.drive_type && (
            <span className="text-xs bg-navy/10 text-navy px-2.5 py-1 rounded-full font-semibold">
              {car.drive_type}
            </span>
          )}
          {car.color && (
            <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
              {car.color}
            </span>
          )}
        </div>

        <div className="mt-auto">
          <p className="font-display text-2xl text-gold tracking-wide mb-4">
            {formatPrice(car.price)}
          </p>

          <div className="flex gap-2">
            <Link
              href={`/cars/${car.id}`}
              className="flex-1 text-center text-sm font-bold text-navy border-2 border-navy px-4 py-2.5 rounded-xl hover:bg-navy hover:text-white transition-all duration-200"
            >
              View Details
            </Link>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${waMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center text-sm font-bold bg-gold text-navy px-4 py-2.5 rounded-xl hover:bg-gold-light transition-colors"
            >
              Enquire
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export const metadata = {
  title: "Browse Cars",
  description: "Browse our full inventory of personally vetted cars for sale in Nairobi. Filter by make, body type, and price.",
  openGraph: {
    title: "Browse Cars — Sultan Autohub",
    description: "Browse our full inventory of personally vetted cars for sale in Nairobi.",
  },
};

export default async function CarsPage({
  searchParams,
}: {
  searchParams: Promise<{ body_type?: string; sort?: string; make?: string; page?: string }>;
}) {
  const { body_type, sort, make, page } = await searchParams;

  const currentPage = Math.max(1, parseInt(page ?? "1", 10));
  const PAGE_SIZE = 12;
  const offset = (currentPage - 1) * PAGE_SIZE;

  // Single query for cars with count
  let query = supabaseAdmin
    .from("cars")
    .select("*", { count: "exact" })
    .eq("status", "published");

  if (body_type) query = query.eq("body_type", body_type);
  if (make) query = query.eq("make", make);
  if (sort === "price_asc") query = query.order("price", { ascending: true });
  else if (sort === "price_desc") query = query.order("price", { ascending: false });
  else query = query.order("created_at", { ascending: false });

  query = query.range(offset, offset + PAGE_SIZE - 1);

  const { data: cars, count } = await query;

  // Separate lightweight query for filter options (make + body_type only)
  const { data: allCars } = await supabaseAdmin
    .from("cars")
    .select("make, body_type")
    .eq("status", "published");

  const makes: string[] = [...new Set(
    (allCars ?? []).map((c: Car) => c.make).filter(Boolean) as string[]
  )].sort();

  const bodyTypes: string[] = [...new Set(
    (allCars ?? []).map((c: Car) => c.body_type).filter(Boolean) as string[]
  )].sort();

  const totalCount = count ?? 0;
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  const buildHref = (p: number) => {
    const params = new URLSearchParams();
    if (make) params.set("make", make);
    if (body_type) params.set("body_type", body_type);
    if (sort) params.set("sort", sort);
    if (p > 1) params.set("page", String(p));
    const qs = params.toString();
    return `/cars${qs ? `?${qs}` : ""}`;
  };

  return (
    <>
      <Navbar />
      <main className="flex-1">

        {/* HEADER */}
        <section className="relative bg-navy-dark pt-36 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-navy to-[#0a1628]" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-4">Our Inventory</p>
            <h1 className="font-display text-6xl sm:text-7xl text-white tracking-wide mb-4">BROWSE CARS</h1>
            <p className="text-silver-light text-lg max-w-lg">
              {totalCount} vehicle{totalCount !== 1 ? "s" : ""} available. Every one personally vetted by Sultan.
            </p>
          </div>
        </section>

        {/* GRID */}
        <section className="py-12 bg-gray-50 min-h-[60vh]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Suspense>
              <CarsFilters
                makes={makes}
                bodyTypes={bodyTypes}
                activeMake={make}
                activeBodyType={body_type}
                activeSort={sort}
              />
            </Suspense>

            {totalCount > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                {(cars as Car[]).map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24">
                <p className="text-gray-400 text-lg mb-4">No cars match the selected filters.</p>
                <Link href="/cars" className="text-gold font-semibold hover:underline">
                  Clear filters
                </Link>
              </div>
            )}

            <Pagination page={currentPage} totalPages={totalPages} buildHref={buildHref} />
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
