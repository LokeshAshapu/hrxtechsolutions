'use client';

import { usePathname } from 'next/navigation';
import ThreeBackground from '@/components/effects/ThreeBackground';
import SmoothScrollAOS from '@/components/effects/SmoothScrollAOS';
import PageLoader from '@/components/layout/PageLoader';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/layout/FloatingActions';
import InternshipModal from '@/components/modals/InternshipModal';

export default function MainSiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isProctorPortal = pathname?.startsWith('/proctor');

  if (isProctorPortal) {
    return <>{children}</>;
  }

  return (
    <>
      <ThreeBackground />
      <PageLoader />
      <Header />

      <main style={{ paddingTop: '80px' }}>
        {children}
        <InternshipModal />
      </main>

      <FloatingActions />
      <Footer />
      <SmoothScrollAOS />
    </>
  );
}
