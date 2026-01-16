import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ConvexClientProvider } from "@/components/providers/convex-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "SK Confectionery | Custom Cakes & Desserts in Brampton",
    template: "%s | SK Confectionery",
  },
  description:
    "SK Confectionery creates stunning custom wedding cakes, celebration cakes, and dessert tables in Brampton, Ontario. Order online or inquire about custom designs.",
  keywords: [
    "custom cakes Brampton",
    "wedding cakes Ontario",
    "celebration cakes",
    "dessert table",
    "SK Confectionery",
    "bakery Brampton",
  ],
  authors: [{ name: "SK Confectionery" }],
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: "SK Confectionery",
    title: "SK Confectionery | Custom Cakes & Desserts in Brampton",
    description:
      "Creating memorable moments with custom cakes and desserts in Brampton, Ontario.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} antialiased`}
      >
        <ConvexClientProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </ConvexClientProvider>
      </body>
    </html>
  );
}
