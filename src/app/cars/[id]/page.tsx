import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabase/server";
import { formatPrice, formatMileage } from "@/lib/format";
import type { Car } from "@/lib/supabase/types";
import ImageGallery from "./ImageGallery";
import { WA_NUMBER, PHONE_TEL, PHONE_DISPLAY } from "@/lib/constants";
import {
  ShieldIcon,
  WhatsAppIcon,
  PhoneIcon,
  ArrowLeftIcon,
} from "@/components/ui/Icons";

type Spec = { label: string; value: string };

function buildSpecs(car: Car): Spec[] {
  const specs: Spec[] = [];
  if (car.year)         specs.push({ label: "Year", value: String(car.year) });
  if (car.mileage)      specs.push({ label: "Mileage", value: formatMileage(car.mileage) });
  if (car.engine_size)  specs.push({ label: "Engine", value: car.engine_size });
  if (car.transmission) specs.push({ label: "Transmission", value: car.transmission });
  if (car.fuel_type)    specs.push({ label: "Fuel Type", value: car.fuel_type });
  if (car.drive_type)   specs.push({ label: "Drive", value: car.drive_type });
  if (car.body_type)    specs.push({ label: "Body Type", value: car.body_type });
  if (car.color)        specs.push({ label: "Color", value: car.color });
  if (car.seats)        specs.push({ label: "Seats", value: String(car.seats) });
  if (car.condition)    specs.push({ label: "Condition", value: car.condition });
  if (car.registration) specs.push({ label: "Registration", value: car.registration });
  return specs;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const { data: car } = await supabaseAdmin
    .from("cars")
    .select("title, description, price, images, status")
    .eq("id", id)
    .single();

  if (!car) return { title: "Car Not Found" };

  const image = car.images?.[0];
  return {
    title: car.title,
    description: car.description ?? `${car.title} for sale at Sultan Autohub, Nairobi.`,
    openGraph: {
      title: car.title,
      description: car.description ?? `${car.title} for sale at Sultan Autohub, Nairobi.`,
      images: image ? [{ url: image, alt: car.title }] : [],
    },
  };
}

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: car, error } = await supabaseAdmin
    .from("cars")
    .select("*")
    .eq("id", id)
    .eq("status", "published")
    .single();

  if (error || !car) notFound();

  const c = car as Car;
  const specs = buildSpecs(c);

  const waMsg = encodeURIComponent(
    `Hi Sultan Autohub, I'm interested in the ${c.title} (${formatPrice(c.price)}). Is it still available?`
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: c.title,
            description: c.description ?? undefined,
            image: c.images,
            offers: {
              "@type": "Offer",
              priceCurrency: "KES",
              price: c.price,
              availability:
                c.status === "sold"
                  ? "https://schema.org/SoldOut"
                  : "https://schema.org/InStock",
              seller: {
                "@type": "Organization",
                name: "Sultan Autohub",
              },
            },
          }),
        }}
      />
      <Navbar />
      <main className="flex-1 bg-gray-50">

        {/* BREADCRUMB */}
        <div className="bg-navy-dark pt-24 pb-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-sm text-silver">
              <Link href="/" className="hover:text-gold transition-colors">Home</Link>
              <span>/</span>
              <Link href="/cars" className="hover:text-gold transition-colors">Cars</Link>
              <span>/</span>
              <span className="text-white">{c.title}</span>
            </nav>
          </div>
        </div>

        {/* MAIN */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* LEFT: Gallery */}
            <div>
              <ImageGallery images={c.images} title={c.title} />
            </div>

            {/* RIGHT: Info */}
            <div className="flex flex-col">

              {/* Status */}
              <div className="mb-3">
                <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                  c.status === "sold"
                    ? "bg-red-100 text-red-700"
                    : "bg-green-100 text-green-700"
                }`}>
                  {c.status === "sold" ? "Sold" : "Available"}
                </span>
              </div>

              {/* Title + price */}
              <h1 className="font-display text-4xl sm:text-5xl text-navy tracking-wide leading-tight mb-2">
                {c.title.toUpperCase()}
              </h1>
              <p className="font-display text-4xl text-gold tracking-wide mb-6">
                {formatPrice(c.price)}
              </p>

              {/* Financing badge */}
              {c.financing_available && (
                <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 text-gold text-xs font-bold px-4 py-2 rounded-full mb-6 self-start">
                  <ShieldIcon className="w-3.5 h-3.5" />
                  Financing Available
                </div>
              )}

              {/* Specs grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {specs.map(({ label, value }) => (
                  <div key={label} className="bg-white rounded-xl p-4 border border-gray-100">
                    <p className="text-xs font-bold text-gold uppercase tracking-widest mb-1">{label}</p>
                    <p className="text-navy font-semibold text-sm">{value}</p>
                  </div>
                ))}
              </div>

              {/* Description */}
              {c.description && (
                <div className="mb-8">
                  <h2 className="font-display text-xl text-navy tracking-wide mb-3">FEATURES & NOTES</h2>
                  <p className="text-gray-600 leading-relaxed text-sm">{c.description}</p>
                </div>
              )}

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=${waMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-gold text-navy font-bold px-6 py-4 rounded-xl hover:bg-gold-light transition-colors shadow-lg shadow-gold/20 text-sm"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  Enquire on WhatsApp
                </a>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 border-2 border-navy text-navy font-bold px-6 py-4 rounded-xl hover:bg-navy hover:text-white transition-all text-sm"
                >
                  <PhoneIcon className="w-5 h-5" />
                  Call {PHONE_DISPLAY}
                </a>
              </div>

              {/* Back link */}
              <Link
                href="/cars"
                className="mt-6 inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-navy transition-colors self-start"
              >
                <ArrowLeftIcon className="w-4 h-4" />
                Back to all cars
              </Link>

            </div>
          </div>
        </div>

      </main>
      <Footer />
    </>
  );
}
