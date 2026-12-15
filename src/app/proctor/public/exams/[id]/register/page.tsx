'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PublicExamRegisterRedirectPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/proctor/login');
  }, [router]);
  return null;
}
