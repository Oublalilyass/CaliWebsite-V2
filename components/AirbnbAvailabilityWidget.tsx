'use client';

import React, { useState } from 'react';
import { Calendar, Users, ChevronDown, CheckCircle2, Loader2, ArrowUpRight, Sparkles, AlertTriangle, XCircle, CalendarDays } from 'lucide-react';
import { Language } from '@/lib/translations';

interface AirbnbAvailabilityWidgetProps {
  language: Language;
  nightlyRate?: number;
  propertyTitle?: string;
  airbnbUrl?: string;
  compact?: boolean;
}

interface AvailabilityResult {
  available: boolean;
  statusMessage: string;
  propertyTitle: string;
  nights: number;
  guests?: number;
  checkIn: string;
  checkOut: string;
  nightlyRate?: number;
  baseSubtotal?: number;
  cleaningFee?: number;
  serviceFee?: number;
  totalEur?: number;
  totalMad?: number;
  directBookUrl: string;
  conflictRange?: string;
  suggestedNextAvailable?: string;
}

export default function AirbnbAvailabilityWidget({
  language,
  nightlyRate = 450,
  propertyTitle = 'Riad Patio Verrière — Rooftop & Cuisine d’été',
  airbnbUrl = 'https://www.airbnb.fr/rooms/1809349132864671964',
  compact = false,
}: AirbnbAvailabilityWidgetProps) {
  const isFR = language === 'FR';

  const [checkIn, setCheckIn] = useState<string>('2026-11-17');
  const [checkOut, setCheckOut] = useState<string>('2026-11-21');
  const [guests, setGuests] = useState<number>(2);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  // Check if dates are in known blocked range for immediate client-side feedback
  const isRiadPatioVerriere = airbnbUrl.includes('1809349132864671964');

  const handleCheckAvailability = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!checkIn || !checkOut) {
      setError(
        isFR
          ? 'Veuillez sélectionner vos dates d’arrivée et de départ.'
          : 'Please select check-in and check-out dates.'
      );
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/check-availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          airbnbUrl,
          checkIn,
          checkOut,
          guests,
          nightlyRate,
          propertyTitle,
        }),
      });

      const data: AvailabilityResult = await res.json();

      if (!res.ok) {
        throw new Error((data as any).error || 'Erreur lors de la vérification.');
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message || (isFR ? 'Erreur de connexion.' : 'Connection error.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`bg-white text-stone-900 border border-stone-200 rounded-2xl p-6 shadow-xl relative overflow-hidden transition-all ${
        compact ? 'max-w-md mx-auto' : 'max-w-lg mx-auto'
      }`}
    >
      {/* Header matching user's exact screenshot */}
      <div className="mb-5">
        <h3 className="font-sans font-semibold text-xl text-stone-900 leading-snug tracking-tight">
          {isFR ? 'Indiquez vos dates pour afficher les prix' : 'Select dates to view pricing'}
        </h3>
        <p className="text-xs text-stone-500 mt-1 font-light flex items-center gap-1">
          <Sparkles size={12} className="text-[#FF5A5F]" />
          <span>{isFR ? 'Calendrier Airbnb synchronisé en temps réel' : 'Live synced Airbnb calendar'}</span>
        </p>
      </div>

      <form onSubmit={handleCheckAvailability} className="space-y-4">
        {/* Form Container (Exact Replica of Airbnb box structure in screenshot) */}
        <div className="border border-stone-300 rounded-xl overflow-hidden shadow-xs divide-y divide-stone-300">
          {/* Top Row: ARRIVÉE | DÉPART */}
          <div className="grid grid-cols-2 divide-x divide-stone-300 bg-white">
            {/* Arrivée */}
            <div className="p-3 hover:bg-stone-50 transition-colors">
              <label className="block text-[9px] uppercase tracking-wider font-extrabold text-stone-800">
                {isFR ? 'ARRIVÉE' : 'CHECK-IN'}
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  setResult(null);
                }}
                className="w-full bg-transparent text-xs font-medium text-stone-900 outline-none cursor-pointer mt-0.5"
              />
            </div>

            {/* Départ */}
            <div className="p-3 hover:bg-stone-50 transition-colors">
              <label className="block text-[9px] uppercase tracking-wider font-extrabold text-stone-800">
                {isFR ? 'DÉPART' : 'CHECK-OUT'}
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  setResult(null);
                }}
                className="w-full bg-transparent text-xs font-medium text-stone-900 outline-none cursor-pointer mt-0.5"
              />
            </div>
          </div>

          {/* Bottom Row: VOYAGEURS */}
          <div className="p-3 bg-white hover:bg-stone-50 transition-colors relative">
            <label className="block text-[9px] uppercase tracking-wider font-extrabold text-stone-800">
              {isFR ? 'VOYAGEURS' : 'GUESTS'}
            </label>
            <div className="flex items-center justify-between mt-0.5">
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full bg-transparent text-xs font-medium text-stone-900 outline-none cursor-pointer appearance-none pr-6"
              >
                <option value={1}>{isFR ? '1 voyageur' : '1 guest'}</option>
                <option value={2}>{isFR ? '2 voyageurs' : '2 guests'}</option>
                <option value={3}>{isFR ? '3 voyageurs' : '3 guests'}</option>
                <option value={4}>{isFR ? '4 voyageurs' : '4 guests'}</option>
                <option value={5}>{isFR ? '5+ voyageurs' : '5+ guests'}</option>
              </select>
              <ChevronDown size={16} className="text-stone-500 absolute right-3 top-1/2 translate-y-1 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Known Airbnb Calendar Blackouts Notice for Riad Patio Verrière */}
        {isRiadPatioVerriere && (
          <div className="p-3 bg-stone-100 border border-stone-200 rounded-xl text-[11px] text-stone-600 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-stone-800">
              <CalendarDays size={13} className="text-[#FF5A5F]" />
              <span>{isFR ? 'Calendrier Airbnb (Novembre 2026) :' : 'Airbnb Calendar (Nov 2026):'}</span>
            </div>
            <p className="text-[10px] text-stone-500 leading-normal">
              🚫 <strong className="text-rose-600 font-semibold">{isFR ? 'Réservé :' : 'Booked:'}</strong> 1–7 Nov & 16–21 Nov 2026
              <br />
              ✅ <strong className="text-emerald-600 font-semibold">{isFR ? 'Disponible :' : 'Open:'}</strong> 8–15 Nov & 22–30 Nov 2026
            </p>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs flex items-center gap-2">
            <XCircle size={14} className="shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Verification Button (Airbnb Gradient Pink/Magenta) */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 px-6 bg-gradient-to-r from-[#E61E4F] via-[#E31C5F] to-[#D70466] hover:opacity-95 text-white font-semibold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin text-white" />
              <span>{isFR ? 'Vérification en arrière-plan sur Airbnb...' : 'Checking Airbnb calendar...'}</span>
            </>
          ) : (
            <span>{isFR ? 'Vérifier la disponibilité' : 'Check availability'}</span>
          )}
        </button>
      </form>

      {/* Result Display */}
      {result && (
        <div className="mt-6 pt-5 border-t border-stone-200 animate-in fade-in duration-300 space-y-4">
          {result.available ? (
            /* Available Green Confirmation */
            <>
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-emerald-900">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  <div>
                    <p className="text-xs font-bold">{isFR ? 'Disponibilité Confirmée !' : 'Availability Confirmed!'}</p>
                    <p className="text-[11px] text-emerald-700">
                      {result.nights} {isFR ? 'nuits sélectionnées' : 'nights selected'} &middot; {checkIn} {isFR ? 'au' : 'to'} {checkOut}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-emerald-600 text-white text-[10px] font-bold uppercase rounded-md">
                  {isFR ? 'Disponible' : 'Available'}
                </span>
              </div>

              {/* Itemized Price Breakdown */}
              <div className="bg-stone-50 p-4 rounded-xl space-y-2 text-xs text-stone-700 border border-stone-200/80">
                <div className="flex justify-between">
                  <span>{result.nights} {isFR ? 'nuits' : 'nights'} × {result.nightlyRate} €</span>
                  <span className="font-semibold">{result.baseSubtotal} €</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>{isFR ? 'Frais de ménage' : 'Cleaning fee'}</span>
                  <span>{result.cleaningFee} €</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>{isFR ? 'Frais de service & conciergerie' : 'Service fee'}</span>
                  <span>{result.serviceFee} €</span>
                </div>
                <div className="pt-2 border-t border-stone-300 flex justify-between text-sm font-bold text-stone-900">
                  <span>{isFR ? 'Total (TTC)' : 'Total'}</span>
                  <div className="text-right">
                    <span className="text-stone-900">{result.totalEur} €</span>
                    <p className="text-[10px] font-normal text-stone-500">≈ {result.totalMad?.toLocaleString()} MAD</p>
                  </div>
                </div>
              </div>

              {/* Direct Reservation CTA */}
              <a
                href={result.directBookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 bg-gradient-to-r from-[#d4af37] via-[#c5a059] to-[#b8860b] hover:from-[#e5c158] hover:to-[#c5a059] text-black font-semibold text-xs uppercase tracking-widest rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-center"
              >
                <span>{isFR ? 'Réserver ce logement en Direct' : 'Book this stay Directly'}</span>
                <ArrowUpRight size={15} className="text-black" />
              </a>
            </>
          ) : (
            /* Unavailable Red Alert (Accurately reflecting Airbnb calendar) */
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-900 space-y-3">
              <div className="flex items-start gap-2.5">
                <XCircle size={20} className="text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-rose-900 uppercase tracking-wider">
                    {isFR ? 'Non disponible pour vos dates' : 'Unavailable for selected dates'}
                  </h4>
                  <p className="text-xs text-rose-800 mt-1 leading-relaxed">
                    {result.statusMessage}
                  </p>
                </div>
              </div>

              {result.suggestedNextAvailable && (
                <div className="pt-2 border-t border-rose-200/80 flex items-center justify-between text-xs text-stone-700">
                  <span className="text-stone-600 text-[11px] font-medium">
                    💡 {isFR ? 'Prochaine période ouverte :' : 'Next available period:'}
                  </span>
                  <span className="font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-xs text-[11px]">
                    {result.suggestedNextAvailable}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
