'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ChevronDown,
  Menu,
  X,
  Instagram,
  Youtube,
  Facebook,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { Language } from '@/lib/translations';
import { PropertyType } from '@/types/property';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onSelectCategory?: (category: PropertyType | 'ALL') => void;
  onOpenOffMarket?: () => void;
  onOpenContact?: () => void;
  onOpenRentalManagement?: () => void;
  onOpenEvent?: () => void;
}

export default function Header({
  language,
  onLanguageChange,
  onSelectCategory,
  onOpenOffMarket,
}: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === '/';
  const isJournalPage = pathname === '/journal' || pathname.startsWith('/journal/');
  const isGestionPage = pathname === '/gestion-locative';
  const isEvenementPage = pathname === '/evenement';
  const isOffMarketPage = pathname === '/off-market';
  const isVendrePage = pathname === '/vendre';
  const isAcquerirPage = pathname === '/acquerir';
  const isInvestirPage = pathname === '/investir';

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPropertiesDropdownOpen, setIsPropertiesDropdownOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  const propertiesDropdownRef = useRef<HTMLDivElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const propertiesTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const useSolidHeader = isScrolled || !isHomePage;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (propertiesDropdownRef.current && !propertiesDropdownRef.current.contains(target)) {
        setIsPropertiesDropdownOpen(false);
      }
      if (langDropdownRef.current && !langDropdownRef.current.contains(target)) {
        setIsLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (propertiesTimeoutRef.current) clearTimeout(propertiesTimeoutRef.current);
    };
  }, []);

  const navigateToHomeSection = (sectionId: string, serviceQuery?: string) => {
    setIsPropertiesDropdownOpen(false);
    setIsMobileMenuOpen(false);

    if (isHomePage) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    const query = serviceQuery ? `?service=${serviceQuery}` : '';
    router.push(`/${query}#${sectionId}`);
  };

  const handleMouseEnterProperties = () => {
    if (propertiesTimeoutRef.current) {
      clearTimeout(propertiesTimeoutRef.current);
      propertiesTimeoutRef.current = null;
    }
    setIsPropertiesDropdownOpen(true);
  };

  const handleMouseLeaveProperties = () => {
    if (propertiesTimeoutRef.current) {
      clearTimeout(propertiesTimeoutRef.current);
    }
    propertiesTimeoutRef.current = setTimeout(() => {
      setIsPropertiesDropdownOpen(false);
    }, 150);
  };

  const handleAllPropertiesClick = () => {
    setIsPropertiesDropdownOpen(false);
    setIsMobileMenuOpen(false);
    if (onSelectCategory) {
      onSelectCategory('ALL');
    }
    navigateToHomeSection('notre-selection');
  };

  const handleEventClick = () => {
    navigateToHomeSection('evenements');
  };

  const sellOptions: { label: string; type: PropertyType }[] = [
    { label: language === 'FR' ? 'Appartement' : 'Apartment', type: 'Appartement' },
    { label: language === 'FR' ? 'Projets neufs' : 'New Projects', type: 'Projets neufs' },
    { label: language === 'FR' ? 'Riad' : 'Riad', type: 'Riad' },
    { label: language === 'FR' ? 'Villas' : 'Villas', type: 'Villa' },
    { label: language === 'FR' ? 'Terrains' : 'Land', type: 'Terrains' },
    { label: language === 'FR' ? 'Off Market' : 'Off Market', type: 'OFF Market' },
  ];

  const handleSellItemClick = (type: PropertyType) => {
    setIsPropertiesDropdownOpen(false);
    setIsMobileMenuOpen(false);
    if (type === 'OFF Market') {
      router.push('/off-market');
      return;
    }
    if (isHomePage && onSelectCategory) {
      onSelectCategory(type);
      const el = document.getElementById('notre-selection');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/#notre-selection');
    }
  };

  const handleSelectLanguage = (lang: Language) => {
    onLanguageChange(lang);
    setIsLangDropdownOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 font-montserrat">
      {/* 1. Top Utility Bar: Social Icons & Language Dropdown */}
      <div className="w-full bg-[#141210] border-b border-stone-800/80 text-stone-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 h-9 sm:h-10 flex items-center justify-between md:justify-end md:space-x-5">
          {/* Social Icons: Instagram, YouTube, Facebook */}
          <div className="flex items-center space-x-3.5 sm:space-x-4 text-[#ffffff]">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-[#ffffff] hover:text-[var(--color-secondary)] transition-colors duration-200"
            >
              <Instagram size={15} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-[#ffffff] hover:text-[var(--color-secondary)] transition-colors duration-200"
            >
              <Youtube size={16} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-[#ffffff] hover:text-[var(--color-secondary)] transition-colors duration-200"
            >
              <Facebook size={15} />
            </a>
          </div>

          {/* Right Group: Hairline Divider + Language Dropdown */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Subtle Vertical Hairline Divider */}
            <div className="h-3.5 w-px bg-stone-700/80" />

            {/* Language Selector Dropdown */}
            <div className="relative" ref={langDropdownRef}>
              <button
                type="button"
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#f5f2eb] hover:text-[#c5a059] transition-colors focus:outline-none cursor-pointer"
                aria-expanded={isLangDropdownOpen}
              >
                <span>{language === 'FR' ? 'FRANÇAIS' : 'ENGLISH'}</span>
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 text-stone-300 ${
                    isLangDropdownOpen ? 'rotate-180 text-[#c5a059]' : ''
                  }`}
                />
              </button>

              {/* Floating Dropdown Menu */}
              {isLangDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-36 bg-[#1a1715] border border-[#c5a059]/35 rounded-xs shadow-2xl py-1 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <button
                    type="button"
                    onClick={() => handleSelectLanguage('FR')}
                    className={`w-full px-3.5 py-2 text-left text-xs tracking-wider flex items-center justify-between transition-colors ${
                      language === 'FR'
                        ? 'text-[#c5a059] bg-[#27231f] font-semibold'
                        : 'text-stone-300 hover:bg-[#27231f] hover:text-white font-medium'
                    }`}
                  >
                    <span>FRANÇAIS</span>
                    {language === 'FR' && <Check size={13} className="text-[#c5a059]" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectLanguage('ENG')}
                    className={`w-full px-3.5 py-2 text-left text-xs tracking-wider flex items-center justify-between transition-colors ${
                      language === 'ENG'
                        ? 'text-[#c5a059] bg-[#27231f] font-semibold'
                        : 'text-stone-300 hover:bg-[#27231f] hover:text-white font-medium'
                    }`}
                  >
                    <span>ENGLISH</span>
                    {language === 'ENG' && <Check size={13} className="text-[#c5a059]" />}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div
        className={`transition-all duration-500 ${
          useSolidHeader
            ? 'bg-[var(--color-background)]/95 backdrop-blur-md shadow-sm border-b border-[var(--color-border)] py-3 text-[var(--color-text)]'
            : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent py-4 md:py-5 text-white'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between gap-3">
          {/* Brand Lockup: Cali Signature Real Estate */}
          <Link
            href="/"
            className="group flex flex-col items-center text-center tracking-wider shrink-0 focus-visible:outline-none"
          >
            <span
              className={`font-caudex text-xl md:text-2xl font-medium tracking-widest uppercase transition-colors ${
                useSolidHeader
                  ? 'text-[var(--color-heading)] group-hover:text-[var(--color-primary)]'
                  : 'text-white group-hover:text-[#dfc282]'
              }`}
            >
              Cali Signature
            </span>
            <span className="text-[8px] md:text-[9px] uppercase tracking-[0.35em] font-medium text-[var(--color-primary)] -mt-0.5 text-center w-full">
              Real Estate
            </span>
          </Link>

          <nav className="hidden lg:flex items-center space-x-3.5 xl:space-x-5 text-[12.5px] tracking-[0.07em] font-medium font-montserrat shrink-0">
            {/* 1. La Maison (à propos) */}
            <Link
              href="/#a-propos"
              onClick={(e) => {
                if (isHomePage) {
                  e.preventDefault();
                  navigateToHomeSection('a-propos');
                }
              }}
              className={`transition-colors duration-200 hover:text-[var(--color-primary)] ${
                useSolidHeader ? 'text-[var(--color-text)]' : 'text-white'
              }`}
            >
              {language === 'FR' ? 'La Maison' : 'The House'}
            </Link>

            {/* 2. Acquérir & Investir Dropdown */}
            <div
              className="relative"
              ref={propertiesDropdownRef}
              onMouseEnter={handleMouseEnterProperties}
              onMouseLeave={handleMouseLeaveProperties}
            >
              <button
                type="button"
                onClick={() => setIsPropertiesDropdownOpen(!isPropertiesDropdownOpen)}
                className={`relative py-1 flex items-center gap-1.5 transition-colors duration-200 hover:text-[var(--color-primary)] focus-visible:outline-none cursor-pointer ${
                  isAcquerirPage || isInvestirPage || isOffMarketPage
                    ? 'text-[var(--color-primary)] font-semibold'
                    : useSolidHeader
                      ? 'text-[var(--color-text)]'
                      : 'text-white'
                }`}
                aria-expanded={isPropertiesDropdownOpen}
              >
                <span>{language === 'FR' ? 'Acquérir & Investir' : 'Acquire & Invest'}</span>
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ease-out ${
                    isPropertiesDropdownOpen ? 'rotate-180 text-[var(--color-primary)]' : 'opacity-70'
                  }`}
                />
                {(isAcquerirPage || isInvestirPage || isOffMarketPage) && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--color-primary)]" />
                )}
              </button>

              {isPropertiesDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 bg-[var(--color-background)] backdrop-blur-2xl border border-[var(--color-border)] shadow-[0_20px_40px_rgba(61,43,37,0.15)] z-50 text-[var(--color-text)] overflow-hidden animate-in fade-in-0 zoom-in-95 slide-in-from-top-1 duration-200 rounded-xs">
                  <div className="flex flex-col">
                    <Link
                      href="/acquerir"
                      onClick={() => setIsPropertiesDropdownOpen(false)}
                      className={`w-full text-center px-6 py-3.5 text-[11px] tracking-[0.18em] uppercase hover:bg-[var(--color-background-alt)] hover:text-[var(--color-primary)] transition-all duration-200 border-b border-[var(--color-border)] ${
                        isAcquerirPage
                          ? 'bg-[var(--color-background-alt)] text-[var(--color-primary)] font-semibold'
                          : 'font-semibold text-[var(--color-primary)]'
                      }`}
                    >
                      {language === 'FR' ? 'Acquérir (Recherche & Méthode)' : 'Acquire (Bespoke Search & Method)'}
                    </Link>
                    <Link
                      href="/investir"
                      onClick={() => setIsPropertiesDropdownOpen(false)}
                      className={`w-full text-center px-6 py-3.5 text-[11px] tracking-[0.18em] uppercase hover:bg-[var(--color-background-alt)] hover:text-[var(--color-primary)] transition-all duration-200 border-b border-[var(--color-border)] ${
                        isInvestirPage
                          ? 'bg-[var(--color-background-alt)] text-[var(--color-primary)] font-semibold'
                          : 'font-medium text-[var(--color-text)]'
                      }`}
                    >
                      {language === 'FR' ? 'Investir & Rentabilité' : 'Invest & Yield'}
                    </Link>
                    <button
                      type="button"
                      onClick={handleAllPropertiesClick}
                      className="w-full text-center px-6 py-3.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--color-text)] hover:bg-[var(--color-background-alt)] hover:text-[var(--color-primary)] transition-all duration-200 border-b border-[var(--color-border)] cursor-pointer"
                    >
                      {language === 'FR' ? 'Toutes les propriétés' : 'All Properties'}
                    </button>
                    <Link
                      href="/off-market"
                      onClick={() => setIsPropertiesDropdownOpen(false)}
                      className={`w-full text-center px-6 py-3.5 text-[11px] tracking-[0.18em] uppercase hover:bg-[var(--color-background-alt)] transition-all duration-200 ${
                        isOffMarketPage
                          ? 'bg-[var(--color-background-alt)] text-[var(--color-primary)] font-semibold'
                          : 'font-medium text-[var(--color-primary)]'
                      }`}
                    >
                      {language === 'FR' ? 'Collection Privée (Off-Market)' : 'Private Collection (Off-Market)'}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 6. Gestion & Conciergerie — Dedicated Page */}
            <Link
              href="/gestion-locative"
              className={`relative py-1 transition-colors duration-200 hover:text-[var(--color-primary)] ${
                isGestionPage
                  ? 'text-[var(--color-primary)] font-semibold'
                  : useSolidHeader
                    ? 'text-[var(--color-text)]'
                    : 'text-white'
              }`}
            >
              <span>{language === 'FR' ? 'Gestion et Conciergerie' : 'Management & Concierge'}</span>
              {isGestionPage && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--color-primary)]" />
              )}
            </Link>

            {/* Vendre — Dedicated Page */}
            <Link
              href="/vendre"
              className={`relative py-1 transition-colors duration-200 hover:text-[var(--color-primary)] ${
                isVendrePage
                  ? 'text-[var(--color-primary)] font-semibold'
                  : useSolidHeader
                    ? 'text-[var(--color-text)]'
                    : 'text-white'
              }`}
            >
              <span>{language === 'FR' ? 'Vendre' : 'Sell'}</span>
              {isVendrePage && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--color-primary)]" />
              )}
            </Link>

            {/* 7. Séjours & Réceptions — Dedicated Page */}
            <Link
              href="/evenement"
              className={`relative py-1 transition-colors duration-200 hover:text-[var(--color-primary)] ${
                isEvenementPage
                  ? 'text-[var(--color-primary)] font-semibold'
                  : useSolidHeader
                    ? 'text-[var(--color-text)]'
                    : 'text-white'
              }`}
            >
              <span>{language === 'FR' ? 'Événementiel' : 'Events & Stays'}</span>
              {isEvenementPage && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--color-primary)]" />
              )}
            </Link>

            {/* 8. Journal — Dedicated Editorial Page */}
            <Link
              href="/journal"
              className={`relative py-1 transition-colors duration-200 hover:text-[var(--color-primary)] ${
                isJournalPage
                  ? 'text-[var(--color-primary)] font-semibold'
                  : useSolidHeader
                    ? 'text-[var(--color-text)]'
                    : 'text-white'
              }`}
            >
              <span>Journal</span>
              {isJournalPage && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--color-primary)]" />
              )}
            </Link>

            {/* 9. Contact */}
            <Link
              href="/#contact"
              onClick={(e) => {
                if (isHomePage) {
                  e.preventDefault();
                  navigateToHomeSection('contact');
                }
              }}
              className={`transition-colors duration-200 hover:text-[var(--color-primary)] ${
                useSolidHeader ? 'text-[var(--color-text)]' : 'text-white'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Zone: CONSULTATION Button (Primary Booking Deep Terracotta) */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/#contact"
              onClick={(e) => {
                if (isHomePage) {
                  e.preventDefault();
                  navigateToHomeSection('contact');
                }
              }}
              className={`text-[11px] uppercase tracking-[0.14em] px-3.5 py-2 rounded-sm border font-semibold transition-all duration-300 ${
                useSolidHeader
                  ? 'border-[var(--color-button)] bg-[var(--color-button)] text-[var(--color-button-text)] hover:bg-[var(--color-button-hover)]'
                  : 'border-white/80 text-white hover:bg-[var(--color-button)] hover:border-[var(--color-button)] hover:text-[var(--color-button-text)]'
              }`}
            >
              CONSULTATION PRIVÉE
            </Link>
          </div>

          {/* Mobile Hamburger Menu Toggle */}
          <div className="flex items-center space-x-3 lg:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-1.5 focus:outline-none transition-colors ${
                useSolidHeader ? 'text-[var(--color-text)]' : 'text-white'
              }`}
              aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[var(--color-surface)] text-[var(--color-text)] border-b border-[var(--color-border)] px-6 py-6 shadow-2xl animate-in slide-in-from-top duration-300">
            <nav className="flex flex-col space-y-4 text-sm font-medium tracking-wide">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2 border-b border-[var(--color-border)] hover:text-[var(--color-primary)]"
              >
                {language === 'FR' ? 'Accueil' : 'Home'}
              </Link>

              <Link
                href="/#a-propos"
                onClick={(e) => {
                  if (isHomePage) {
                    e.preventDefault();
                    navigateToHomeSection('a-propos');
                  } else {
                    setIsMobileMenuOpen(false);
                  }
                }}
                className="py-2 border-b border-[var(--color-border)] hover:text-[var(--color-primary)]"
              >
                {language === 'FR' ? 'À Propos' : 'About'}
              </Link>

              <Link
                href="/acquerir"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`py-2 border-b border-[var(--color-border)] hover:text-[var(--color-primary)] flex items-center justify-between ${
                  isAcquerirPage ? 'text-[var(--color-primary)] font-semibold' : ''
                }`}
              >
                <span>{language === 'FR' ? 'Acquérir' : 'Acquire'}</span>
                <ArrowUpRight size={14} className="text-[var(--color-primary)]" />
              </Link>

              <Link
                href="/investir"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`py-2 border-b border-[var(--color-border)] hover:text-[var(--color-primary)] flex items-center justify-between ${
                  isInvestirPage ? 'text-[var(--color-primary)] font-semibold' : ''
                }`}
              >
                <span>{language === 'FR' ? 'Investir' : 'Invest'}</span>
                <ArrowUpRight size={14} className="text-[var(--color-primary)]" />
              </Link>

              <Link
                href="/journal"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`py-2 border-b border-[var(--color-border)] hover:text-[var(--color-primary)] flex items-center justify-between ${
                  isJournalPage ? 'text-[var(--color-primary)] font-semibold' : ''
                }`}
              >
                <span>Journal</span>
                <ArrowUpRight size={14} className="text-[var(--color-primary)]" />
              </Link>

              {/* Nos Propriétés with subnav */}
              <div className="py-2.5 border-b border-[var(--color-border)]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-[var(--color-primary)]">
                    {language === 'FR' ? 'Nos Propriétés' : 'Our Properties'}
                  </span>
                  <span className="text-[10px] tracking-wider text-[var(--color-text-muted)]">
                    {language === 'FR' ? 'Services' : 'Services'}
                  </span>
                </div>
                <div className="flex flex-col space-y-1 pt-1 text-xs">
                  <button
                    type="button"
                    onClick={handleAllPropertiesClick}
                    className="text-left py-1.5 px-2.5 rounded-[2px] text-[var(--color-text)] hover:bg-[var(--color-background-alt)] hover:text-[var(--color-primary)] transition-colors flex items-center justify-between group"
                  >
                    <span>{language === 'FR' ? 'Toutes nos propriétés' : 'All Properties'}</span>
                    <ArrowUpRight size={12} className="text-[#c5a059] opacity-70 group-hover:opacity-100" />
                  </button>
                  <Link
                    href="/gestion-locative"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-left py-1.5 px-2.5 rounded-[2px] hover:bg-[var(--color-background-alt)] hover:text-[var(--color-primary)] transition-colors flex items-center justify-between group ${
                      isGestionPage ? 'text-[var(--color-primary)] font-semibold' : 'text-[var(--color-text)]'
                    }`}
                  >
                    <span>{language === 'FR' ? 'Gestion locative' : 'Rental Management'}</span>
                    <span className="text-[9px] uppercase tracking-wider text-[#c5a059] font-medium bg-[#c5a059]/10 border border-[#c5a059]/25 px-1.5 py-0.5 rounded-[1px]">
                      {language === 'FR' ? 'Conciergerie' : 'Concierge'}
                    </span>
                  </Link>
                  <Link
                    href="/evenement"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-left py-1.5 px-2.5 rounded-[2px] hover:bg-[var(--color-background-alt)] hover:text-[var(--color-primary)] transition-colors flex items-center justify-between group ${
                      isEvenementPage ? 'text-[var(--color-primary)] font-semibold' : 'text-[var(--color-text)]'
                    }`}
                  >
                    <span>{language === 'FR' ? 'Événementiel' : 'Events'}</span>
                    <span className="text-[9px] uppercase tracking-wider text-[#c5a059] font-medium bg-[#c5a059]/10 border border-[#c5a059]/25 px-1.5 py-0.5 rounded-[1px]">
                      {language === 'FR' ? 'Privatisation' : 'Buyout'}
                    </span>
                  </Link>
                  <Link
                    href="/vendre"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-left py-1.5 px-2.5 rounded-[2px] hover:bg-[var(--color-background-alt)] hover:text-[var(--color-primary)] transition-colors flex items-center justify-between group ${
                      isVendrePage ? 'text-[var(--color-primary)] font-semibold' : 'text-[var(--color-text)]'
                    }`}
                  >
                    <span>{language === 'FR' ? 'Vendre un bien' : 'Sell Property'}</span>
                    <span className="text-[9px] uppercase tracking-wider text-[#c5a059] font-medium bg-[#c5a059]/10 border border-[#c5a059]/25 px-1.5 py-0.5 rounded-[1px]">
                      {language === 'FR' ? 'Estimation' : 'Valuation'}
                    </span>
                  </Link>
                </div>
              </div>

              {/* Vendre with same subnav */}
              <div className="py-3 border-b border-[var(--color-border)]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-[var(--color-primary)]">
                    {language === 'FR' ? 'Vendre un bien' : 'Sell a property'}
                  </span>
                  <span className="text-[10px] tracking-wider text-[var(--color-text-muted)]">
                    {language === 'FR' ? 'Typologies' : 'Portfolio'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 pt-1 text-xs">
                  {sellOptions.map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleSellItemClick(opt.type)}
                      className="text-left py-1.5 px-2.5 rounded-[2px] text-[var(--color-text)] hover:bg-[var(--color-background-alt)] hover:text-[var(--color-primary)] transition-colors flex items-center justify-between group"
                    >
                      <span>{opt.label}</span>
                      {opt.type === 'OFF Market' && (
                        <span className="text-[9px] uppercase tracking-wider text-[#c5a059] font-medium bg-[#c5a059]/10 border border-[#c5a059]/25 px-1.5 py-0.5 rounded-[1px]">
                          {language === 'FR' ? 'Privé' : 'Private'}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <Link
                href="/#contact"
                onClick={(e) => {
                  if (isHomePage) {
                    e.preventDefault();
                    navigateToHomeSection('contact');
                  } else {
                    setIsMobileMenuOpen(false);
                  }
                }}
                className="py-2 border-b border-[var(--color-border)] hover:text-[var(--color-primary)]"
              >
                Contact
              </Link>

              <Link
                href="/#contact"
                onClick={(e) => {
                  if (isHomePage) {
                    e.preventDefault();
                    navigateToHomeSection('contact');
                  } else {
                    setIsMobileMenuOpen(false);
                  }
                }}
                className="mt-3 w-full py-3 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs tracking-widest uppercase font-semibold text-center rounded-sm shadow-md"
              >
                CONSULTATION PRIVÉE
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
