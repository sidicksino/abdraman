import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans", // Use default class bind variables or direct bind
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdraman Ibrahim Nassour — Software Engineer",
  description: "Professional Software Engineer specializing in high-performance mobile applications and scalable backend systems.",
  keywords: ["Software Engineer", "React Native", "Node.js", "MongoDB", "MySQL", "Mobile App Development", "Backend Architecture", "Abdraman Ibrahim Nassour"],
  authors: [{ name: "Abdraman Ibrahim Nassour" }],
  openGraph: {
    title: "Abdraman Ibrahim Nassour — Software Engineer",
    description: "Building reliable digital products with React Native, Node.js, and modern databases.",
    url: "https://abdraman.dev",
    siteName: "Abdraman Ibrahim Nassour Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Abdraman Ibrahim Nassour Portfolio Website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdraman Ibrahim Nassour — Software Engineer",
    description: "Professional Software Engineer building mobile apps and APIs.",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#3b82f6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-void text-text-primary selection:bg-accent-500/30 selection:text-accent-50 font-sans">
        {/* Subtle global textures */}
        <div className="noise-overlay absolute inset-0 z-50 pointer-events-none" />
        {children}
      </body>
    </html>
  );
}
