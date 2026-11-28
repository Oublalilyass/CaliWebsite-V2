import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex flex-col items-center justify-center p-6 text-center">
      <h1 className="font-serif text-5xl md:text-7xl text-[var(--color-primary)] mb-4">404</h1>
      <p className="font-serif text-2xl text-[#1a2332] mb-3">Page non trouvée</p>
      <p className="text-[#64748b] max-w-md mb-8">
        La page que vous recherchez semble introuvable ou a été déplacée.
      </p>
      <Link
        href="/"
        className="px-8 py-3 bg-[var(--color-primary)] text-white text-xs font-semibold tracking-widest uppercase hover:bg-[var(--color-primary-dark)] transition-colors duration-200"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
