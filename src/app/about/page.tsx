import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WA_NUMBER, PHONE_TEL, PHONE_DISPLAY } from "@/lib/constants";
import {
  ShieldIcon,
  FinanceIcon,
  LocationIcon,
  PhoneIcon,
  EmailIcon,
  ArrowRightIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";

const whatsappMessage = encodeURIComponent(
  "Hi Sultan Autohub, I'd like to learn more about your services."
);

const values = [
  {
    title: "People First, Always",
    desc: "We take the time to understand what you actually need — your budget, your lifestyle, your priorities. You are not just a sale to us.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Honest, Straight Talk",
    desc: "No inflated prices. No hidden fees. No pressure tactics. We tell you exactly what you are getting and exactly what it costs.",
    icon: <ShieldIcon className="w-6 h-6" />,
  },
  {
    title: "Quality You Can Trust",
    desc: "Every car we sell has been personally assessed. We only put our name on vehicles we would be comfortable putting our own family in.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
  {
    title: "Affordable Without Compromise",
    desc: "We believe a good car should not be out of reach. We source vehicles that offer real value, so you drive away feeling great about your decision.",
    icon: <FinanceIcon className="w-6 h-6" />,
  },
];

const stats = [
  { value: "2026", label: "Established" },
  { value: "100%", label: "Personally Vetted Cars" },
  { value: "Any", label: "Make or Model" },
  { value: "1", label: "Standard: Excellence" },
];

export const metadata = {
  title: "About Us",
  description: "Learn about Sultan Autohub — a personal brand built on one standard: only deal in what is genuinely worth dealing in. Based in Ridgeways, Nairobi.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1">

        {/* PAGE HEADER */}
        <section className="relative bg-navy-dark pt-36 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-navy to-[#0a1628]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-4">Who We Are</p>
            <h1 className="font-display text-6xl sm:text-7xl text-white tracking-wide mb-4">ABOUT US</h1>
            <p className="text-silver-light text-lg max-w-lg">
              A small team with a big heart, built on a genuine love for cars and a commitment to the people who drive them.
            </p>
          </div>
        </section>

        {/* SULTAN'S STORY */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

              {/* Logo / image */}
              <div className="flex justify-center lg:justify-start order-2 lg:order-1">
                <div className="relative">
                  <div className="absolute -inset-6 bg-gradient-to-br from-gold/15 via-gold/5 to-transparent rounded-full blur-3xl" />
                  <Image
                    src="/logo.jpeg"
                    alt="Sultan Autohub"
                    width={380}
                    height={380}
                    className="relative rounded-full object-cover border-4 border-gold shadow-2xl shadow-gold/20"
                  />
                </div>
              </div>

              {/* Story */}
              <div className="order-1 lg:order-2">
                <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-4">The Story</p>
                <h2 className="font-display text-5xl text-navy tracking-wide leading-tight mb-8">
                  BUILT ON A GENUINE
                  <br />LOVE FOR CARS.
                </h2>
                <div className="space-y-5 text-gray-600 leading-relaxed">
                  <p>
                    Sultan has always had a thing for cars. Not just the look of them, or the status they carry, but what they actually mean to people. A car is freedom. It is a school run, a new job, a business that finally gets moving. He understood that early on, and it shaped everything about how Sultan Autohub operates.
                  </p>
                  <p>
                    What started as a passion became a purpose. Sultan set out to build a dealership that felt different from the ones he had seen — one where the customer is not a number, where the price is honest, and where the car you drive away in is one you can genuinely be proud of.
                  </p>
                  <p>
                    Launched in 2026 from Landphil Arcade, Ridgeways, Sultan Autohub is still young, but it is already built on something solid: real relationships, real value, and a personal standard that does not bend.
                  </p>
                  <p className="font-medium text-navy">
                    Every car on our lot has passed Sultan&apos;s personal assessment. If he would not recommend it to a friend, it does not make the cut.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="py-16 bg-gray-50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-display text-5xl text-gold tracking-wide mb-2">{s.value}</p>
                  <p className="text-navy text-sm font-semibold">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW WE WORK */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-14">
                <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-3">The Way We Work</p>
                <h2 className="font-display text-5xl sm:text-6xl text-navy tracking-wide">
                  INTIMATE.
                  <br />PERSONAL.
                  <br />YOURS.
                </h2>
              </div>
              <div className="space-y-6 text-gray-600 leading-relaxed text-center">
                <p className="text-lg">
                  We are not a large showroom with a sales floor full of strangers in suits. We are a tight-knit team that genuinely cares about the people we work with.
                </p>
                <p>
                  When you come to Sultan Autohub, you are not handed off between departments or made to sit through a script. You speak directly to someone who knows every car on the lot, who understands your needs, and who will take the time to get it right.
                </p>
                <p>
                  We keep our inventory focused so we can stand behind every single vehicle. We offer financing options that are tailored to your situation, not a one-size-fits-all package. And when you drive away, we want you to feel like you made the right call, not just a quick transaction.
                </p>
                <p className="font-medium text-navy text-lg">
                  That personal touch is not a marketing line. It is the only way we know how to do this.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="py-24 bg-navy">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-3">What We Stand For</p>
              <h2 className="font-display text-5xl sm:text-6xl text-white tracking-wide">OUR VALUES</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="flex gap-5 bg-navy-light/40 border border-navy-light rounded-2xl p-7 hover:border-gold/40 transition-colors duration-300"
                >
                  <div className="w-12 h-12 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center text-gold shrink-0 mt-0.5">
                    {v.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-base mb-2">{v.title}</h3>
                    <p className="text-silver text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LOCATION SECTION */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-4">Find Us</p>
                <h2 className="font-display text-5xl text-navy tracking-wide leading-tight mb-6">
                  COME SEE US
                  <br />IN RIDGEWAYS.
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
                  <p>
                    We are based at Landphil Arcade on Kiambu Road, Ridgeways. It is a real place with real people — come in, browse the cars, ask all the questions you need, and leave without any obligation.
                  </p>
                  <p>
                    No appointment necessary. If you want to be sure we are around, a quick WhatsApp message is always the fastest way to reach us.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-sm">
                    <LocationIcon className="w-5 h-5 text-gold mt-0.5 shrink-0" />
                    <span className="text-navy font-medium">Landphil Arcade, Ridgeways, Kiambu Road, Nairobi, Kenya</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <PhoneIcon className="w-5 h-5 text-gold shrink-0" />
                    <a href={`tel:${PHONE_TEL}`} className="text-navy font-medium hover:text-gold transition-colors">{PHONE_DISPLAY}</a>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <EmailIcon className="w-5 h-5 text-gold shrink-0" />
                    <a href="mailto:sultanautohubke@gmail.com" className="text-navy font-medium hover:text-gold transition-colors">sultanautohubke@gmail.com</a>
                  </div>
                </div>
              </div>

              {/* CTA card */}
              <div className="bg-gradient-to-br from-navy-dark to-navy rounded-2xl p-10 text-center">
                <h3 className="font-display text-4xl text-white tracking-wide mb-3">READY TO FIND YOUR CAR?</h3>
                <p className="text-silver text-sm leading-relaxed mb-8">
                  Browse our current inventory, enquire about financing, or simply come in for a chat. We are here.
                </p>
                <div className="flex flex-col gap-3">
                  <Link
                    href="/cars"
                    className="inline-flex items-center justify-center gap-2 bg-gold text-navy font-bold py-3.5 rounded-xl hover:bg-gold-light transition-colors"
                  >
                    Browse Cars
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                  <a
                    href={`https://wa.me/${WA_NUMBER}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border-2 border-silver/30 text-white font-semibold py-3.5 rounded-xl hover:border-gold hover:text-gold transition-all"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    WhatsApp Us
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 border-2 border-silver/30 text-white font-semibold py-3.5 rounded-xl hover:border-gold hover:text-gold transition-all"
                  >
                    Contact Page
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
