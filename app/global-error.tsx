'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-[#F7F0E8] text-[#3D2B25] flex flex-col items-center justify-center p-6 text-center font-sans">
        <h1 className="text-4xl font-serif text-[#AD4F30] mb-4">Une erreur est survenue</h1>
        <p className="text-[#78665C] max-w-md mb-8">
          Veuillez rafraîchir la page ou réessayer.
        </p>
        <button
          onClick={() => reset()}
          className="px-8 py-3 bg-[#AD4F30] text-white text-xs font-semibold tracking-widest uppercase hover:bg-[#8B3826] transition-colors cursor-pointer"
        >
          Réessayer
        </button>
      </body>
    </html>
  );
}
