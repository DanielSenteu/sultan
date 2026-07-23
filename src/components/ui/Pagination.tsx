import Link from "next/link";

interface PaginationProps {
  page: number;
  totalPages: number;
  buildHref: (page: number) => string;
}

export default function Pagination({ page, totalPages, buildHref }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      {page > 1 && (
        <Link
          href={buildHref(page - 1)}
          className="px-4 py-2 rounded-xl border-2 border-gray-200 text-navy font-semibold text-sm hover:border-gold hover:text-gold transition-all"
        >
          ← Prev
        </Link>
      )}

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={buildHref(p)}
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all ${
            p === page
              ? "bg-gold text-navy shadow-lg shadow-gold/20"
              : "border-2 border-gray-200 text-navy hover:border-gold hover:text-gold"
          }`}
        >
          {p}
        </Link>
      ))}

      {page < totalPages && (
        <Link
          href={buildHref(page + 1)}
          className="px-4 py-2 rounded-xl border-2 border-gray-200 text-navy font-semibold text-sm hover:border-gold hover:text-gold transition-all"
        >
          Next →
        </Link>
      )}
    </div>
  );
}
