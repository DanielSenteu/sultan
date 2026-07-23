import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sultanautohub.com"),
  title: {
    default: "Sultan Autohub — Quality Cars & Financing in Nairobi",
    template: "%s | Sultan Autohub",
  },
  description: "Personally vetted cars for sale in Nairobi. Flexible financing available. Visit us at Landphil Arcade, Ridgeways, Kiambu Road.",
  openGraph: {
    type: "website",
    siteName: "Sultan Autohub",
    locale: "en_KE",
    images: [{ url: "/logo.jpeg", width: 400, height: 400, alt: "Sultan Autohub" }],
  },
  twitter: {
    card: "summary",
    title: "Sultan Autohub — Quality Cars in Nairobi",
    description: "Personally vetted cars. Flexible financing. Ridgeways, Nairobi.",
    images: ["/logo.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${bebasNeue.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
