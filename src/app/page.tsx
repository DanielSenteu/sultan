import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabaseAdmin } from "@/lib/supabase/server";
import { formatPrice } from "@/lib/format";
import type { Car } from "@/lib/supabase/types";
import { WA_NUMBER, PHONE_TEL, PHONE_DISPLAY } from "@/lib/constants";
import {
  CarIcon,
  FinanceIcon,
  ShieldIcon,
  LocationIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  WhatsAppIcon,
  PhoneIcon,
} from "@/components/ui/Icons";

const pillars = [
  {
    icon: <CarIcon className="w-8 h-8" />,
    title: "Car Sales",
    description:
      "Every vehicle in our inventory is personally vetted. Any make, any model. If it meets our standard, it earns a spot on the lot.",
    cta: "Browse Cars",
    href: "/cars",
  },
  {
    icon: <FinanceIcon className="w-8 h-8" />,
    title: "Flexible Financing",
    description:
      "We work with buyers at every credit level to make vehicle ownership possible. Transparent terms, no unnecessary complications.",
    cta: "Get Financed",
    href: "/financing",
  },
];

const whyUs = [
  {
    title: "Personally Vetted Inventory",
    desc: "Sultan personally inspects every vehicle before it enters the lot. No surprises, no hidden issues.",
  },
  {
    title: "Any Make, Any Model",
    desc: "From daily commuters to rugged 4x4s. We deal in any vehicle type as long as it is worth your trust.",
  },
  {
    title: "Financing That Works for You",
    desc: "Credit situation not perfect? We structure deals that work across a range of financial backgrounds.",
  },
  {
    title: "Transparent Dealings",
    desc: "No pressure, no games. Straight talk about what you are buying, what you are paying, and what to expect.",
  },
  {
    title: "Based in Nairobi",
    desc: "Landphil Arcade, Ridgeways. Walk in, look around, ask questions. We are a real business with a real address.",
  },
  {
    title: "Value for Money",
    desc: "Every car in our inventory is acquired because it represents a genuinely good deal. You get more for your money.",
  },
];

const whatsappGeneral = encodeURIComponent(
  "Hi Sultan Autohub, I'd like to learn more about your cars and services."
);

