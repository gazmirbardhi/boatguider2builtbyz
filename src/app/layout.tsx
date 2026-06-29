import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { ThemeBootstrapScript } from "@/components/site/theme-bootstrap";
import { ThemeProvider } from "@/components/site/theme-provider";
import { CommandPaletteProvider } from "@/components/site/command-palette-provider";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { BackToTop } from "@/components/site/back-to-top";
import { CommandPalette } from "@/components/site/command-palette";
import { KeyboardShortcuts } from "@/components/site/keyboard-shortcuts";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

// NO `export const runtime` on the root layout (Cloudflare / Edge rule).

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.url),
  title: {
    default: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description: siteConfig.brand.description,
  keywords: [...siteConfig.brand.keywords],
  authors: [
    { name: "Captain Marcus Reed", url: `${siteConfig.brand.url}/about` },
    { name: "Dr. Elena Voss", url: `${siteConfig.brand.url}/about` },
  ],
  creator: siteConfig.brand.name,
  publisher: siteConfig.brand.name,
  applicationName: siteConfig.brand.name,
  category: "Marine & Boating",
  alternates: {
    canonical: siteConfig.brand.url,
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: `${siteConfig.brand.name} RSS Feed` }],
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.brand.url,
    siteName: siteConfig.brand.name,
    title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    description: siteConfig.brand.description,
    images: [
      {
        url: siteConfig.brand.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.brand.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: siteConfig.brand.twitter,
    creator: siteConfig.brand.twitter,
    title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    description: siteConfig.brand.description,
    images: [siteConfig.brand.ogImage],
  },
  icons: {
    icon: siteConfig.brand.logo,
    apple: siteConfig.brand.logo,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0f4c5c" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeBootstrapScript />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} antialiased`}
      >
        <ThemeProvider>
          <CommandPaletteProvider>
            <a
              href="#main"
              className="skip-link rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-lg"
            >
              Skip to content
            </a>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main id="main" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <BackToTop />
            <CommandPalette />
            <KeyboardShortcuts />
            <Toaster richColors closeButton position="bottom-right" />
          </CommandPaletteProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
