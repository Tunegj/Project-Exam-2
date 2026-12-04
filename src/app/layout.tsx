import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { AuthProvider } from "@/context/AuthContext";
import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "react-day-picker/style.css";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://holidaze-tone.vercel.app"),
  title: {
    default: "Holidaze",
    template: "%s | Holidaze",
  },
  description: "Find and book unique stays across Norway and beyond",
  openGraph: {
    siteName: "Holidaze",
    type: "website",
    images: ["/images/hero.jpg"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

/**
 * Root layout: wraps every page with fonts, auth state, header and footer.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSerif.variable} h-full antialiased`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="bg-navy sr-only z-50 rounded-lg px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <AuthProvider>
          <Header />
          <main id="main" className="mx-auto w-full max-w-7xl flex-1 p-4">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
