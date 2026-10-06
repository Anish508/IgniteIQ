import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import JSONLD from "@/components/JSONLD";
import { businessData } from "@/lib/businessData";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${businessData.name} | Derebail–Konchady, Mangaluru`,
    template: `%s | ${businessData.name}`,
  },
  description: `${businessData.about.summary} Concept-based learning, small batches, and personal attention for school and board exam preparation in Mangaluru.`,
  keywords: [
    "IgniteIQ Coaching Centre",
    "IgniteIQ Derebail",
    "Coaching Centre in Konchady",
    "Coaching Classes Mangaluru",
    "Tuition Centre Derebail",
    "Board Exam Preparation Mangaluru",
    "School Academic Coaching",
    "Concept Based Learning",
  ],
  authors: [{ name: businessData.name }],
  icons: {
    icon: "/images/ignite_iq_logo.png",
    apple: "/images/ignite_iq_logo.png",
  },
  metadataBase: new URL("https://igniteiq.in"),
  alternates: {
    canonical: "https://igniteiq.in",
  },
  openGraph: {
    title: `${businessData.name} - Unlock Your Potential`,
    description: businessData.about.summary,
    url: "https://igniteiq.in",
    siteName: businessData.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/coaching_center.jpeg",
        width: 1200,
        height: 630,
        alt: "IgniteIQ Coaching Centre - Seetharama Complex, Derebail–Konchady, Mangaluru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${businessData.name} | Derebail–Konchady, Mangaluru`,
    description: businessData.about.summary,
    images: ["/images/coaching_center.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable}`}>
      <head>
        <JSONLD />
      </head>
      <body className="bg-surface text-on-surface font-sans antialiased min-h-screen flex flex-col justify-between">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
