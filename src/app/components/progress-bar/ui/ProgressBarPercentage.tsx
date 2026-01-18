'use client';

import { useFormStore } from '@/store';
import { useEffect, useState } from 'react';

export const ProgressBarPercentage = () => {
  const [loaded, setLoaded] = useState(false);
  const { getTotalProgress } = useFormStore(); // Esto parece ser más reactivo
  const progress = getTotalProgress() || 0;
  
  useEffect(() => {
    setTimeout(() => setLoaded(true), 0);
  }, []);

  if (!loaded) return <span className="text-white text-sm relative p-1 z-2">0%</span>;
  return (
    <>
      <div className="absolute inset-y-0 left-0 h-full w-0 bg-zinc-500 transition-all z-1" style={{ width: `${progress}%` }} />
      <span className="text-white text-sm relative p-1 z-2">{progress}%</span>
    </>
  );
};