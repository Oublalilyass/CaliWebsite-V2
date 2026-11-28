'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  Download,
  CheckCircle2,
  ChevronDown,
  ArrowDown,
  Diamond,
  FileText,
  LockOpen,
  AlertCircle,
} from 'lucide-react';
import { Language } from '@/lib/translations';

interface InvestGuideSectionProps {
  language: Language;
}

const GUIDE_PDF_URL = '/downloads/CALI-Signature-Guide-Invest-Marrakech-2026.pdf';
const GUIDE_PDF_FILENAME = 'CALI-Signature-Guide-Invest-Marrakech-2026.pdf';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function InvestGuideSection({ language }: InvestGuideSectionProps) {
  const isFR = language === 'FR';

  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [consent, setConsent] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [unlockedName, setUnlockedName] = useState('');
  const [isTocOpen, setIsTocOpen] = useState(false);

  const highlights = isFR
    ? [
        'Les prix au m² quartier par quartier (Guéliz, Hivernage, Palmeraie, Ourika, Médina)',
        'Tous les frais d’achat, fiscalité et règles de rapatriement à Marrakech',
        'Deux exemples réels de rendement net, ligne par ligne (Studio Guéliz & Villa Ourika)',
        'Les 7 erreurs à éviter avant de signer chez le notaire',
      ]
    : [
        'Verified price per sqm by district (Guéliz, Hivernage, Palmeraie, Ourika, Medina)',
        'Complete acquisition fees, taxation & currency repatriation framework',
        'Two real net-yield case studies, line by line (Guéliz Studio & Ourika Villa)',
        'The 7 critical mistakes to avoid before signing at the notary',
      ];

  const tocChapters = isFR
    ? [
        { num: '03', label: 'Parcours d’Ahlam Hamzaoui : 20 ans de banque privée & prestige' },
        { num: '06', label: 'Pourquoi Marrakech 2026–2030 : 19,8 M d’arrivées, LGV & Coupe du monde' },
        { num: '07', label: 'Baromètre des prix au m² par quartier (MAD & EUR)' },
        { num: '08', label: 'Quatre saisons, quatre clientèles & taux d’occupation observés' },
        { num: '09', label: 'Frais d’achat détaillés (~6,5 à 7 % du prix)' },
        { num: '10', label: 'Fiscalité, loi 80-14 & rapatriement des fonds' },
        { num: '11', label: 'Cas réel : Studio 45 m² à Guéliz (≈ 8,9 % net avant impôt)' },
        { num: '12', label: 'Cas illustratif : Villa Route de l’Ourika à 450 000 € (≈ 7,2 % net)' },
        { num: '13', label: 'Les 7 erreurs à éviter & check-list avant engagement' },
      ]
    : [
        { num: '03', label: 'Ahlam Hamzaoui’s background: 20 years in private banking & luxury real estate' },
        { num: '06', label: 'Why Marrakech 2026–2030: 19.8M arrivals, High-Speed Rail & World Cup' },
        { num: '07', label: 'District-by-district price per sqm barometer (MAD & EUR)' },
        { num: '08', label: 'Four seasons, four guest profiles & observed occupancy' },
        { num: '09', label: 'Full acquisition cost breakdown (~6.5 to 7%)' },
        { num: '10', label: 'Taxation, Law 80-14 short-term licensing & capital repatriation' },
        { num: '11', label: 'Real case: 45 sqm Studio in Guéliz (~8.9% net pre-tax)' },
        { num: '12', label: 'Case study: €450,000 Villa on Route de l’Ourika (~7.2% net)' },
        { num: '13', label: '7 mistakes to avoid & pre-signing due diligence checklist' },
      ];

  const triggerPdfDownload = (url: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = firstName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setErrorMessage(isFR ? 'Veuillez renseigner votre prénom.' : 'Please enter your first name.');
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMessage(
        isFR ? 'Veuillez saisir une adresse e-mail valide.' : 'Please enter a valid email address.'
      );
      return;
    }

    if (!consent) {
      setErrorMessage(
        isFR
          ? 'Veuillez accepter le recueil de vos coordonnées pour débloquer le téléchargement.'
          : 'Please accept the contact consent to unlock the guide download.'
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/guide-download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: trimmedName,
          email: trimmedEmail,
          whatsapp: whatsapp.trim(),
          consent,
          language,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        downloadUrl?: string;
        fileName?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setErrorMessage(
          payload.error ||
            (isFR ? 'Une erreur est survenue. Veuillez réessayer.' : 'An error occurred. Please try again.')
        );
        return;
      }

      setUnlockedName(trimmedName);
      setIsUnlocked(true);
      triggerPdfDownload(payload.downloadUrl || GUIDE_PDF_URL, payload.fileName || GUIDE_PDF_FILENAME);
    } catch {
      setErrorMessage(
        isFR
          ? 'Connexion interrompue. Veuillez réessayer.'
          : 'Connection interrupted. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToCalculator = () => {
    const el = document.getElementById('calculateur-rentabilite');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="guide-investissement"
      className="py-24 md:py-32 bg-[#141210] text-[#F7F0E8] relative overflow-hidden border-y border-[#2C241E]"
    >
      {/* Subtle warm editorial radial glow behind book */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(173,79,48,0.16),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.08),transparent_70%)]"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* LEFT COLUMN: Editorial 3D Hardcover Guide + Architectural Plinth */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-[380px] pt-2 pb-4">
              {/* Background offset sheet / secondary page peek */}
              <div
                aria-hidden="true"
                className="absolute inset-x-7 top-5 bottom-12 bg-[#1D1916] border border-[#dfc282]/20 rotate-[3.5deg] rounded-r-xs shadow-2xl"
              />

              {/* Main Hardcover Book Volume */}
              <div className="relative mx-auto w-[86%] aspect-[3/4.05] -rotate-[2deg] hover:rotate-0 transition-transform duration-500 ease-out shadow-[18px_28px_60px_rgba(0,0,0,0.85)] rounded-r-xs bg-[#1E1916] border border-white/10 overflow-hidden group">
                {/* Simulated Book Spine Groove */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-3.5 bg-gradient-to-r from-black/75 via-white/10 to-transparent z-20 pointer-events-none"
                />

                {/* Full-bleed Portrait Cover Photo */}
                <Image
                  src="/assets/aistudio/WhatsApp_Image_2026-11-22_at_4.00.06_PM_75b63cfc.jpeg"
                  alt="Investir à Marrakech — Le Guide Invest Édition 2027 par Ahlam Hamzaoui"
                  fill
                  sizes="(max-width: 1024px) 80vw, 340px"
                  className="object-cover object-top transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Editorial Dark Vignette Overlays matching Cover Mockup */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#161210]/85 via-[#161210]/45 to-transparent z-10 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#120F0D] via-[#120F0D]/90 to-transparent z-10 pointer-events-none"
                />

                {/* Top Editorial Masthead */}
                <div className="absolute top-4 inset-x-6 z-20 text-center">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#EAE0D2]/90 font-medium">
                    LE GUIDE INVEST · ÉDITION 2027
                  </p>
                </div>

                {/* Bottom Cover Typography matching PDF Page 1 */}
                <div className="absolute bottom-5 inset-x-6 z-20 text-center flex flex-col items-center">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#dfc282] font-medium mb-1">
                    INVESTIR À
                  </span>
                  <div className="font-caudex text-2xl sm:text-[28px] tracking-[0.06em] text-[#F7F0E8] leading-none uppercase">
                    MARRAKECH
                  </div>
                  <div className="w-8 h-[1px] bg-[#dfc282]/70 my-2.5" />
                  <p className="text-[10px] leading-[1.45] text-stone-300 font-light max-w-[240px]">
                    {isFR
                      ? 'Prix par quartier, frais d’achat, fiscalité, saisonnalité et rendements nets : chiffres vérifiés à l’appui.'
                      : 'District prices, closing fees, tax rules & verified net yields before investing.'}
                  </p>
                  <div className="w-full border-t border-white/15 mt-3 pt-2.5 flex flex-col items-center gap-0.5">
                    <span className="text-[9px] uppercase tracking-[0.22em] text-[#F7F0E8] font-semibold">
                      AHLAM HAMZAOUI
                    </span>
                    <span className="text-[8px] uppercase tracking-[0.2em] text-stone-400">
                      FONDATRICE · CALI SIGNATURE
                    </span>
                  </div>
                </div>
              </div>

              {/* Architectural Dark Plinth & Format Tag (cleanly below cover signature) */}
              <div className="relative mt-2 mx-auto w-[96%] h-14 bg-gradient-to-b from-[#25201C] via-[#1A1613] to-[#12100E] border-t border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.9)] flex items-center px-5">
                <div className="bg-[#B55032] text-white px-4 py-1.5 rounded-xs shadow-lg border border-[#D47152]/40">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold whitespace-nowrap">
                    {isFR ? 'GRATUIT · PDF · 14 PAGES' : 'FREE · PDF · 14 PAGES'}
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive 14-Page Contents Preview Toggle */}
            <div className="w-full max-w-[380px] mt-4">
              <button
                type="button"
                onClick={() => setIsTocOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-4 py-2.5 border border-[#302822] bg-[#1A1613]/90 hover:border-[#AD4F30]/60 text-xs text-stone-300 hover:text-[#F7F0E8] transition-colors cursor-pointer rounded-xs"
              >
                <span className="inline-flex items-center gap-2 uppercase tracking-[0.16em] text-[11px] font-medium">
                  <FileText size={13} className="text-[#dfc282]" />
                  {isFR ? 'Aperçu du sommaire (14 pages)' : 'Preview 14-page contents'}
                </span>
                <ChevronDown
                  size={15}
                  className={`text-[#dfc282] transition-transform duration-300 ${isTocOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isTocOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <ul className="mt-2 p-4 bg-[#191512] border border-[#2C241E] rounded-xs space-y-2 text-[11px] text-stone-300">
                      {tocChapters.map((item) => (
                        <li key={item.num} className="flex items-baseline gap-3 leading-snug">
                          <span className="font-mono text-[10px] text-[#dfc282] tabular-nums shrink-0">
                            P.{item.num}
                          </span>
                          <span className="font-light">{item.label}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Copywriting + Minimalist Lead-Capture Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            {/* Kicker */}
            <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] font-semibold text-[#D66847] mb-4">
              <span className="w-6 h-[1px] bg-[#D66847]" />
              <span>
                {isFR ? 'GUIDE D’INVESTISSEMENT EXCLUSIF · ÉDITION 2027' : 'EXCLUSIVE INVESTMENT GUIDE · 2027 EDITION'}
              </span>
            </div>

            {/* Display Heading (Explicit ivory color overrides globals.css @layer base h2) */}
            <h2 className="font-caudex text-3xl sm:text-5xl md:text-[52px] font-normal leading-[1.08] tracking-tight text-[#F7F0E8] mb-5 text-balance">
              {isFR ? (
                <>
                  Investir à Marrakech,{' '}
                  <span className="italic text-[#dfc282] block sm:inline">les yeux ouverts.</span>
                </>
              ) : (
                <>
                  Investing in Marrakech,{' '}
                  <span className="italic text-[#dfc282] block sm:inline">eyes wide open.</span>
                </>
              )}
            </h2>

            {/* Lead Subtitle */}
            <p className="text-stone-300 text-sm sm:text-[15px] leading-relaxed font-light max-w-2xl mb-7">
              {isFR
                ? 'Ce que nous vérifions avant chaque achat, en 14 pages : les vrais chiffres pour décider où investir — sans brochure ni promesse.'
                : 'What our advisory verifies before every acquisition, in 14 pages: verified data to decide where to invest — without sales brochures or empty promises.'}
            </p>

            {/* 4 Key Takeaways */}
            <ul className="space-y-3 mb-9 border-b border-[#2C241E] pb-8">
              {highlights.map((point, index) => (
                <li key={index} className="flex items-start gap-3.5 text-xs sm:text-sm text-stone-200 font-light">
                  <Diamond
                    size={13}
                    className="text-[#dfc282] shrink-0 mt-1"
                    strokeWidth={1.75}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Interactive Lead Gate Form OR Instant Unlocked Download Card */}
            <AnimatePresence mode="wait">
              {isUnlocked ? (
                <motion.div
                  key="unlocked"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#1C1815] border border-[#dfc282]/35 rounded-xs p-6 sm:p-8 space-y-5 shadow-2xl"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xs bg-[#477653]/20 border border-[#477653]/50 text-[#7AD392] flex items-center justify-center shrink-0">
                      <CheckCircle2 size={22} />
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-[#dfc282] font-semibold mb-1">
                        {isFR ? 'Accès Débloqué' : 'Access Unlocked'}
                      </div>
                      <h3 className="font-caudex text-xl sm:text-2xl text-[#F7F0E8] font-normal">
                        {isFR
                          ? `Merci ${unlockedName}, votre guide est prêt.`
                          : `Thank you ${unlockedName}, your guide is ready.`}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-300 font-light mt-1.5 leading-relaxed">
                        {isFR
                          ? 'Le téléchargement du PDF (14 pages — Édition 2027) a démarré automatiquement. Vous pouvez également le rouvrir ci-dessous ou simuler votre rentabilité.'
                          : 'Your 14-page PDF guide (2027 Edition) download has started automatically. You can download it again below or run your net yield simulation.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={GUIDE_PDF_URL}
                      download={GUIDE_PDF_FILENAME}
                      className="inline-flex items-center justify-center gap-2.5 bg-[#B55032] hover:bg-[#973E24] text-white text-xs uppercase tracking-[0.18em] font-semibold px-6 py-4 rounded-xs transition-colors shadow-lg"
                    >
                      <Download size={15} />
                      <span>{isFR ? 'Télécharger le PDF (14 pages)' : 'Download PDF (14 pages)'}</span>
                    </a>

                    <button
                      type="button"
                      onClick={scrollToCalculator}
                      className="inline-flex items-center justify-center gap-2 border border-[#3E342C] hover:border-[#dfc282] bg-[#141210] text-[#F7F0E8] text-xs uppercase tracking-[0.16em] font-medium px-6 py-4 rounded-xs transition-colors cursor-pointer"
                    >
                      <span>{isFR ? 'Simuler ma rentabilité' : 'Simulate my profitability'}</span>
                      <ArrowDown size={14} className="text-[#dfc282]" />
                    </button>
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setIsUnlocked(false)}
                      className="text-[11px] text-stone-400 hover:text-stone-200 underline underline-offset-4 cursor-pointer"
                    >
                      {isFR ? 'Saisir d’autres coordonnées' : 'Use different contact details'}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="lead-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Prénom */}
                    <div>
                      <label
                        htmlFor="guide-first-name"
                        className="block text-[11px] uppercase tracking-[0.18em] text-stone-400 font-medium mb-1.5"
                      >
                        {isFR ? 'Prénom' : 'First name'} *
                      </label>
                      <input
                        id="guide-first-name"
                        type="text"
                        required
                        autoComplete="given-name"
                        value={firstName}
                        onChange={(e) => {
                          setFirstName(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder={isFR ? 'Votre prénom' : 'Your first name'}
                        className="w-full bg-transparent border-b border-stone-700 focus:border-[#D66847] pb-2.5 pt-1 text-sm text-[#F7F0E8] placeholder:text-stone-500 focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Adresse e-mail */}
                    <div>
                      <label
                        htmlFor="guide-email"
                        className="block text-[11px] uppercase tracking-[0.18em] text-stone-400 font-medium mb-1.5"
                      >
                        {isFR ? 'Adresse e-mail' : 'Email address'} *
                      </label>
                      <input
                        id="guide-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder={isFR ? 'nom@exemple.com' : 'name@example.com'}
                        className="w-full bg-transparent border-b border-stone-700 focus:border-[#D66847] pb-2.5 pt-1 text-sm text-[#F7F0E8] placeholder:text-stone-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* WhatsApp (optionnel) */}
                  <div>
                    <label
                      htmlFor="guide-whatsapp"
                      className="block text-[11px] uppercase tracking-[0.18em] text-stone-400 font-medium mb-1.5"
                    >
                      {isFR ? 'WhatsApp (optionnel)' : 'WhatsApp (optional)'}
                    </label>
                    <input
                      id="guide-whatsapp"
                      type="tel"
                      autoComplete="tel"
                      value={whatsapp}
                      onChange={(e) => {
                        setWhatsapp(e.target.value);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      placeholder="+33 6 ... / +212 6 ..."
                      className="w-full bg-transparent border-b border-stone-700 focus:border-[#D66847] pb-2.5 pt-1 text-sm text-[#F7F0E8] placeholder:text-stone-500 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Consent Checkbox */}
                  <label className="flex items-start gap-3 cursor-pointer select-none group">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      className="mt-0.5 h-4 w-4 rounded-xs accent-[#B55032] border-stone-600 bg-[#1C1815] cursor-pointer shrink-0"
                    />
                    <span className="text-xs text-stone-300 group-hover:text-stone-100 leading-relaxed font-light transition-colors">
                      {isFR
                        ? 'J’accepte d’être recontacté(e) par CALI Signature au sujet de mon projet. Mes données ne sont jamais revendues.'
                        : 'I agree to be contacted by CALI Signature regarding my project. My personal data is never sold or shared.'}
                    </span>
                  </label>

                  {/* Error Message */}
                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 text-xs text-[#F2917D] bg-[#B84032]/15 border border-[#B84032]/40 px-4 py-2.5 rounded-xs"
                    >
                      <AlertCircle size={14} className="shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Submit CTA */}
                  <div className="pt-1 flex flex-wrap items-center gap-5">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-3 bg-[#B55032] hover:bg-[#973E24] disabled:opacity-60 text-white text-xs uppercase tracking-[0.2em] font-semibold px-8 py-4 rounded-xs transition-all duration-200 shadow-[0_12px_30px_rgba(181,80,50,0.28)] cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <LockOpen size={15} className="animate-pulse" />
                          <span>{isFR ? 'PRÉPARATION DU GUIDE...' : 'PREPARING GUIDE...'}</span>
                        </>
                      ) : (
                        <>
                          <Download size={15} />
                          <span>
                            {isFR ? 'TÉLÉCHARGER LE GUIDE GRATUIT' : 'DOWNLOAD THE FREE GUIDE'}
                          </span>
                        </>
                      )}
                    </button>

                    <span className="text-[11px] text-stone-400 font-light">
                      {isFR
                        ? 'Envoi immédiat · Format PDF (1,9 Mo)'
                        : 'Instant download · PDF format (1.9 MB)'}
                    </span>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
