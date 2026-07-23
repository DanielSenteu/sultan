import Image from "next/image";
import Link from "next/link";
import { WA_NUMBER, PHONE_TEL, PHONE_DISPLAY } from "@/lib/constants";
import {
  WhatsAppIcon,
  LocationIcon,
  PhoneIcon,
  EmailIcon,
} from "@/components/ui/Icons";

export default function Footer() {
  const whatsappMessage = encodeURIComponent("Hi Sultan Autohub, I'd like to know more about your cars and financing options.");

  return (
    <footer className="bg-navy-dark text-silver-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.jpeg"
                alt="Sultan Autohub"
                width={48}
                height={48}
                className="rounded-full object-cover border-2 border-gold"
              />
              <div>
                <span className="block font-display text-xl text-white tracking-widest">SULTAN</span>
                <span className="block text-gold text-xs font-semibold tracking-[0.2em] uppercase -mt-1">Autohub</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-silver max-w-xs">
              Quality vetted vehicles. Flexible financing. Your trusted automotive partner in Nairobi.
            </p>
            {/* Social */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-navy-light rounded-full flex items-center justify-center text-silver-light hover:text-gold hover:bg-navy transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/sultanautohub"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-navy-light rounded-full flex items-center justify-center text-silver-light hover:text-gold hover:bg-navy transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@sultanautohub"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-navy-light rounded-full flex items-center justify-center text-silver-light hover:text-gold hover:bg-navy transition-colors"
                aria-label="TikTok"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.73a8.27 8.27 0 004.84 1.55V6.84a4.85 4.85 0 01-1.07-.15z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Browse Cars", href: "/cars" },
                { label: "Get Financing", href: "/financing" },
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <LocationIcon className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <span>Landphil Arcade, Ridgeways<br />Kiambu Road, Nairobi</span>
              </li>
              <li className="flex items-center gap-2">
                <PhoneIcon className="w-4 h-4 text-gold shrink-0" />
                <a href={`tel:${PHONE_TEL}`} className="hover:text-gold transition-colors">{PHONE_DISPLAY}</a>
              </li>
              <li className="flex items-center gap-2">
                <EmailIcon className="w-4 h-4 text-gold shrink-0" />
                <a href="mailto:sultanautohubke@gmail.com" className="hover:text-gold transition-colors break-all">
                  sultanautohubke@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours / CTA */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Business Hours</h4>
            <ul className="space-y-2 text-sm mb-6">
              <li className="flex justify-between gap-4">
                <span>Mon – Fri</span>
                <span className="text-white">8:00 AM – 6:00 PM</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Saturday</span>
                <span className="text-white">9:00 AM – 5:00 PM</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Sunday</span>
                <span className="text-white">By Appointment</span>
              </li>
            </ul>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold text-navy text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-gold-light transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-silver">
          <span>© {new Date().getFullYear()} Sultan Autohub. All rights reserved.</span>
          <span className="text-silver">@sultanautohub · Nairobi, Kenya</span>
        </div>
      </div>
    </footer>
  );
}
