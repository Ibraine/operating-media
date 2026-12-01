import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import TestLayout from '../../components/TestShared/TestLayout';
import ProtectedPdfModal from '../../components/TestShared/ProtectedPdfModal';
import {
  ArrowRight,
  Video,
  CalendarDays,
  UserSquare2,
  Terminal,
  BookOpen,
} from 'lucide-react';
import {
  MASTERCLASS_HERO,
  MASTERCLASS_HERO_FLOATERS,
  MASTERCLASS_NOTES,
  MASTERCLASS_NOTES_SECTION,
} from './masterclassData';

const MotionDiv = motion.div;

const FLOATER_ICONS = {
  Video,
  CalendarDays,
  UserSquare2,
  Terminal,
};

function FadeUp({ children, delay = 0, className = '' }) {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </MotionDiv>
  );
}

const MasterclassPage = () => {
  const { noteId } = useParams();
  const [selectedNoteId, setSelectedNoteId] = useState(
    () => noteId || MASTERCLASS_NOTES[0]?.id || null
  );
  const activeNote = selectedNoteId
    ? MASTERCLASS_NOTES.find((item) => item.id === selectedNoteId) || null
    : null;
  const otherNotes = activeNote
    ? MASTERCLASS_NOTES.filter((item) => item.id !== activeNote.id)
    : MASTERCLASS_NOTES;

  const handleOpenNote = (note) => {
    setSelectedNoteId(note.id);
    setTimeout(() => {
      document.getElementById('note-preview-window')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  };

  const handleCloseNote = () => {
    setSelectedNoteId(null);
  };

  const handleFloaterAction = (floater) => {
    if (floater.noteId) {
      const targetNote = MASTERCLASS_NOTES.find((item) => item.id === floater.noteId);
      if (targetNote) handleOpenNote(targetNote);
      return;
    }
    if (floater.scrollTo) {
      document.getElementById(floater.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <TestLayout title={MASTERCLASS_HERO.pageTitle}>
      {/* ===================== 01. HERO — THE FIRST IMPRESSION ===================== */}
      <section
        id="overview"
        className="relative overflow-hidden bg-gradient-to-b from-[#fcfaf2] via-white to-white pt-10 pb-14 sm:pt-14 sm:pb-16 px-6 lg:px-14 font-['Satoshi',sans-serif]"
      >
        <div className="absolute -top-24 -right-24 w-[450px] h-[450px] bg-[#ECAB00]/12 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute bottom-0 -left-24 w-[380px] h-[380px] bg-[#2563eb]/8 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-[1400px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <MotionDiv
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#2563eb] animate-ping absolute" />
                <span className="w-2 h-2 rounded-full bg-[#2563eb] relative z-10" />
                <span className="font-bold text-[11px] md:text-xs text-[#2563eb] uppercase tracking-[0.16em]">
                  {MASTERCLASS_HERO.badge}
                </span>
              </div>

              <h1 className="font-['Satoshi',sans-serif] font-black text-[34px] md:text-[44px] lg:text-[54px] text-[#0f172a] leading-[1.08] tracking-tight">
                {MASTERCLASS_HERO.headingPrefix}{' '}
                <span className="relative inline-block text-[#ECAB00]">
                  {MASTERCLASS_HERO.headingHighlight}
                  <svg
                    className="absolute w-full h-[10px] -bottom-1 left-0 text-[#ECAB00]/35 -z-10"
                    viewBox="0 0 100 10"
                    preserveAspectRatio="none"
                  >
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="transparent" />
                  </svg>
                </span>
              </h1>

              <p className="mt-5 text-[16px] md:text-[18px] text-gray-600 font-medium leading-relaxed max-w-xl">
                {MASTERCLASS_HERO.description}
              </p>

              <p className="mt-4 text-xs sm:text-sm font-semibold text-gray-500">
                {MASTERCLASS_HERO.audience}
              </p>
            </MotionDiv>

            {/* Right Floating Composition: Center Image + 6 Floating Ecosystem Pop-Ups */}
            <MotionDiv
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative w-full min-h-[440px] sm:min-h-[500px] flex flex-col items-center justify-center py-6">
                {/* Decorative Background Ring & Glow (Matches OM Homepage Hero) */}
                <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-[#ECAB00]/15 via-blue-50/50 to-[#2563eb]/10 blur-[2px] z-0 pointer-events-none" />
                <div className="absolute inset-[12%] rounded-full border-2 border-dashed border-[#ECAB00]/30 z-0 pointer-events-none" />
                <div className="absolute bottom-4 left-[18%] right-[18%] h-10 bg-[#0f172a]/10 blur-[20px] rounded-full z-0 pointer-events-none" />

                {/* Center Hero Image */}
                <div className="relative z-10 w-[260px] sm:w-[320px] md:w-[340px] rounded-3xl overflow-hidden shadow-[0_25px_55px_-15px_rgba(15,23,42,0.28)] bg-white">
                  <img
                    src={MASTERCLASS_HERO.image}
                    alt={MASTERCLASS_HERO.imageAlt}
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* Desktop Floating Pop-Ups Flowing Around Center Image */}
                <div className="hidden md:block">
                  {MASTERCLASS_HERO_FLOATERS.map((floater) => {
                    const IconComp = floater.iconName ? FLOATER_ICONS[floater.iconName] : null;
                    return (
                      <MotionDiv
                        key={floater.id}
                        animate={{ y: floater.animateY }}
                        transition={{ duration: floater.duration, repeat: Infinity, ease: 'easeInOut' }}
                        onClick={() => handleFloaterAction(floater)}
                        className={`absolute z-20 ${floater.positionClass} p-3 rounded-2xl backdrop-blur-md border hover:border-[#ECAB00] cursor-pointer transition-colors ${floater.cardClass}`}
                      >
                        {floater.variant === 'profile-chips' && (
                          <>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-7 h-7 rounded-full bg-[#0f172a] border border-[#ECAB00] flex items-center justify-center text-[#ECAB00] text-[9px] font-black shrink-0">
                                {floater.avatarText}
                              </div>
                              <div>
                                <div className="text-[11px] font-black text-[#0f172a] leading-tight">{floater.title}</div>
                                <div className="text-[9px] font-semibold text-gray-500">{floater.subtitle}</div>
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-1 text-center text-[9px] font-bold">
                              {floater.chips.map((chip) => (
                                <div key={chip.label} className={`py-1 rounded ${chip.className}`}>
                                  {chip.label}
                                </div>
                              ))}
                            </div>
                          </>
                        )}

                        {floater.variant === 'dark-badge' && (
                          <>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#00D09C]/20 text-[#00D09C]">
                                {floater.badge}
                              </span>
                              {IconComp && <IconComp className="w-3.5 h-3.5 text-[#ECAB00]" />}
                            </div>
                            <div className="text-[11px] font-black">{floater.title}</div>
                            <div className="text-[9px] text-gray-300">{floater.subtitle}</div>
                          </>
                        )}

                        {floater.variant === 'dark-preview' && (
                          <>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[11px] font-black">{floater.title}</span>
                              {IconComp && <IconComp className="w-3.5 h-3.5 text-[#ECAB00]" />}
                            </div>
                            <div className="px-2 py-1.5 rounded-lg bg-black/45 text-[10px] flex items-center justify-between">
                              <span className="text-gray-200 truncate">{floater.previewLeft}</span>
                              <span className="text-[#00D09C] font-black ml-1">{floater.previewRight}</span>
                            </div>
                          </>
                        )}

                        {floater.variant === 'light-chips' && (
                          <>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[11px] font-black text-[#0f172a]">{floater.title}</span>
                              {IconComp && <IconComp className="w-3.5 h-3.5 text-[#ECAB00]" />}
                            </div>
                            <div className="grid grid-cols-3 gap-1 text-center text-[9px] font-bold">
                              {floater.chips.map((chip) => (
                                <div key={chip.label} className={`py-1 rounded ${chip.className}`}>
                                  {chip.label}
                                </div>
                              ))}
                            </div>
                          </>
                        )}

                        {floater.variant === 'light-quote' && (
                          <>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[11px] font-black text-[#0f172a]">{floater.title}</span>
                              <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-[#2563eb]">
                                {floater.badge}
                              </span>
                            </div>
                            <p className="text-[10px] text-gray-600 leading-snug">{floater.quote}</p>
                          </>
                        )}

                        {floater.variant === 'dark-terminal' && (
                          <>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[11px] font-black text-[#ECAB00]">{floater.title}</span>
                              {IconComp && <IconComp className="w-3.5 h-3.5 text-[#00D09C]" />}
                            </div>
                            <div className="px-2 py-1.5 rounded-lg bg-black/50 text-[9px] font-mono text-gray-200 leading-snug">
                              {floater.terminalText}
                            </div>
                          </>
                        )}
                      </MotionDiv>
                    );
                  })}
                </div>

                {/* Mobile Fallback Chips Grid Below Center Image */}
                <div className="md:hidden relative z-20 grid grid-cols-2 gap-2.5 w-full mt-5">
                  {MASTERCLASS_HERO_FLOATERS.map((floater) => (
                    <button
                      key={floater.id}
                      type="button"
                      onClick={() => handleFloaterAction(floater)}
                      className={`p-3 rounded-xl shadow-sm text-xs font-black text-left ${floater.mobileClass}`}
                    >
                      {floater.mobileLabel || floater.title}
                    </button>
                  ))}
                </div>
              </div>
            </MotionDiv>
          </div>

          {/* Masterclass Notes Library */}
          <div id="masterclass-notes" className="mt-10 scroll-mt-24">
            <FadeUp delay={0.1}>
              <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 border border-gray-200">
                <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-gray-200">
                  <div className="w-11 h-11 rounded-xl bg-[#fcfaf2] border border-[#ECAB00]/40 text-[#b45309] flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-['Satoshi',sans-serif] text-xl sm:text-2xl font-black text-[#0f172a] leading-tight">
                      {MASTERCLASS_NOTES_SECTION.heading}
                    </h2>
                    <p className="text-sm sm:text-base text-gray-600 mt-0.5">
                      {MASTERCLASS_NOTES_SECTION.subtitle}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {otherNotes.map((note) => (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => handleOpenNote(note)}
                      className="group text-left p-5 rounded-2xl bg-[#fcfaf2]/70 hover:bg-white border border-gray-200 hover:border-[#ECAB00] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-3 cursor-pointer"
                    >
                      <div>
                        <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#b45309] mb-1.5">
                          {note.tag}
                        </span>
                        <div className="text-sm sm:text-base font-black text-[#0f172a] leading-snug group-hover:text-[#b45309] transition-colors">
                          {note.title}
                        </div>
                        <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                          {note.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-[#0f172a] group-hover:text-[#b45309] pt-3 border-t border-gray-200/80">
                        <span>{MASTERCLASS_NOTES_SECTION.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4 text-[#00D09C] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  ))}
                </div>

                {activeNote && (
                  <div id="note-preview-window" className="mt-8 scroll-mt-24">
                    <ProtectedPdfModal note={activeNote} onClose={handleCloseNote} inline />
                  </div>
                )}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </TestLayout>
  );
};

export default MasterclassPage;
