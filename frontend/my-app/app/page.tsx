'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to landing page on initial load
    router.push('/landing');
  }, [router]);

  return null; // Don't render anything during redirect
}
