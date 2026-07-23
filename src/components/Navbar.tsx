"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Cars", href: "/cars" },
  { label: "Financing", href: "/financing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/logo.jpeg"
              alt="Sultan Autohub"
              width={52}
              height={52}
              className="rounded-full object-cover border-2 border-gold"
            />
            <div className="leading-tight">
              <span className="block font-display text-2xl text-white tracking-widest">SULTAN</span>
              <span className="block text-gold text-xs font-semibold tracking-[0.2em] uppercase -mt-1">Autohub</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-silver-light text-sm font-medium hover:text-gold transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="/financing"
              className="hidden sm:inline-flex items-center px-5 py-2.5 bg-gold text-navy text-sm font-bold rounded-lg hover:bg-gold-light transition-colors duration-200"
            >
              Get Financing
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 text-silver-light hover:text-gold"
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-navy-dark border-t border-navy-light">
          <div className="px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 px-4 text-silver-light font-medium hover:text-gold hover:bg-navy-light rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/financing"
              onClick={() => setMenuOpen(false)}
              className="mt-3 py-3 text-center bg-gold text-navy font-bold rounded-lg hover:bg-gold-light transition-colors"
            >
              Get Financing
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
