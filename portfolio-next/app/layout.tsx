import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600'],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400', '500'],
});

const BASE_URL = 'https://himanshu-qa.vercel.app';

export const viewport: Viewport = {
  themeColor: '#0066CC',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: 'Himanshu Srivastava | Quality Assurance Engineer Portfolio',
  description:
    'Himanshu Srivastava — QA Engineer & SDET based in Delhi, India. 1+ years testing 14+ live products across gaming, blockchain, AI, AR/VR, and web. Expert in manual, automation, API, security, and performance testing.'
  keywords: [
    'QA Engineer', 'SDET', 'Software Tester', 'Manual Testing', 'Automation Testing',
    'Selenium', 'Playwright', 'Appium', 'API Testing', 'Security Testing',
    'Performance Testing', 'JIRA', 'OWASP ZAP', 'JMeter', 'k6',
    'Unity Testing', 'Blockchain Testing', 'NFT Testing', 'AR VR Testing',
    'Himanshu Srivastava', 'Delhi', 'India', 'QA Portfolio',
  ],
  authors: [{ name: 'Himanshu Srivastava', url: BASE_URL }],
  creator: 'Himanshu Srivastava',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: BASE_URL },
  manifest: '/manifest.json',
  openGraph: {
    title: 'Himanshu Srivastava | Quality Assurance Engineer Portfolio',
    description: 'QA Engineer & SDET — 14+ live products tested across gaming, blockchain, AI, AR/VR & web. 1+ years of end-to-end quality ownership.',
    url: BASE_URL,
    siteName: 'Himanshu Srivastava Portfolio',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/og-image.svg', width: 1200, height: 630, alt: 'Himanshu Srivastava — QA Engineer Portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Himanshu Srivastava | Quality Assurance Engineer Portfolio',
    description: 'QA Engineer & SDET — 14+ live products tested across gaming, blockchain, AI, AR/VR & web.',
    images: ['/og-image.svg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
