import type { Metadata } from 'next';
import Script from 'next/script';
import { Suspense } from 'react';
import './globals.css';
import MainSiteShell from '@/components/layout/MainSiteShell';

export const metadata: Metadata = {
  title: 'HRX Tech Solutions | Enterprise HR Outsourcing & Software Development',
  description:
    'HRX Tech Solutions delivers premium, enterprise-grade End-to-End HR Outsourcing and Software Development Services for large organizations.',
  keywords:
    'HR Outsourcing, Software Development, Enterprise IT, HRMS SaaS, AI Solutions, Staffing, Cloud Solutions',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css"
        />
      </head>
      <body>
        <Suspense fallback={null}>
          <MainSiteShell>{children}</MainSiteShell>
        </Suspense>

        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/gh/studio-freight/lenis@1.0.19/bundled/lenis.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
