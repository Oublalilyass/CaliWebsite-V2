'use client';

import React, { useState } from 'react';
import { X, Building2, CheckCircle, Send, Key, Sparkles, ShieldCheck, PhoneCall } from 'lucide-react';
import { Language } from '@/lib/translations';

interface RentalManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export default function RentalManagementModal({
  isOpen,
  onClose,
  language,
}: RentalManagementModalProps) {
  const isFR = language === 'FR';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: 'Villa / Domaine',
    location: 'Marrakech - Palmeraie',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setForm({
      name: '',
      email: '',
      phone: '',
      propertyType: 'Villa / Domaine',
      location: 'Marrakech - Palmeraie',
      message: '',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={handleResetAndClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-[#1c1917] text-[#f1ece2] rounded-sm shadow-2xl overflow-hidden z-10 border border-[var(--color-primary)]/40 my-auto">
        {/* Header */}
        <div className="px-6 py-5 bg-[#292524] border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Key size={16} className="text-[var(--color-primary)]" />
            <span className="text-xs uppercase tracking-widest font-bold text-stone-200">
              {isFR ? 'Cali Signature &middot; Gestion Locative' : 'Cali Signature &middot; Rental Management'}
            </span>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            className="text-stone-400 hover:text-white transition-colors p-1"
            aria-label="Fermer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle size={30} />
              </div>
              <h3 className="font-caudex text-2xl text-[var(--color-heading)] text-stone-100">
                {isFR ? 'Demande de gestion transmise' : 'Management Request Received'}
              </h3>
              <p className="text-xs text-stone-400 max-w-md mx-auto leading-relaxed">
                {isFR
                  ? 'Ahlam Hamzaoui et notre équipe de conciergerie privée prendront contact avec vous sous 24h ouvrées pour étudier votre bien en toute confidentialité.'
                  : 'Ahlam Hamzaoui and our private concierge team will contact you within 24 business hours to evaluate your property in strict confidence.'}
              </p>
              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-6 py-2.5 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold tracking-widest uppercase transition-colors rounded-xs"
                >
                  {isFR ? 'Fermer' : 'Close'}
                </button>
                <a
                  href="https://wa.me/33745031294?text=Bonjour%20Ahlam,%20je%20souhaite%20des%20informations%20sur%20la%20gestion%20locative%20de%20mon%20bien"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 border border-stone-700 hover:border-[#c5a059] text-stone-300 hover:text-white text-xs font-medium tracking-widest uppercase transition-colors inline-flex items-center justify-center gap-2 rounded-xs"
                >
                  <PhoneCall size={14} className="text-[#c5a059]" />
                  <span>WhatsApp Conciergerie</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a059] font-semibold">
                  {isFR ? 'CONCIERGERIE PRIVÉE & GESTION SUR-MESURE' : 'BESPOKE CONCIERGE & ASSET CARE'}
                </span>
                <h2 className="font-caudex text-2xl sm:text-3xl font-normal text-stone-100 mt-1">
                  {isFR ? 'Gestion Locative d’Exception' : 'Luxury Rental Management'}
                </h2>
                <p className="text-xs text-stone-400 font-light mt-2 leading-relaxed">
                  {isFR
                    ? 'Confiez la valorisation et l’intendance de votre villa, riad ou domaine à Cali Signature. Un service d’excellence alliant conciergerie 5 étoiles, préservation de votre patrimoine et optimisation des revenus locatifs.'
                    : 'Entrust the curation and maintenance of your villa, riad, or estate to Cali Signature. An exemplary service combining five-star hospitality, asset protection, and optimized rental returns.'}
                </p>
              </div>

              {/* Service Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 bg-stone-900/80 border border-stone-800 rounded-xs space-y-1">
                  <div className="text-[#c5a059] font-medium flex items-center gap-1.5">
                    <Sparkles size={13} />
                    <span>{isFR ? 'Conciergerie 5*' : '5-Star Concierge'}</span>
                  </div>
                  <p className="text-[11px] text-stone-400 font-light">
                    {isFR ? 'Chefs privés, chauffeurs, majordomes & accueil VIP de chaque voyageur.' : 'Private chefs, chauffeurs, butlers & personalized VIP guest arrivals.'}
                  </p>
                </div>

                <div className="p-3.5 bg-stone-900/80 border border-stone-800 rounded-xs space-y-1">
                  <div className="text-[#c5a059] font-medium flex items-center gap-1.5">
                    <ShieldCheck size={13} />
                    <span>{isFR ? 'Intendance Complète' : 'Property Care'}</span>
                  </div>
                  <p className="text-[11px] text-stone-400 font-light">
                    {isFR ? 'Entretien technique, jardinage, piscines, sécurité & gouvernance 24/7.' : 'Technical maintenance, landscaping, pools, security & 24/7 governance.'}
                  </p>
                </div>

                <div className="p-3.5 bg-stone-900/80 border border-stone-800 rounded-xs space-y-1">
                  <div className="text-[#c5a059] font-medium flex items-center gap-1.5">
                    <Building2 size={13} />
                    <span>{isFR ? 'Rendement Optimisé' : 'Maximized Yield'}</span>
                  </div>
                  <p className="text-[11px] text-stone-400 font-light">
                    {isFR ? 'Diffusion sur réseaux privés exclusifs et reporting transparent.' : 'Discreet marketing to high-net-worth clientele with transparent reporting.'}
                  </p>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-stone-800/80">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                      {isFR ? 'Nom & Prénom *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={isFR ? 'Ex: Alexandre de Montmirail' : 'e.g. John Smith'}
                      className="w-full bg-[#141210] border border-stone-700/80 focus:border-[#c5a059] px-3 py-2 text-xs text-white rounded-xs outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                      {isFR ? 'Téléphone / WhatsApp *' : 'Phone / WhatsApp *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+33 6 12 34 56 78"
                      className="w-full bg-[#141210] border border-stone-700/80 focus:border-[#c5a059] px-3 py-2 text-xs text-white rounded-xs outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                      {isFR ? 'Email professionnel ou personnel *' : 'Email Address *'}
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="alexandre@example.com"
                      className="w-full bg-[#141210] border border-stone-700/80 focus:border-[#c5a059] px-3 py-2 text-xs text-white rounded-xs outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                      {isFR ? 'Type de propriété' : 'Property Type'}
                    </label>
                    <select
                      value={form.propertyType}
                      onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                      className="w-full bg-[#141210] border border-stone-700/80 focus:border-[#c5a059] px-3 py-2 text-xs text-white rounded-xs outline-none transition-colors"
                    >
                      <option value="Villa / Domaine">{isFR ? 'Villa de luxe / Domaine' : 'Luxury Villa / Estate'}</option>
                      <option value="Riad">{isFR ? 'Riad d’exception' : 'Boutique Riad'}</option>
                      <option value="Appartement Penthouse">{isFR ? 'Penthouse / Appartement prestige' : 'Penthouse / Luxury Apartment'}</option>
                      <option value="Autre">{isFR ? 'Autre bien d’exception' : 'Other prestige property'}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                    {isFR ? 'Localisation & précisions sur le bien' : 'Location & Property Details'}
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={
                      isFR
                        ? 'Ex: Villa 5 suites sur le golf d’Amelkis avec piscine chauffée, disponible pour gestion intégrale annuelle...'
                        : 'e.g. 5-bedroom golf villa in Amelkis with heated pool, seeking full-year rental management...'
                    }
                    className="w-full bg-[#141210] border border-stone-700/80 focus:border-[#c5a059] px-3 py-2 text-xs text-white rounded-xs outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[10px] text-stone-500 font-light">
                    {isFR ? 'Confidentialité absolue garantie' : 'Strict confidentiality guaranteed'}
                  </span>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold tracking-widest uppercase transition-colors rounded-xs shadow-md disabled:opacity-50"
                  >
                    <span>{isSubmitting ? (isFR ? 'Envoi en cours...' : 'Sending...') : (isFR ? 'Demander une étude' : 'Request Proposal')}</span>
                    <Send size={12} />
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