export default async function HomePage() {
  const { data: featuredCars } = await supabaseAdmin
    .from("cars")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(3);

  const cars: Car[] = featuredCars ?? [];
  return (
    <>
      <Navbar />

      <main className="flex-1">

        {/* HERO */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-dark">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="https://jkjdksadooftrhzjpyxi.supabase.co/storage/v1/object/public/assets/hero-tunnel.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-navy-dark/75" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
            <h1 className="font-display text-[clamp(3rem,10vw,7rem)] leading-none text-white tracking-wide mb-6">
              DRIVE YOUR
              <br />
              <span className="text-gold">DREAM CAR</span>
            </h1>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/cars"
                className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-base px-8 py-4 rounded-xl hover:bg-gold-light transition-all duration-200 shadow-lg shadow-gold/20 hover:shadow-gold/40"
              >
                Browse Cars
                <ArrowRightIcon className="w-5 h-5" />
              </Link>
              <Link
                href="/financing"
                className="inline-flex items-center gap-2 border-2 border-silver/40 text-white font-semibold text-base px-8 py-4 rounded-xl hover:border-gold hover:text-gold transition-all duration-200"
              >
                Get Financing
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-silver">
              <div className="flex items-center gap-2">
                <ShieldIcon className="w-4 h-4 text-gold" />
                Personally Vetted Cars
              </div>
              <div className="flex items-center gap-2">
                <FinanceIcon className="w-4 h-4 text-gold" />
                Flexible Financing Options
              </div>
              <div className="flex items-center gap-2">
                <LocationIcon className="w-4 h-4 text-gold" />
                Ridgeways, Nairobi
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-silver/50 text-xs animate-bounce">
            <ChevronDownIcon className="w-5 h-5" />
          </div>
        </section>

        {/* PILLARS */}
        <section className="py-24 bg-white" id="services">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-3">What We Do</p>
              <h2 className="font-display text-5xl sm:text-6xl text-navy tracking-wide">
                HOW WE
                <br />
                SERVE YOU
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="group relative bg-white border border-gray-100 rounded-2xl p-8 hover:border-gold/40 hover:shadow-xl hover:shadow-gold/10 transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-navy/5 rounded-2xl flex items-center justify-center text-navy group-hover:bg-gold group-hover:text-navy transition-all duration-300 mb-6">
                    {p.icon}
                  </div>
                  <h3 className="text-navy font-bold text-xl mb-3">{p.title}</h3>
                  <p className="text-gray-500 leading-relaxed mb-6 text-sm">{p.description}</p>
                  <Link
                    href={p.href}
                    className="inline-flex items-center gap-1.5 text-gold font-semibold text-sm hover:gap-3 transition-all duration-200"
                  >
                    {p.cta}
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED CARS */}
        <section className="py-24 bg-gray-50" id="featured">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-14">
              <div>
                <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-3">Inventory</p>
                <h2 className="font-display text-5xl sm:text-6xl text-navy tracking-wide">FEATURED CARS</h2>
              </div>
              <Link
                href="/cars"
                className="hidden sm:inline-flex items-center gap-2 text-navy font-semibold text-sm border-b-2 border-gold pb-0.5 hover:text-gold transition-colors"
              >
                View All
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {cars.length > 0 ? cars.map((car) => {
                const firstImage = car.images?.[0];
                return (
                  <div
                    key={car.id}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:border-gold/30 transition-all duration-300 group"
                  >
                    <div className="relative h-52 bg-gradient-to-br from-navy/10 to-navy/20 overflow-hidden">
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
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="bg-green-50 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                          Available
                        </span>
                        {car.year && <span className="text-gray-400 text-xs">{car.year}</span>}
                      </div>
                      <h3 className="font-bold text-navy text-lg mb-1">{car.title}</h3>
                      <div className="flex items-center justify-between mt-4">
                        <span className="font-display text-2xl text-gold tracking-wide">{formatPrice(car.price)}</span>
                        <Link
                          href={`/cars/${car.id}`}
                          className="text-sm font-semibold text-navy group-hover:text-gold transition-colors"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              }) : (
                <div className="col-span-3 text-center py-16 text-gray-400">
                  <p>Cars are being added to inventory. Check back soon.</p>
                </div>
              )}
            </div>

            <div className="text-center mt-10 sm:hidden">
              <Link href="/cars" className="inline-flex items-center gap-2 text-navy font-semibold border-b-2 border-gold pb-0.5">
                View All Cars
              </Link>
            </div>
          </div>
        </section>

        {/* WHY SULTAN */}
        <section className="py-24 bg-navy" id="why">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-3">The Sultan Difference</p>
              <h2 className="font-display text-5xl sm:text-6xl text-white tracking-wide">
                WHY CHOOSE
                <br />
                SULTAN AUTOHUB
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyUs.map((item, i) => (
                <div
                  key={i}
                  className="bg-navy-light/50 border border-navy-light rounded-2xl p-7 hover:border-gold/40 transition-colors duration-300"
                >
                  <div className="w-8 h-0.5 bg-gold mb-5" />
                  <h3 className="text-white font-semibold text-base mb-2">{item.title}</h3>
                  <p className="text-silver text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT SULTAN */}
        <section className="py-24 bg-white" id="about">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="flex justify-center lg:justify-start">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-br from-gold/20 to-transparent rounded-full blur-2xl" />
                  <Image
                    src="/logo.jpeg"
                    alt="Sultan Autohub"
                    width={320}
                    height={320}
                    className="relative rounded-full object-cover border-4 border-gold shadow-2xl shadow-gold/20"
                  />
                </div>
              </div>
              <div>
                <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-4">About Sultan</p>
                <h2 className="font-display text-5xl text-navy tracking-wide leading-tight mb-6">
                  A PERSONAL BRAND.
                  <br />A PROVEN STANDARD.
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Sultan Autohub isn&apos;t just a dealership. It&apos;s a personal brand built on one man&apos;s
                    philosophy:{" "}
                    <strong className="text-navy">only deal in what&apos;s genuinely worth dealing in.</strong>
                  </p>
                  <p>
                    Whether it&apos;s a compact daily driver or a heavy-duty 4x4, every vehicle that enters the lot
                    has passed Sultan&apos;s personal vetting standard. No compromises on value.
                  </p>
                  <p>
                    Based at Landphil Arcade, Ridgeways on Kiambu Road, Nairobi. Come in, look around, and find
                    your next car with confidence.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={`https://wa.me/${WA_NUMBER}?text=${whatsappGeneral}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gold text-navy font-bold px-7 py-3.5 rounded-xl hover:bg-gold-light transition-colors shadow-lg shadow-gold/20"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    Chat on WhatsApp
                  </a>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 border-2 border-navy text-navy font-semibold px-7 py-3.5 rounded-xl hover:bg-navy hover:text-white transition-all"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="py-20 bg-gradient-to-br from-navy-dark to-navy relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="font-display text-5xl sm:text-6xl text-white tracking-wide mb-4">
              READY TO FIND
              <br />
              YOUR NEXT CAR?
            </h2>
            <p className="text-silver-light text-lg max-w-lg mx-auto mb-10">
              Come visit us at Ridgeways, chat on WhatsApp, or give us a call. We are here to make it happen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${whatsappGeneral}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gold text-navy font-bold text-base px-8 py-4 rounded-xl hover:bg-gold-light transition-colors shadow-lg shadow-gold/20"
              >
                <WhatsAppIcon className="w-5 h-5" />
                WhatsApp Us Now
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center justify-center gap-2 border-2 border-silver/40 text-white font-semibold text-base px-8 py-4 rounded-xl hover:border-gold hover:text-gold transition-all"
              >
                <PhoneIcon className="w-5 h-5" />
                {PHONE_DISPLAY}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border-2 border-silver/40 text-white font-semibold text-base px-8 py-4 rounded-xl hover:border-gold hover:text-gold transition-all"
              >
                Visit Us
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
