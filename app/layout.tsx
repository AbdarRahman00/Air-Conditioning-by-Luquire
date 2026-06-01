import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/components/context/BookingContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BookServiceModal from "@/components/ui/BookServiceModal";
import ExitIntentPopup from "@/components/ui/ExitIntentPopup";
import FloatingCTA from "@/components/ui/FloatingCTA";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Air Conditioning by Luquire | HVAC & Plumbing Montgomery AL",
  description: "Serving Montgomery since 1983. Premium AC repair, heating maintenance, plumbing, and commercial cooling installations throughout Prattville, Pike Road, and the River Region. Call (334) 264-9666 today!",
  keywords: ["HVAC Montgomery AL", "AC Repair Montgomery AL", "Air Conditioning Montgomery AL", "Plumber Montgomery AL", "Heating Repair Montgomery AL"],
  metadataBase: new URL("https://www.acbyluquire.com"),
  openGraph: {
    title: "Air Conditioning by Luquire | HVAC & Plumbing Montgomery AL",
    description: "Honest service, fast responses, and Carrier premium equipment expertise. Montgomery's trusted home comfort crew since 1983.",
    url: "https://www.acbyluquire.com",
    siteName: "Air Conditioning by Luquire",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Air Conditioning by Luquire | HVAC & Plumbing Montgomery AL",
    description: "Fast responses and Carrier premium equipment expertise. Montgomery's trusted HVAC & plumbing experts since 1983.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background-custom text-dark">
        <BookingProvider>
          {/* Header Navigation */}
          <Header />
          
          {/* Main Content Area */}
          <main className="flex-grow">{children}</main>
          
          {/* Footer Navigation */}
          <Footer />

          {/* Global Conversion Component Hooks */}
          <BookServiceModal />
          <ExitIntentPopup />
          <FloatingCTA />
        </BookingProvider>
      </body>
    </html>
  );
}
