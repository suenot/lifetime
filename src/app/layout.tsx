import type { Metadata, Viewport } from "next";
import "./globals.css";
import ThemeRegistry from '../components/ThemeRegistry/ThemeRegistry';
import DateProvider from '../components/Providers/DateProvider';
import { LanguageProvider } from '../contexts/LanguageContext';
import LangSetter from '../components/LangSetter/LangSetter';
import { Suspense } from 'react';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://lifetime-umber.vercel.app';

export const viewport: Viewport = {
  themeColor: '#3b82f6',
};

export const metadata: Metadata = {
  title: "Lifetime - Visualize Your Life Journey",
  description: "Track and visualize your life journey week by week, with important events and milestones.",
  metadataBase: new URL(BASE_URL),
  alternates: {
    canonical: '/',
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Lifetime',
  },
  openGraph: {
    title: "Lifetime - Visualize Your Life Journey",
    description: "Track and visualize your life journey week by week, with important events and milestones.",
    url: BASE_URL,
    siteName: "Lifetime",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Lifetime - Visualize Your Life Journey',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Lifetime - Visualize Your Life Journey",
    description: "Track and visualize your life journey week by week, with important events and milestones.",
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <Suspense>
            <LanguageProvider>
              <LangSetter />
              <DateProvider>
                {children}
              </DateProvider>
            </LanguageProvider>
          </Suspense>
        </ThemeRegistry>
      </body>
    </html>
  );
}
