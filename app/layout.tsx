import type { Metadata, Viewport } from "next";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow-condensed/700-italic.css";
import "@fontsource/barlow-condensed/800-italic.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DemoBanner from "@/components/DemoBanner";

const description =
  "Soccer boots that fit from day one. We 3D-scan your feet, match you to the boot and width that fit, then customize it by hand. Serving New England, New York and New Jersey.";

export const metadata: Metadata = {
  metadataBase: new URL("https://cleated.vercel.app"),
  applicationName: "Cleated New England",
  title: {
    default: "Cleated New England | Custom soccer cleats",
    template: "%s | Cleated New England",
  },
  description,
  keywords: ["custom soccer cleats", "custom football boots", "painted cleats", "team cleats", "New England soccer"],
  openGraph: {
    type: "website",
    siteName: "Cleated New England",
    title: "Cleated New England | Custom soccer cleats",
    description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cleated New England | Custom soccer cleats",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#10264A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <DemoBanner />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
