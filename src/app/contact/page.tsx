import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "./ContactForm";
import { WA_NUMBER, PHONE_TEL, PHONE_DISPLAY } from "@/lib/constants";
import {
  LocationIcon,
  PhoneIcon,
  EmailIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";

const whatsappMessage = encodeURIComponent(
  "Hi Sultan Autohub, I'd like to get in touch with your team."
);

const contactInfo = [
  {
    icon: <LocationIcon className="w-6 h-6" />,
    label: "Visit Us",
    value: "Landphil Arcade, Ridgeways\nKiambu Road, Nairobi, Kenya",
    link: "https://maps.google.com/?q=Landphil+Arcade+Ridgeways+Kiambu+Road+Nairobi",
    linkLabel: "Get Directions",
  },
  {
    icon: <PhoneIcon className="w-6 h-6" />,
    label: "Call Us",
    value: PHONE_DISPLAY,
    link: `tel:${PHONE_TEL}`,
    linkLabel: "Call Now",
  },
  {
    icon: <EmailIcon className="w-6 h-6" />,
    label: "Email Us",
    value: "sultanautohubke@gmail.com",
    link: "mailto:sultanautohubke@gmail.com",
    linkLabel: "Send Email",
  },
  {
    icon: <WhatsAppIcon className="w-6 h-6" />,
    label: "WhatsApp",
    value: "+254 702 235 519",
    link: `https://wa.me/${WA_NUMBER}?text=${whatsappMessage}`,
    linkLabel: "Chat on WhatsApp",
  },
];

const hours = [
  { day: "Monday - Friday", time: "8:00 AM - 6:00 PM" },
  { day: "Saturday", time: "9:00 AM - 5:00 PM" },
  { day: "Sunday", time: "By Appointment" },
];

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with Sultan Autohub. Visit us at Landphil Arcade, Ridgeways, Nairobi, or reach us on WhatsApp, phone, or email.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1">

        {/* PAGE HEADER */}
        <section className="relative bg-navy-dark pt-36 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-navy to-[#0a1628]" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-4">Get In Touch</p>
            <h1 className="font-display text-6xl sm:text-7xl text-white tracking-wide mb-4">CONTACT US</h1>
            <p className="text-silver-light text-lg max-w-lg">
              Have a question about a car, financing, or just want to visit? We are here for you.
            </p>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

              {/* LEFT: Contact info + hours */}
              <div className="space-y-10">

                {/* Contact cards */}
                <div>
                  <h2 className="font-display text-3xl text-navy tracking-wide mb-6">REACH US DIRECTLY</h2>
                  <div className="space-y-4">
                    {contactInfo.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-start gap-5 p-5 border border-gray-100 rounded-2xl hover:border-gold/40 hover:shadow-md transition-all duration-200 group"
                      >
                        <div className="w-12 h-12 bg-navy/5 rounded-xl flex items-center justify-center text-navy group-hover:bg-gold group-hover:text-navy transition-all duration-200 shrink-0">
                          {item.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-gold tracking-widest uppercase mb-1">{item.label}</p>
                          <p className="text-navy font-medium text-sm whitespace-pre-line leading-relaxed mb-2">
                            {item.value}
                          </p>
                          <a
                            href={item.link}
                            target={item.link.startsWith("http") ? "_blank" : undefined}
                            rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="text-xs font-semibold text-gold hover:text-gold-dark transition-colors"
                          >
                            {item.linkLabel} →
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Business hours */}
                <div className="bg-navy rounded-2xl p-8">
                  <h3 className="font-display text-2xl text-white tracking-wide mb-6">BUSINESS HOURS</h3>
                  <ul className="space-y-4">
                    {hours.map((h) => (
                      <li key={h.day} className="flex items-center justify-between border-b border-navy-light pb-4 last:border-0 last:pb-0">
                        <span className="text-silver text-sm">{h.day}</span>
                        <span className="text-white font-semibold text-sm">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/${WA_NUMBER}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-gold text-navy font-bold px-6 py-3.5 rounded-xl hover:bg-gold-light transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    Chat with Us on WhatsApp
                  </a>
                </div>

                {/* Social */}
                <div>
                  <h3 className="font-display text-2xl text-navy tracking-wide mb-4">FOLLOW US</h3>
                  <p className="text-gray-500 text-sm mb-4">Find us on all major platforms as <strong className="text-navy">@sultanautohub</strong></p>
                  <div className="flex gap-3">
                    {[
                      { label: "Instagram", href: "https://instagram.com/sultanautohub" },
                      { label: "TikTok", href: "https://tiktok.com/@sultanautohub" },
                      { label: "Facebook", href: "https://facebook.com/sultanautohub" },
                      { label: "X", href: "https://x.com/sultanautohub" },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-navy hover:border-gold hover:text-gold transition-colors"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>

              </div>

              {/* RIGHT: Contact form */}
              <div>
                <h2 className="font-display text-3xl text-navy tracking-wide mb-2">SEND US A MESSAGE</h2>
                <p className="text-gray-500 text-sm mb-8">Fill in the form and we will get back to you within a few hours.</p>
                <ContactForm />
              </div>

            </div>
          </div>
        </section>

        {/* MAP SECTION */}
        <section className="relative h-[480px] overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7460637373!2d36.8250!3d-1.2200!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f3f7b0f2e3e3b%3A0x0!2sLandphil%20Arcade%2C%20Ridgeways%2C%20Kiambu%20Rd%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1700000000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Sultan Autohub Location"
            className="absolute inset-0 w-full h-full"
          />
          {/* Overlay card on the map */}
          <div className="absolute bottom-6 left-6 bg-white rounded-2xl shadow-xl p-5 max-w-xs z-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center shrink-0">
                <LocationIcon className="w-5 h-5 text-navy" />
              </div>
              <div>
                <p className="font-bold text-navy text-sm">Sultan Autohub</p>
                <p className="text-gray-500 text-xs">Ridgeways, Nairobi</p>
              </div>
            </div>
            <p className="text-gray-500 text-xs mb-3">Landphil Arcade, Kiambu Road, Nairobi, Kenya</p>
            <a
              href="https://maps.google.com/?q=Landphil+Arcade+Ridgeways+Kiambu+Road+Nairobi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:text-gold-dark transition-colors"
            >
              Open in Google Maps
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
