import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CheckoutSuccessBanner } from "@/components/CheckoutSuccessBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Danny Torres works embedded with a small number of businesses, building sales and operations systems. Core Deployment is $3,000/month. Fractional Revenue Architect is $7,500/month. Both are by application.";

export const metadata: Metadata = {
  metadataBase: new URL("https://hmu.ai"),
  title: {
    default: "hmu.ai | Automate, streamline, and strategize",
    template: "%s | hmu.ai",
  },
  description,
  openGraph: {
    title: "hmu.ai | Automate, streamline, and strategize",
    description,
    url: "https://hmu.ai",
    siteName: "hmu.ai",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "hmu.ai | Automate, streamline, and strategize",
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-J3J9NEEZBJ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-J3J9NEEZBJ');
          `}
        </Script>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col bg-black pt-20 text-white antialiased`}>
        <Navbar />
        <Suspense fallback={null}>
          <CheckoutSuccessBanner />
        </Suspense>
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
