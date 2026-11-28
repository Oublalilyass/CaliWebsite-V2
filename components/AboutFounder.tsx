'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Compass, Award, ChevronRight, ChevronDown } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

interface AboutFounderProps {
  language: Language;
  onOpenContact?: () => void;
}

export default function AboutFounder({ language, onOpenContact }: AboutFounderProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const t = translations[language].about;

  return (
    <section id="a-propos" className="py-24 md:py-32 bg-[var(--color-background-alt)] text-[var(--color-text)] relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Large Professional Image of Founder */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative w-full overflow-hidden rounded-xs shadow-2xl bg-[#F7F0E8]">
                <img
                  src="/ahlam_arch.png"
                  alt="Ahlam HAMZAOUI, Fondatrice Cali Signature Real Estate"
                  className="w-full h-auto object-cover filter saturate-[102%]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>

          {/* Right Column: Editorial Presentation & Philosophy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Kicker */}
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
                <span className="w-6 h-[1px] bg-[var(--color-primary)]" />
                <span>{t.kicker}</span>
              </div>

              {/* Title */}
              <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.2] text-[var(--color-heading)] mb-6 text-balance">
                {t.title}
              </h2>

              {/* Founder Quote */}
              <blockquote className="border-l-2 border-[var(--color-primary)] pl-5 my-6 italic font-serif-luxury text-lg sm:text-xl text-[var(--color-text)] leading-relaxed">
                {t.quote}
              </blockquote>

              {/* Premium Body Text */}
              <div className="space-y-4 text-sm sm:text-base text-[var(--color-text)] leading-relaxed font-light">
                <p>{t.p1}</p>
                <p>{t.p2}</p>
              </div>

              {/* Expandable Founder Bio & Commitments */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden pt-6"
                  >
                    <div className="pt-5 border-t border-[var(--color-border)] space-y-6 font-montserrat">
                      {/* Founder Bio */}
                      <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed font-light bg-[var(--color-surface)]/70 border-l-2 border-[var(--color-primary)] p-4 rounded-r-sm">
                        {t.founderBio}
                      </p>

                      {/* NOS ENGAGEMENTS Title + 3 Columns */}
                      <div>
                        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-4">
                          <span className="w-5 h-[1px] bg-[var(--color-primary)]" />
                          <h3>{t.commitmentsTitle}</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                          {t.values.map((v, i) => (
                            <div
                              key={i}
                              className="bg-[var(--color-surface)] p-4 rounded-sm border border-[var(--color-border)]"
                            >
                              <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center mb-3">
                                {i === 0 && <ShieldCheck size={16} />}
                                {i === 1 && <Award size={16} />}
                                {i === 2 && <Compass size={16} />}
                              </div>
                              <h4 className="font-montserrat text-sm font-semibold text-[var(--color-heading)] mb-1.5">
                                {v.title}
                              </h4>
                              <p className="text-xs text-[var(--color-text-muted)] leading-relaxed font-light">
                                {v.desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold px-5 py-3 border border-[var(--color-button)] text-[var(--color-button)] hover:bg-[var(--color-button)] hover:text-[var(--color-button-text)] rounded-sm transition-all duration-300"
                >
                  <span>{isExpanded ? t.less : t.learnMore}</span>
                  {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-medium text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
                >
                  <span>{language === 'FR' ? 'Prendre rendez-vous privé' : 'Book Private Advisory'}</span>
                  <ChevronRight size={14} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
