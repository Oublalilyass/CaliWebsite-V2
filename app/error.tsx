'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error cleanly if needed
    console.error('App runtime error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex flex-col items-center justify-center p-6 text-center">
      <h1 className="font-serif text-4xl md:text-5xl text-[var(--color-primary)] mb-4">Une erreur est survenue</h1>
      <p className="text-[#64748b] max-w-md mb-8">
        Nous nous excusons pour ce désagrément. Veuillez réessayer ou revenir à l&apos;accueil.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <button
          onClick={() => reset()}
          className="px-8 py-3 bg-[var(--color-primary)] text-white text-xs font-semibold tracking-widest uppercase hover:bg-[var(--color-primary-dark)] transition-colors duration-200 cursor-pointer"
        >
          Réessayer
        </button>
        <Link
          href="/"
          className="px-8 py-3 border border-[#cbd5e1] text-[#1a2332] text-xs font-semibold tracking-widest uppercase hover:bg-slate-100 transition-colors duration-200"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}
