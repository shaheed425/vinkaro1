import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Plus_Jakarta_Sans, Inter, DM_Sans, Poppins } from 'next/font/google';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://vinkaro.in'),
  title: 'VINKARO Modular Integration LLP | Built on Trust. Designed for Life.',
  description:
    'VINKARO Modular Integration LLP is your trusted Planning & Execution Project Partner for modular construction, heavy-duty steel structural frameworks, basement & infrastructure works, and integrated project solutions across Kerala, Tamil Nadu, Karnataka, and Pan-India.',
  keywords: [
    'Modular Construction',
    'Prefabricated Buildings',
    'Infrastructure Development',
    'Basement Construction',
    'Steel Structural Framework',
    'Modular Building Solutions',
    'VINKARO Modular Integration LLP',
  ],
  icons: {
    icon: '/vinkaro-logo.png',
    apple: '/vinkaro-logo.png',
  },
  openGraph: {
    type: 'website',
    title: 'VINKARO Modular Integration LLP | Modular & Infrastructure Solutions',
    description:
      'Your Trusted Partner for Modular Construction, Infrastructure Development and Integrated Project Solutions.',
    siteName: 'VINKARO Modular Integration LLP',
    images: ['/vinkaro-logo.png'],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${dmSans.variable} ${poppins.variable} scroll-smooth`}
    >
      <body className="bg-white text-[#263746] antialiased selection:bg-[#65BDF0]/25 selection:text-[#123B5D]">
        <div className="flex min-h-screen flex-col bg-white text-[#263746]">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </div>
      </body>
    </html>
  );
}
