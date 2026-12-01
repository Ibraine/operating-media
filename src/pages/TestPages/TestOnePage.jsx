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
import { MASTERCLASS_NOTES } from './testOneData';

const MotionDiv = motion.div;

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

const TestOnePage = () => {
  const { noteId } = useParams();
  const [selectedNoteId, setSelectedNoteId] = useState(() => noteId || null);
  const activeNote = selectedNoteId
    ? MASTERCLASS_NOTES.find((item) => item.id === selectedNoteId) || null
    : null;
  const otherNotes = activeNote
    ? MASTERCLASS_NOTES.filter((item) => item.id !== activeNote.id)
    : MASTERCLASS_NOTES;

  const handleOpenNote = (note) => {
    setSelectedNoteId(note.id);
    setTimeout(() => {
      document.getElementById('masterclass-notes')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  };

  const handleCloseNote = () => {
    setSelectedNoteId(null);
  };

  return (
    <TestLayout title="AI Content Creation & Marketing Masterclass">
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
                  AI Content Creation &amp; Marketing Masterclass
                </span>
              </div>

              <h1 className="font-['Satoshi',sans-serif] font-black text-[34px] md:text-[44px] lg:text-[54px] text-[#0f172a] leading-[1.08] tracking-tight">
                Turn Your Financial Expertise Into a{' '}
                <span className="relative inline-block text-[#ECAB00]">
                  Digital Presence.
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
                Explore the official Masterclass notes, AI video &amp; thumbnail prompt guides, and SEBI/AMFI social media checklists below — built to help you create consistent, compliant content with confidence.
              </p>

              <p className="mt-4 text-xs sm:text-sm font-semibold text-gray-500">
                Curated for Mutual Fund Distributors, financial professionals &amp; aspiring finance creators.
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

                {/* Center Hero Image (/ai-marketing/hero.jfif) */}
                <div className="relative z-10 w-[260px] sm:w-[320px] md:w-[340px] rounded-3xl overflow-hidden shadow-[0_25px_55px_-15px_rgba(15,23,42,0.28)] bg-white">
                  <img
                    src="/ai-marketing/hero.jfif"
                    alt="One professional creating an entire digital content ecosystem"
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* Desktop Floating Pop-Ups Flowing Around Center Image */}
                <div className="hidden md:block">
                  {/* 1. Top-Left: Content Calendar */}
                  <MotionDiv
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    onClick={() => handleOpenNote(MASTERCLASS_NOTES[0])}
                    className="absolute z-20 top-2 left-0 w-[195px] p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-gray-100 hover:border-[#ECAB00] shadow-[0_18px_36px_-10px_rgba(15,23,42,0.16)] cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-full bg-[#0f172a] border border-[#ECAB00] flex items-center justify-center text-[#ECAB00] text-[9px] font-black shrink-0">
                        MFD
                      </div>
                      <div>
                        <div className="text-[11px] font-black text-[#0f172a] leading-tight">Content Calendar</div>
                        <div className="text-[9px] font-semibold text-gray-500">Weekly Posting Plan</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1 text-center text-[9px] font-bold">
                      <div className="py-1 rounded bg-[#fcfaf2] text-[#0f172a]">Who</div>
                      <div className="py-1 rounded bg-[#00D09C]/15 text-emerald-800">SIP</div>
                      <div className="py-1 rounded bg-blue-50 text-[#2563eb]">Myths</div>
                    </div>
                  </MotionDiv>

                  {/* 2. Top-Right: Google Flow & AI Video */}
                  <MotionDiv
                    animate={{ y: [5, -5, 5] }}
                    transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
                    onClick={() => handleOpenNote(MASTERCLASS_NOTES[2])}
                    className="absolute z-20 top-0 right-0 w-[195px] p-3 rounded-2xl bg-[#0f172a]/95 backdrop-blur-md border border-white/15 hover:border-[#ECAB00] text-white shadow-[0_18px_36px_-10px_rgba(15,23,42,0.3)] cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#00D09C]/20 text-[#00D09C]">
                        Google Flow AI
                      </span>
                      <UserSquare2 className="w-3.5 h-3.5 text-[#ECAB00]" />
                    </div>
                    <div className="text-[11px] font-black">AI Scene &amp; Avatar</div>
                    <div className="text-[9px] text-gray-300">Script &rarr; video clips ready</div>
                  </MotionDiv>

                  {/* 3. Mid-Left: Psychology of Virality */}
                  <MotionDiv
                    animate={{ y: [-4, 4, -4] }}
                    transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
                    onClick={() => handleOpenNote(MASTERCLASS_NOTES[3])}
                    className="absolute z-20 top-1/2 -translate-y-1/2 -left-2 w-[195px] p-3 rounded-2xl bg-[#0f172a]/95 backdrop-blur-md border border-white/15 hover:border-[#ECAB00] text-white shadow-[0_18px_36px_-10px_rgba(15,23,42,0.3)] cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-black">Virality Hooks</span>
                      <Video className="w-3.5 h-3.5 text-[#ECAB00]" />
                    </div>
                    <div className="px-2 py-1.5 rounded-lg bg-black/45 text-[10px] flex items-center justify-between">
                      <span className="text-gray-200 truncate">&ldquo;3 SIP Mistakes&rdquo;</span>
                      <span className="text-[#00D09C] font-black ml-1">Save</span>
                    </div>
                  </MotionDiv>

                  {/* 4. Mid-Right: SEBI & AMFI Compliance */}
                  <MotionDiv
                    animate={{ y: [4, -4, 4] }}
                    transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
                    onClick={() => handleOpenNote(MASTERCLASS_NOTES[1])}
                    className="absolute z-20 top-[44%] -translate-y-1/2 -right-2 w-[200px] p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-gray-100 hover:border-[#ECAB00] shadow-[0_18px_36px_-10px_rgba(15,23,42,0.16)] cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-black text-[#0f172a]">SEBI &amp; AMFI Rules</span>
                      <CalendarDays className="w-3.5 h-3.5 text-[#ECAB00]" />
                    </div>
                    <div className="grid grid-cols-3 gap-1 text-center text-[9px] font-bold">
                      <div className="py-1 rounded bg-[#fcfaf2] text-[#0f172a]">ARN</div>
                      <div className="py-1 rounded bg-[#00D09C]/15 text-emerald-800">Edu</div>
                      <div className="py-1 rounded bg-[#0f172a] text-[#ECAB00]">Safe</div>
                    </div>
                  </MotionDiv>

                  {/* 5. Bottom-Left: Thumbnail Prompt Guide */}
                  <MotionDiv
                    animate={{ y: [-3, 5, -3] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    onClick={() => handleOpenNote(MASTERCLASS_NOTES[4])}
                    className="absolute z-20 bottom-2 left-0 w-[205px] p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-gray-100 hover:border-[#ECAB00] shadow-[0_18px_36px_-10px_rgba(15,23,42,0.16)] cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-black text-[#0f172a]">Thumbnail Prompts</span>
                      <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-[#2563eb]">AI Design</span>
                    </div>
                    <p className="text-[10px] text-gray-600 leading-snug">
                      &ldquo;High-contrast finance thumbnails in minutes...&rdquo;
                    </p>
                  </MotionDiv>

                  {/* 6. Bottom-Right: Masterclass Notes Library */}
                  <MotionDiv
                    animate={{ y: [5, -3, 5] }}
                    transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                    onClick={() => {
                      document.getElementById('masterclass-notes')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="absolute z-20 bottom-0 right-0 w-[205px] p-3 rounded-2xl bg-[#0f172a]/95 backdrop-blur-md border border-[#ECAB00]/40 hover:border-[#ECAB00] text-white shadow-[0_18px_36px_-10px_rgba(15,23,42,0.3)] cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-black text-[#ECAB00]">Masterclass Notes</span>
                      <Terminal className="w-3.5 h-3.5 text-[#00D09C]" />
                    </div>
                    <div className="px-2 py-1.5 rounded-lg bg-black/50 text-[9px] font-mono text-gray-200 leading-snug">
                      &gt; 5 PDF guides &amp; prompts
                    </div>
                  </MotionDiv>
                </div>

                {/* Mobile Fallback Chips Grid Below Center Image */}
                <div className="md:hidden relative z-20 grid grid-cols-2 gap-2.5 w-full mt-5">
                  <button type="button" onClick={() => handleOpenNote(MASTERCLASS_NOTES[0])} className="p-3 rounded-xl bg-white border border-gray-200 shadow-sm text-xs font-black text-[#0f172a] text-left">Content Calendar</button>
                  <button type="button" onClick={() => handleOpenNote(MASTERCLASS_NOTES[2])} className="p-3 rounded-xl bg-[#0f172a] text-[#00D09C] shadow-sm text-xs font-black text-left">Google Flow AI</button>
                  <button type="button" onClick={() => handleOpenNote(MASTERCLASS_NOTES[3])} className="p-3 rounded-xl bg-[#0f172a] text-white shadow-sm text-xs font-black text-left">Virality Hooks</button>
                  <button type="button" onClick={() => handleOpenNote(MASTERCLASS_NOTES[1])} className="p-3 rounded-xl bg-white border border-gray-200 shadow-sm text-xs font-black text-[#0f172a] text-left">SEBI &amp; AMFI Rules</button>
                  <button type="button" onClick={() => handleOpenNote(MASTERCLASS_NOTES[4])} className="p-3 rounded-xl bg-white border border-gray-200 shadow-sm text-xs font-black text-[#0f172a] text-left">Thumbnail Prompts</button>
                  <a href="#masterclass-notes" className="p-3 rounded-xl bg-[#0f172a] text-[#ECAB00] shadow-sm text-xs font-black text-left">Masterclass Notes</a>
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
                      AI Content &amp; Marketing — Notes &amp; Reference Guides
                    </h2>
                    <p className="text-sm sm:text-base text-gray-600 mt-0.5">
                      Click any guide below to read it right here without leaving the page
                    </p>
                  </div>
                </div>

                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${
                    activeNote ? 'lg:grid-cols-4' : 'lg:grid-cols-5'
                  }`}
                >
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
                        <span>Open Notes</span>
                        <ArrowRight className="w-4 h-4 text-[#00D09C] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  ))}
                </div>

                {activeNote && (
                  <div className="mt-8">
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

export default TestOnePage;
