'use client';

import React, { useState } from 'react';
import { Calculator, ArrowRight, Coins } from 'lucide-react';
import { Language } from '@/lib/translations';

interface ProfitabilityCalculatorProps {
  language: Language;
  onOpenContact?: () => void;
}

const EUR_TO_MAD = 10.8;

export default function ProfitabilityCalculator({ language, onOpenContact }: ProfitabilityCalculatorProps) {
  const [budget, setBudget] = useState<number>(350000);
  const [nightlyRate, setNightlyRate] = useState<number>(300);
  const [occupancyRate, setOccupancyRate] = useState<number>(70); // percentage
  const [currencyMode, setCurrencyMode] = useState<'BOTH' | 'EUR' | 'MAD'>('BOTH');

  // Calculations
  const nightsOccupied = Math.round((365 * occupancyRate) / 100);
  const annualGrossRevenue = nightsOccupied * nightlyRate;

  // Estimated charges breakdown
  // Gestion locative ~15%, Entretien & charges ~8%, Taxe de séjour & Airbnb ~5%, Fiscalité marocaine ~10%
  const totalChargesPercentage = 38; // 15 + 8 + 5 + 10
  const annualCharges = Math.round((annualGrossRevenue * totalChargesPercentage) / 100);
  const annualNetRevenue = annualGrossRevenue - annualCharges;
  const grossYield = budget > 0 ? ((annualGrossRevenue / budget) * 100).toFixed(1) : '0.0';

  const formatEUR = (amount: number) => {
    return new Intl.NumberFormat('fr-FR').format(Math.round(amount)) + ' €';
  };

  const formatMAD = (amountEUR: number) => {
    return new Intl.NumberFormat('fr-FR').format(Math.round(amountEUR * EUR_TO_MAD)) + ' MAD';
  };

  const renderCurrencyValue = (amountEUR: number, isPrimary = true) => {
    const eurStr = formatEUR(amountEUR);
    const madStr = formatMAD(amountEUR);

    if (currencyMode === 'EUR') {
      return (
        <div className="inline-flex items-baseline gap-2">
          <span>{eurStr}</span>
          <span className="text-xs font-normal text-[var(--color-text-muted)]">({madStr})</span>
        </div>
      );
    }

    if (currencyMode === 'MAD') {
      return (
        <div className="inline-flex items-baseline gap-2">
          <span>{madStr}</span>
          <span className="text-xs font-normal text-[var(--color-text-muted)]">({eurStr})</span>
        </div>
      );
    }

    // BOTH mode
    return (
      <div className="inline-flex flex-wrap items-baseline gap-2">
        <span className={isPrimary ? 'text-[var(--color-heading)] font-medium' : ''}>{eurStr}</span>
        <span className="text-stone-400 font-light">/</span>
        <span className="text-[var(--color-primary)]">{madStr}</span>
      </div>
    );
  };

  return (
    <section id="calculateur-rentabilite" className="py-24 md:py-36 bg-[var(--color-background)] text-[var(--color-text)] relative overflow-hidden">
      {/* Background ambient luxury glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-primary)]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
            <span className="w-6 h-[1px] bg-[var(--color-primary)]" />
            <span>{language === 'FR' ? '06 — CALCULATEUR' : '06 — CALCULATOR'}</span>
            <span className="w-6 h-[1px] bg-[var(--color-primary)]" />
          </div>
          <h2 className="font-caudex text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-heading)] tracking-tight">
            {language === 'FR' ? 'Simulez votre' : 'Simulate your'}{' '}
            <span className="italic text-[var(--color-primary)]">rentabilité</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-[var(--color-text-muted)] font-light leading-relaxed">
            {language === 'FR'
              ? 'Simulation indicative basée sur des hypothèses de marché à Marrakech en Euros (€) et Dirhams (MAD). Taux indicatif: 1 € = 10.8 MAD.'
              : 'Indicative simulation based on Marrakech market assumptions in Euros (€) and Dirhams (MAD). Indicative rate: 1 € = 10.8 MAD.'}
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm p-6 sm:p-10 md:p-14 shadow-2xl relative">
          
          {/* Top Bar: Currency Toggle */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-[var(--color-border)] pb-6 mb-10 gap-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--color-text-muted)] font-semibold">
              <Coins size={15} className="text-[var(--color-primary)]" />
              <span>{language === 'FR' ? 'Affichage des devises :' : 'Currency Display:'}</span>
            </div>
            <div className="flex items-center bg-[var(--color-background-alt)] border border-[var(--color-border)] rounded-xs p-1 text-xs">
              <button
                type="button"
                onClick={() => setCurrencyMode('BOTH')}
                className={`px-3 py-1.5 rounded-xs text-[11px] uppercase tracking-wider font-semibold transition-colors ${
                  currencyMode === 'BOTH'
                    ? 'bg-[var(--color-button)] text-[var(--color-button-text)] shadow-sm'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                {language === 'FR' ? 'EUR (€) & MAD (DH)' : 'EUR (€) & MAD (DH)'}
              </button>
              <button
                type="button"
                onClick={() => setCurrencyMode('EUR')}
                className={`px-3 py-1.5 rounded-xs text-[11px] uppercase tracking-wider font-semibold transition-colors ${
                  currencyMode === 'EUR'
                    ? 'bg-[var(--color-button)] text-[var(--color-button-text)] shadow-sm'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                EUR (€)
              </button>
              <button
                type="button"
                onClick={() => setCurrencyMode('MAD')}
                className={`px-3 py-1.5 rounded-xs text-[11px] uppercase tracking-wider font-semibold transition-colors ${
                  currencyMode === 'MAD'
                    ? 'bg-[var(--color-button)] text-[var(--color-button-text)] shadow-sm'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                MAD (DH)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Sliders & Controls */}
            <div className="lg:col-span-7 space-y-10">
              
              {/* Budget d'investissement */}
              <div className="space-y-3">
                <div className="flex justify-between items-baseline gap-2 text-xs uppercase tracking-widest font-semibold text-[var(--color-text)]">
                  <span>{language === 'FR' ? "Budget d'investissement" : 'Investment Budget'}</span>
                  <span className="font-caudex text-base sm:text-lg text-[var(--color-primary)] font-semibold text-right">
                    {renderCurrencyValue(budget)}
                  </span>
                </div>
                <input
                  type="range"
                  min={150000}
                  max={2500000}
                  step={25000}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full accent-[var(--color-primary)] bg-[var(--color-border)] h-1.5 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[var(--color-text-muted)] font-mono">
                  <span>150k € (1.6M DH)</span>
                  <span>1M € (10.8M DH)</span>
                  <span>2.5M € (27M DH)</span>
                </div>
              </div>

              {/* Prix moyen / nuit */}
              <div className="space-y-3">
                <div className="flex justify-between items-baseline gap-2 text-xs uppercase tracking-widest font-semibold text-[var(--color-text)]">
                  <span>{language === 'FR' ? 'Prix moyen / nuit' : 'Average Nightly Rate'}</span>
                  <span className="font-caudex text-base sm:text-lg text-[var(--color-primary)] font-semibold text-right">
                    {renderCurrencyValue(nightlyRate)}
                  </span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={1500}
                  step={25}
                  value={nightlyRate}
                  onChange={(e) => setNightlyRate(Number(e.target.value))}
                  className="w-full accent-[var(--color-primary)] bg-[var(--color-border)] h-1.5 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[var(--color-text-muted)] font-mono">
                  <span>100 € (1 080 DH)</span>
                  <span>750 € (8 100 DH)</span>
                  <span>1 500 € (16 200 DH)</span>
                </div>
              </div>

              {/* Taux d'occupation annuel */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs uppercase tracking-widest font-semibold text-[var(--color-text)]">
                  <span>{language === 'FR' ? "Taux d'occupation annuel" : 'Annual Occupancy Rate'}</span>
                  <span className="font-caudex text-lg text-[var(--color-primary)]">{occupancyRate} %</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={95}
                  step={1}
                  value={occupancyRate}
                  onChange={(e) => setOccupancyRate(Number(e.target.value))}
                  className="w-full accent-[var(--color-primary)] bg-[var(--color-border)] h-1.5 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[var(--color-text-muted)] font-mono">
                  <span>30%</span>
                  <span>65%</span>
                  <span>95%</span>
                </div>
              </div>

              {/* Détail des charges estimées */}
              <div className="pt-6 border-t border-[var(--color-border)]">
                <p className="text-xs uppercase tracking-widest text-[var(--color-text-muted)] font-semibold mb-4">
                  {language === 'FR' ? 'Détail des charges estimées' : 'Estimated Operating Expenses'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[var(--color-text)]">
                  <div className="flex justify-between bg-[var(--color-background-alt)] p-3 rounded-sm border border-[var(--color-border)]">
                    <span className="text-[var(--color-text-muted)]">Gestion locative (conciergerie)</span>
                    <span className="font-mono text-[var(--color-primary)]">~15%</span>
                  </div>
                  <div className="flex justify-between bg-[var(--color-background-alt)] p-3 rounded-sm border border-[var(--color-border)]">
                    <span className="text-[var(--color-text-muted)]">Entretien & charges courantes</span>
                    <span className="font-mono text-[var(--color-primary)]">~8%</span>
                  </div>
                  <div className="flex justify-between bg-[var(--color-background-alt)] p-3 rounded-sm border border-[var(--color-border)]">
                    <span className="text-[var(--color-text-muted)]">Taxe de séjour & frais Airbnb</span>
                    <span className="font-mono text-[var(--color-primary)]">~5%</span>
                  </div>
                  <div className="flex justify-between bg-[var(--color-background-alt)] p-3 rounded-sm border border-[var(--color-border)]">
                    <span className="text-[var(--color-text-muted)]">Fiscalité marocaine (IR locatif)</span>
                    <span className="font-mono text-[var(--color-primary)]">~10%</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Live Results Display */}
            <div className="lg:col-span-5 bg-[var(--color-surface)] border border-[var(--color-border)] p-8 sm:p-10 rounded-sm flex flex-col justify-between space-y-8 shadow-inner">
              
              {/* Gross Revenue */}
              <div className="text-center pb-6 border-b border-[var(--color-border)]">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-text-muted)] font-semibold mb-2">
                  {language === 'FR' ? 'Revenus Bruts / An' : 'Gross Revenue / Year'}
                </p>
                <div className="font-caudex text-2xl sm:text-3xl text-[var(--color-heading)] font-normal tracking-wide">
                  {formatEUR(annualGrossRevenue)}
                </div>
                <div className="font-caudex text-lg sm:text-xl text-[var(--color-primary)] font-normal tracking-wide mt-1">
                  {formatMAD(annualGrossRevenue)}
                </div>
                <p className="text-[11px] text-[var(--color-text-muted)] mt-2 font-mono">
                  {nightsOccupied} {language === 'FR' ? 'nuits louées / an' : 'nights rented / year'}
                </p>
              </div>

              {/* Net Revenue */}
              <div className="text-center pb-6 border-b border-[var(--color-border)]">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-text-muted)] font-semibold mb-2">
                  {language === 'FR' ? 'Revenus Nets Estimés / An' : 'Estimated Net Revenue / Year'}
                </p>
                <div className="font-caudex text-2xl sm:text-3xl text-[var(--color-primary)] font-semibold tracking-wide">
                  {formatEUR(annualNetRevenue)}
                </div>
                <div className="font-caudex text-lg sm:text-xl text-[var(--color-heading)] font-normal tracking-wide mt-1">
                  {formatMAD(annualNetRevenue)}
                </div>
                <p className="text-[11px] text-[var(--color-text-muted)] mt-2">
                  {language === 'FR' ? 'Après déduction des charges (~38%)' : 'After estimated expenses (~38%)'}
                </p>
              </div>

              {/* Gross Yield Percentage */}
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-text-muted)] font-semibold mb-2">
                  {language === 'FR' ? 'Rendement Brut Estimé' : 'Estimated Gross Yield'}
                </p>
                <div className="font-caudex text-4xl sm:text-5xl text-[var(--color-heading)] font-normal tracking-wider">
                  {grossYield} %
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-2">
                <button
                  onClick={() => {
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    if (onOpenContact) onOpenContact();
                  }}
                  className="w-full py-4 bg-[var(--color-button)] text-[var(--color-button-text)] text-xs uppercase tracking-widest font-semibold hover:bg-[var(--color-button-hover)] transition-colors duration-200 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <span>{language === 'FR' ? 'Valider cette simulation avec un expert' : 'Validate Simulation with an Expert'}</span>
                  <ArrowRight size={15} />
                </button>
                <p className="text-[10px] sm:text-[11px] italic text-[var(--color-text-muted)] text-center mt-3 font-light leading-relaxed">
                  {language === 'FR'
                    ? 'Les rendements indiqués sont des estimations fondées sur des données passées et ne constituent pas une garantie de revenus.'
                    : 'The yields shown are estimates based on past data and do not constitute a guarantee of income.'}
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
