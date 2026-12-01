import type { Metadata } from 'next';
import { SessionProvider } from 'next-auth/react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'CraftMarket | Handcrafted Goods & Maker Storefront',
    template: '%s | CraftMarket',
  },
  description:
    'Discover and shop handcrafted goods from independent makers, or sign in to manage your CraftMarket storefront and products.',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
  ),
  openGraph: {
    type: 'website',
    siteName: 'CraftMarket',
    title: 'CraftMarket | Handcrafted Goods & Maker Storefront',
    description:
      'Discover and shop handcrafted goods from independent makers, or sign in to manage your CraftMarket storefront and products.',
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased">
        <SessionProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}










