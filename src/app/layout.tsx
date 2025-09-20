import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Moving Bharat - B2B Logistics Marketplace",
  description: "Connect shippers with logistics providers via simple load listings and WhatsApp. Fast Forward India's logistics sector.",
  keywords: ["logistics", "marketplace", "B2B", "shippers", "providers", "cargo", "transport", "India"],
  authors: [{ name: "Moving Bharat Team" }],
  creator: "Moving Bharat",
  publisher: "Moving Bharat",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://moving-bharat.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Moving Bharat - B2B Logistics Marketplace",
    description: "Connect shippers with logistics providers via simple load listings and WhatsApp",
    url: "https://moving-bharat.vercel.app",
    siteName: "Moving Bharat",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moving Bharat - B2B Logistics Marketplace",
    description: "Connect shippers with logistics providers via simple load listings and WhatsApp",
    creator: "@movingbharat",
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
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#FF6600",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Moving Bharat" />
      </head>
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
