import type { Metadata } from 'next';
import { Suspense } from 'react';
import './proctor.css';

export const metadata: Metadata = {
  title: 'HRX Proctor — Secure Remote Proctoring Platform',
  description:
    'Enterprise-grade online proctoring and examination integrity platform by HRX Tech Solutions.',
};

export default function ProctorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="proctor-shell">
      <Suspense fallback={null}>{children}</Suspense>
    </div>
  );
}
