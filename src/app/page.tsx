'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Package } from 'lucide-react';

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/auth');
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex-1 bg-primary flex flex-col items-center justify-center relative overflow-hidden h-full">
      {/* Decorative background circles */}
      <div className="absolute top-[-10%] left-[-20%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>

      <div className="relative z-10 flex flex-col items-center animate-pulse-soft">
        <div className="w-24 h-24 bg-white rounded-3xl shadow-2xl flex items-center justify-center mb-6">
          <Package className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Trackly</h1>
        <p className="text-primary-100 mt-2 font-medium text-white">Your packages, one tap away</p>
      </div>
    </div>
  );
}
