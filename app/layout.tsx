import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookingModalProvider } from "@/components/ui/BookingModal";
import { ScrollReveals } from "@/components/ui/ScrollReveals";
import { MobileActionBar } from "@/components/ui/MobileActionBar";
import { SITE } from "@/lib/constants";

// Poppins carries the whole site: 300 for body copy, 600 for headings and
// buttons. One family, two weights — same as the reference design.
// 400 (regular) is unused — body text is 300, UI labels 500/600, and the
// standalone pages' small caps use 700. Fewer weights = less font payload.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name} ${SITE.tagline}`,
  },
  description: `Fast, reliable junk removal in ${SITE.city}. Furniture, appliances, cleanouts and more. Same-day service available.`,
  openGraph: {
    title: `${SITE.name} ${SITE.tagline}`,
    description: `Fast, reliable junk removal in ${SITE.city}.`,
    url: SITE.url,
    siteName: SITE.name,
    images: [
      {
        url: "/logos/JUNKDEPT-COLORED.png",
        width: 1200,
        height: 630,
        alt: "Junk Dept. Removal Services",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} ${SITE.tagline}`,
    description: `Fast, reliable junk removal in ${SITE.city}.`,
    images: ["/logos/JUNKDEPT-COLORED.png"],
  },
  // Icons auto-wired from app/icon.png + app/apple-icon.png (Next file convention).
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-screen flex flex-col bg-white text-jd-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only fixed top-2 left-2 z-[200] btn-primary text-xs"
        >
          Skip to content
        </a>
        <BookingModalProvider>
          <ScrollReveals />
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileActionBar />
        </BookingModalProvider>
      </body>
    </html>
  );
}
