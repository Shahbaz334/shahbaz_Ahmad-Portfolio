import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shahbaz-ahmad.netlify.app';

const ogImage =
  'https://cdn.prod.website-files.com/6780bd5f041792bae94bd8b9/684fee88f4e4821da7815de6_gayawalletcs-p-1080.png';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Shahbaz Ahmad | Senior React Native Engineer',
    template: '%s | Shahbaz Ahmad',
  },
  description:
    'Senior React Native engineer (4+ years) building cross-platform mobile apps for Web3, fintech, and AgTech. Production apps with 100K+ users, 99%+ crash-free sessions.',
  applicationName: 'Shahbaz Ahmad Portfolio',
  keywords: [
    'Shahbaz Ahmad',
    'React Native Developer',
    'Mobile App Engineer',
    'Web3 Wallet Developer',
    'Gaya Wallet',
    'Senior Mobile Engineer',
    'Cross-Platform Developer',
    'TypeScript Developer',
    'Blockchain Developer',
    'Islamabad Pakistan',
    'shahbaz334',
    'React Native Pakistan',
    'Mobile App Developer Islamabad',
  ],
  authors: [{ name: 'Shahbaz Ahmad', url: 'https://www.linkedin.com/in/shahbaz-ahmad-0191281ba/' }],
  creator: 'Shahbaz Ahmad',
  publisher: 'Shahbaz Ahmad',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Shahbaz Ahmad | Senior React Native Engineer',
    description:
      'React Native, TypeScript, Web3 wallets (Gaya, OxPay), Firebase/Supabase, and scalable mobile architecture.',
    type: 'website',
    url: siteUrl,
    siteName: 'Shahbaz Ahmad Portfolio',
    locale: 'en_US',
    images: [{ url: ogImage, width: 1080, height: 608, alt: 'Gaya Wallet — project visuals' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shahbaz Ahmad | Senior React Native Engineer',
    description:
      'React Native, TypeScript, Web3 wallets, and production mobile apps for Android and iOS.',
    images: [ogImage],
  },
  category: 'technology',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
