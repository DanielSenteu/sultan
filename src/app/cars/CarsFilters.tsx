"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

type Props = {
  makes: string[];
  bodyTypes: string[];
  activeMake?: string;
  activeBodyType?: string;
  activeSort?: string;
};

export default function CarsFilters({
  makes,
  bodyTypes,
  activeMake,
  activeBodyType,
  activeSort,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const update = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`/cars?${params.toString()}`);
    },
    [router, searchParams]
  );

  const clearAll = () => router.push("/cars");

  const hasFilters = activeMake || activeBodyType || activeSort;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-wrap gap-4 items-center">

      {/* Make filter */}
      {makes.length > 1 && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Make</span>
          <div className="flex gap-1.5 flex-wrap">
            {makes.map((m) => (
              <button
                key={m}
                onClick={() => update("make", activeMake === m ? null : m)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                  activeMake === m
                    ? "bg-navy text-white border-navy"
                    : "border-gray-200 text-gray-600 hover:border-navy hover:text-navy"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Divider */}
      {makes.length > 1 && bodyTypes.length > 1 && (
        <div className="w-px h-6 bg-gray-200 hidden sm:block" />
      )}

      {/* Body type filter */}
      {bodyTypes.length > 1 && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Type</span>
          <div className="flex gap-1.5 flex-wrap">
            {bodyTypes.map((bt) => (
              <button
                key={bt}
                onClick={() => update("body_type", activeBodyType === bt ? null : bt)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                  activeBodyType === bt
                    ? "bg-navy text-white border-navy"
                    : "border-gray-200 text-gray-600 hover:border-navy hover:text-navy"
                }`}
              >
                {bt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sort */}
      <div className="flex items-center gap-2 ml-auto">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Sort</span>
        <select
          value={activeSort ?? ""}
          onChange={(e) => update("sort", e.target.value || null)}
          className="text-xs font-semibold border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 hover:border-navy focus:outline-none focus:border-navy transition-colors cursor-pointer"
        >
          <option value="">Latest first</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {/* Clear */}
      {hasFilters && (
        <button
          onClick={clearAll}
          className="text-xs font-semibold text-gold hover:text-gold-dark transition-colors underline underline-offset-2"
        >
          Clear all
        </button>
      )}
    </div>
  );
}
