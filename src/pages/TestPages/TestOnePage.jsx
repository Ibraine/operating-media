import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import TestLayout from '../../components/TestShared/TestLayout';
import ProtectedPdfModal from '../../components/TestShared/ProtectedPdfModal';
import {
  Sparkles,
  ArrowRight,
  UserCheck,
  Video,
  CalendarDays,
  ShieldCheck,
  Search,
  Users,
  UserSquare2,
  Image,
  Clapperboard,
  Terminal,
  FileText,
  Repeat,
  ChevronDown,
  AlertCircle,
  Check,
  Layers,
  Flame,
  Building2,
  BookOpen,
} from 'lucide-react';
import {
  MASTERCLASS_NOTES,
  TRUST_CAPABILITIES,
  DISCOVERY_FLOW,
  OPPORTUNITY_CARDS,
  OUTCOMES,
  CONTENT_PILLARS,
  AI_CAPABILITIES,
  CURRICULUM_MODULES,
  REPURPOSE_PLATFORMS,
  VIRAL_STRATEGIES,
  COMPLIANCE_PRINCIPLES,
  PRACTICAL_TOOLKIT,
  INSTITUTE_METRICS,
  MASTERCLASS_FAQS,
} from './testOneData';

const MotionDiv = motion.div;

const ICON_MAP = {
  Sparkles,
  UserCheck,
  Video,
  CalendarDays,
  ShieldCheck,
  Search,
  Users,
  UserSquare2,
  Image,
  Clapperboard,
  Terminal,
  FileText,
  Repeat,
  Layers,
  Flame,
};

function RenderIcon({ name, className = 'w-5 h-5' }) {
  const IconComp = ICON_MAP[name] || Sparkles;
  return <IconComp className={className} />;
}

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
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);
  const activeNote = noteId
    ? MASTERCLASS_NOTES.find((item) => item.id === noteId) || null
    : null;

  const handleOpenNote = (note) => {
    navigate(`/ai-content-creation-and-marketing-masterclass/notes/${note.id}`);
  };

  const handleCloseNote = () => {
    navigate('/ai-content-creation-and-marketing-masterclass/');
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
                Your Expertise Deserves a{' '}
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
                Transform your knowledge into engaging digital content. Learn how to use AI, build a recognisable personal brand and create meaningful connections with your audience across social media platforms.
              </p>

              <p className="mt-4 text-xs sm:text-sm font-semibold text-gray-500">
                Designed for Mutual Fund Distributors, financial professionals and aspiring finance creators.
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
                  {/* 1. Top-Left: Instagram Profile */}
                  <MotionDiv
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute z-20 top-2 left-0 w-[195px] p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-gray-100 shadow-[0_18px_36px_-10px_rgba(15,23,42,0.16)]"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-full bg-[#0f172a] border border-[#ECAB00] flex items-center justify-center text-[#ECAB00] text-[9px] font-black shrink-0">
                        MFD
                      </div>
                      <div>
                        <div className="text-[11px] font-black text-[#0f172a] leading-tight">Instagram Profile</div>
                        <div className="text-[9px] font-semibold text-gray-500">Digital Office</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1 text-center text-[9px] font-bold">
                      <div className="py-1 rounded bg-[#fcfaf2] text-[#0f172a]">Who</div>
                      <div className="py-1 rounded bg-[#00D09C]/15 text-emerald-800">SIP</div>
                      <div className="py-1 rounded bg-blue-50 text-[#2563eb]">Myths</div>
                    </div>
                  </MotionDiv>

                  {/* 2. Top-Right: Gemini AI Avatar */}
                  <MotionDiv
                    animate={{ y: [5, -5, 5] }}
                    transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute z-20 top-0 right-0 w-[195px] p-3 rounded-2xl bg-[#0f172a]/95 backdrop-blur-md border border-white/15 text-white shadow-[0_18px_36px_-10px_rgba(15,23,42,0.3)]"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#00D09C]/20 text-[#00D09C]">
                        Gemini AI Avatar
                      </span>
                      <UserSquare2 className="w-3.5 h-3.5 text-[#ECAB00]" />
                    </div>
                    <div className="text-[11px] font-black">AI Presenter</div>
                    <div className="text-[9px] text-gray-300">Likeness + voice ready</div>
                  </MotionDiv>

                  {/* 3. Mid-Left: Reel / Video Preview */}
                  <MotionDiv
                    animate={{ y: [-4, 4, -4] }}
                    transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute z-20 top-1/2 -translate-y-1/2 -left-2 w-[190px] p-3 rounded-2xl bg-[#0f172a]/95 backdrop-blur-md border border-white/15 text-white shadow-[0_18px_36px_-10px_rgba(15,23,42,0.3)]"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-black">Reel Preview</span>
                      <Video className="w-3.5 h-3.5 text-[#ECAB00]" />
                    </div>
                    <div className="px-2 py-1.5 rounded-lg bg-black/45 text-[10px] flex items-center justify-between">
                      <span className="text-gray-200 truncate">&ldquo;3 SIP Mistakes&rdquo;</span>
                      <span className="text-[#00D09C] font-black ml-1">0:45</span>
                    </div>
                  </MotionDiv>

                  {/* 4. Mid-Right: Content Calendar */}
                  <MotionDiv
                    animate={{ y: [4, -4, 4] }}
                    transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute z-20 top-[44%] -translate-y-1/2 -right-2 w-[200px] p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-gray-100 shadow-[0_18px_36px_-10px_rgba(15,23,42,0.16)]"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-black text-[#0f172a]">Content Calendar</span>
                      <CalendarDays className="w-3.5 h-3.5 text-[#ECAB00]" />
                    </div>
                    <div className="grid grid-cols-4 gap-1 text-center text-[9px] font-bold">
                      <div className="py-1 rounded bg-[#fcfaf2] text-[#0f172a]">Mon</div>
                      <div className="py-1 rounded bg-[#fcfaf2] text-[#0f172a]">Wed</div>
                      <div className="py-1 rounded bg-[#fcfaf2] text-[#0f172a]">Fri</div>
                      <div className="py-1 rounded bg-[#0f172a] text-[#ECAB00]">Sun</div>
                    </div>
                  </MotionDiv>

                  {/* 5. Bottom-Left: LinkedIn Post Preview */}
                  <MotionDiv
                    animate={{ y: [-3, 5, -3] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute z-20 bottom-2 left-0 w-[205px] p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-gray-100 shadow-[0_18px_36px_-10px_rgba(15,23,42,0.16)]"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-black text-[#0f172a]">LinkedIn Post</span>
                      <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-[#2563eb]">Authority</span>
                    </div>
                    <p className="text-[10px] text-gray-600 leading-snug">
                      &ldquo;Why staying invested beats timing the market...&rdquo;
                    </p>
                  </MotionDiv>

                  {/* 6. Bottom-Right: AI Prompt Interface */}
                  <MotionDiv
                    animate={{ y: [5, -3, 5] }}
                    transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute z-20 bottom-0 right-0 w-[205px] p-3 rounded-2xl bg-[#0f172a]/95 backdrop-blur-md border border-[#ECAB00]/40 text-white shadow-[0_18px_36px_-10px_rgba(15,23,42,0.3)]"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-black text-[#ECAB00]">AI Prompt</span>
                      <Terminal className="w-3.5 h-3.5 text-[#00D09C]" />
                    </div>
                    <div className="px-2 py-1.5 rounded-lg bg-black/50 text-[9px] font-mono text-gray-200 leading-snug">
                      &gt; 1 SIP idea &rarr; 7 assets...
                    </div>
                  </MotionDiv>
                </div>

                {/* Mobile Fallback Chips Grid Below Center Image */}
                <div className="md:hidden relative z-20 grid grid-cols-2 gap-2.5 w-full mt-5">
                  <div className="p-3 rounded-xl bg-white border border-gray-200 shadow-sm text-xs font-black text-[#0f172a]">Instagram Profile</div>
                  <div className="p-3 rounded-xl bg-[#0f172a] text-[#00D09C] shadow-sm text-xs font-black">Gemini AI Avatar</div>
                  <div className="p-3 rounded-xl bg-[#0f172a] text-white shadow-sm text-xs font-black">Reel / Video Preview</div>
                  <div className="p-3 rounded-xl bg-white border border-gray-200 shadow-sm text-xs font-black text-[#0f172a]">Content Calendar</div>
                  <div className="p-3 rounded-xl bg-white border border-gray-200 shadow-sm text-xs font-black text-[#0f172a]">LinkedIn Post</div>
                  <div className="p-3 rounded-xl bg-[#0f172a] text-[#ECAB00] shadow-sm text-xs font-black">AI Prompt Interface</div>
                </div>
              </div>
            </MotionDiv>
          </div>

          {/* Masterclass Notes Library */}
          <FadeUp delay={0.1} className="mt-10">
            <div className="bg-[#0f172a] rounded-2xl shadow-xl p-5 sm:p-6 border border-white/10">
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-white/10">
                <div className="w-9 h-9 rounded-xl bg-[#ECAB00]/15 border border-[#ECAB00]/30 text-[#ECAB00] flex items-center justify-center shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-['Satoshi',sans-serif] text-base sm:text-lg font-black text-white leading-tight">
                    AI Content &amp; Marketing — Notes &amp; Reference Guides
                  </h2>
                  <p className="text-xs text-gray-400">
                    Click any guide below to read why it&apos;s included and how to apply it
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {MASTERCLASS_NOTES.map((note) => (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => handleOpenNote(note)}
                    className="group text-left p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#ECAB00] transition-all duration-300 flex flex-col justify-between gap-2.5 cursor-pointer"
                  >
                    <div>
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#ECAB00] mb-1">
                        {note.tag}
                      </span>
                      <div className="text-xs sm:text-[13px] font-bold text-white leading-snug group-hover:text-[#ECAB00] transition-colors">
                        {note.title}
                      </div>
                      <p className="mt-1.5 text-[11px] text-gray-300 leading-relaxed font-normal">
                        {note.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#00D09C] pt-2 border-t border-white/10">
                      <span>Open Notes</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ===================== 02. TRUST STRIP — BUILT AROUND YOUR PROFESSION ===================== */}
      <section className="bg-[#fcfaf2] border-y border-gray-200/80 py-12 px-6 lg:px-14 font-['Satoshi',sans-serif]">
        <div className="max-w-[1400px] mx-auto">
          <FadeUp>
            <p className="text-center text-xs sm:text-sm font-black uppercase tracking-[0.18em] text-[#0f172a] mb-7">
              Everything You Need to Build Your Digital Identity.
            </p>
          </FadeUp>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {TRUST_CAPABILITIES.map((cap, idx) => (
              <FadeUp key={cap.label} delay={idx * 0.06}>
                <div className="group relative overflow-hidden flex items-center gap-3 px-4 py-4 rounded-2xl bg-white border border-gray-200 shadow-sm hover:border-[#ECAB00] hover:-translate-y-1 hover:shadow-md transition-all duration-300 h-full">
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-[#ECAB00] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  <div className="w-10 h-10 rounded-xl bg-[#ECAB00]/15 text-[#ECAB00] group-hover:bg-[#ECAB00] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <RenderIcon name={cap.iconName} className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#0f172a] leading-snug">
                    {cap.label}
                  </span>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 03. THE OPPORTUNITY — YOUR DIGITAL PRESENCE ===================== */}
      <section className="bg-white py-14 sm:py-20 px-6 lg:px-14 max-w-[1400px] mx-auto font-['Satoshi',sans-serif]">
        <FadeUp className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#2563eb] animate-ping absolute" />
            <span className="w-2 h-2 rounded-full bg-[#2563eb] relative z-10" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563eb]">
              THE DIGITAL SHIFT
            </span>
          </div>
          <h2 className="font-['Satoshi',sans-serif] text-[28px] sm:text-[38px] lg:text-[44px] font-black text-[#0f172a] leading-[1.12]">
            Your Next Client May Discover You{' '}
            <span className="text-[#ECAB00]">Before They Meet You.</span>
          </h2>
          <p className="mt-4 text-[15px] sm:text-[17px] text-gray-600 font-medium leading-relaxed">
            Today&apos;s audience discovers professionals through digital content, social media conversations and online communities. Your digital presence is an extension of your professional identity. Every educational post, video and interaction creates an opportunity to build familiarity, demonstrate expertise and start meaningful conversations.
          </p>
        </FadeUp>

        {/* Discovery Flow Diagram */}
        <FadeUp delay={0.1}>
          <div className="mt-9 p-4 sm:p-5 rounded-2xl bg-[#0f172a] max-w-4xl mx-auto shadow-lg border border-white/10">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {DISCOVERY_FLOW.map((step, idx) => (
                <React.Fragment key={step}>
                  <span
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-transform hover:scale-105 ${
                      idx === DISCOVERY_FLOW.length - 1
                        ? 'bg-[#ECAB00] text-[#0f172a] font-black'
                        : 'bg-white/10 text-white border border-white/15'
                    }`}
                  >
                    {step}
                  </span>
                  {idx < DISCOVERY_FLOW.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-[#00D09C] shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </FadeUp>

        {/* 3 Opportunity Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {OPPORTUNITY_CARDS.map((card, idx) => (
            <FadeUp key={card.title} delay={idx * 0.08}>
              <div className="group relative overflow-hidden p-7 rounded-[1.5rem] bg-white border border-gray-200 shadow-sm hover:shadow-[0_24px_48px_-12px_rgba(236,171,0,0.2)] hover:border-[#ECAB00]/60 hover:-translate-y-2 transition-all duration-500 h-full">
                <div className="absolute top-0 left-0 w-full h-[4px] bg-[#ECAB00] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#ECAB00] group-hover:bg-[#ECAB00] group-hover:text-white group-hover:scale-110 transition-all duration-300 flex items-center justify-center mb-5">
                  <RenderIcon name={card.iconName} className="w-6 h-6" />
                </div>
                <h3 className="font-['Satoshi',sans-serif] text-xl font-black text-[#0f172a] mb-2">
                  {card.title}
                </h3>
                <p className="text-[15px] text-gray-600 font-medium leading-relaxed">{card.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ===================== 04. WHAT YOU'LL ACHIEVE ===================== */}
      <section
        id="achieve"
        className="bg-[#fcfaf2] border-y border-gray-200/80 py-14 sm:py-20 px-6 lg:px-14 font-['Satoshi',sans-serif]"
      >
        <div className="max-w-[1400px] mx-auto">
          <FadeUp className="max-w-3xl mb-10">
            <h2 className="font-['Satoshi',sans-serif] text-[28px] sm:text-[38px] lg:text-[44px] font-black text-[#0f172a] leading-[1.12]">
              From Financial Expertise to{' '}
              <span className="text-[#ECAB00]">Digital Influence.</span>
            </h2>
            <p className="mt-3 text-[15px] sm:text-[17px] text-gray-600 font-medium leading-relaxed">
              A practical learning experience that connects your professional knowledge with modern content creation.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: 4 Outcome Rows */}
            <div className="lg:col-span-7 space-y-4">
              {OUTCOMES.map((item, idx) => (
                <FadeUp key={item.num} delay={idx * 0.07}>
                  <div className="group p-5 sm:p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:border-[#ECAB00] hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#0f172a] text-[#ECAB00] group-hover:bg-[#ECAB00] group-hover:text-[#0f172a] font-black text-sm flex items-center justify-center shrink-0 transition-colors">
                      {item.num}
                    </div>
                    <div>
                      <h3 className="font-['Satoshi',sans-serif] text-lg font-black text-[#0f172a]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm sm:text-[15px] text-gray-600 font-medium leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>

            {/* Right: Social Media Profile Mockup (/ai-marketing/section4.jfif) */}
            <FadeUp delay={0.15} className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="/ai-marketing/section4.jfif"
                  alt="Professional social media profile mockup with content previews"
                  loading="lazy"
                  className="w-full max-h-[420px] object-cover"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ===================== 05. THE FIVE CONTENT PILLARS ===================== */}
      <section className="bg-white py-14 sm:py-20 px-6 lg:px-14 max-w-[1400px] mx-auto font-['Satoshi',sans-serif]">
        <FadeUp className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="font-['Satoshi',sans-serif] text-[28px] sm:text-[38px] lg:text-[44px] font-black text-[#0f172a]">
            Five Pillars. <span className="text-[#ECAB00]">One Powerful Digital Identity.</span>
          </h2>
          <p className="mt-3 text-[15px] sm:text-[17px] text-gray-600 font-medium leading-relaxed">
            Build a content ecosystem that educates your audience, demonstrates your expertise and creates lasting professional relationships.
          </p>
        </FadeUp>

        {/* 5 Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {CONTENT_PILLARS.map((pillar, idx) => (
            <FadeUp
              key={pillar.num}
              delay={idx * 0.06}
              className={pillar.spanFull ? 'md:col-span-2 lg:col-span-4' : ''}
            >
              <div
                className={`group relative overflow-hidden p-6 rounded-[1.5rem] border shadow-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 h-full ${
                  pillar.spanFull
                    ? 'bg-[#0f172a] text-white border-[#0f172a] hover:shadow-2xl'
                    : 'bg-[#fcfaf2] border-gray-200 hover:border-[#ECAB00] hover:shadow-[0_18px_36px_-10px_rgba(236,171,0,0.2)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-2xl font-black text-[#ECAB00] font-mono">{pillar.num}</span>
                    <span
                      className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                        pillar.spanFull
                          ? 'bg-[#ECAB00] text-[#0f172a]'
                          : 'bg-white text-[#2563eb] border border-blue-100'
                      }`}
                    >
                      {pillar.tag}
                    </span>
                  </div>
                  <h3
                    className={`font-['Satoshi',sans-serif] text-lg font-black mb-2 ${
                      pillar.spanFull ? 'text-white' : 'text-[#0f172a]'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`text-sm font-medium leading-relaxed ${
                      pillar.spanFull ? 'text-gray-300' : 'text-gray-600'
                    }`}
                  >
                    {pillar.desc}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* 70:20:10 Ratio Strip */}
        <FadeUp delay={0.1}>
          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-[#ECAB00] text-[#0f172a] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
            <span className="text-xs font-black uppercase tracking-[0.2em] bg-[#0f172a] text-white px-3 py-1.5 rounded-lg">
              Content Mix Ratio
            </span>
            <div className="text-base sm:text-xl font-black text-center">
              70% Value + 20% Relationship + 10% Business
            </div>
            <span className="text-xs font-bold text-[#0f172a]/80">Value builds trust before enquiries</span>
          </div>
        </FadeUp>
      </section>

      {/* ===================== 06. AI CREATION STUDIO ===================== */}
      <section
        id="ai-studio"
        className="bg-[#fcfaf2] border-y border-gray-200/80 py-14 sm:py-20 px-6 lg:px-14 font-['Satoshi',sans-serif]"
      >
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Side: Capabilities & Copy */}
            <div className="lg:col-span-7">
              <FadeUp className="mb-7">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-3">
                  <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563eb]">
                    Major Differentiator
                  </span>
                </div>
                <h2 className="font-['Satoshi',sans-serif] text-[28px] sm:text-[38px] lg:text-[42px] font-black text-[#0f172a]">
                  Your Ideas. <span className="text-[#ECAB00]">Powered by AI.</span>
                </h2>
                <p className="mt-3 text-[15px] sm:text-[17px] text-gray-600 font-medium leading-relaxed">
                  Discover how modern AI tools can transform your content workflow — from generating ideas and writing scripts to creating professional visuals, avatars and video content.
                </p>
              </FadeUp>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {AI_CAPABILITIES.map((item, idx) => (
                  <FadeUp key={item.title} delay={idx * 0.05}>
                    <div className="group p-4 rounded-2xl bg-white border border-gray-200 shadow-sm hover:border-[#ECAB00] hover:-translate-y-1 transition-all duration-300 h-full">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-lg bg-[#0f172a] text-[#ECAB00] group-hover:bg-[#ECAB00] group-hover:text-[#0f172a] flex items-center justify-center shrink-0 transition-colors">
                          <RenderIcon name={item.iconName} className="w-4 h-4" />
                        </div>
                        <h3 className="font-['Satoshi',sans-serif] text-base font-black text-[#0f172a]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>

            {/* Right Side: Three-Stage AI Avatar Showcase (/ai-marketing/section6.jfif) */}
            <FadeUp delay={0.12} className="lg:col-span-5">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="/ai-marketing/section6.jfif"
                    alt="Three-stage AI Avatar showcase: Avatar Setup, AI-Generated Portrait, AI Video Presenter"
                    loading="lazy"
                    className="w-full max-h-[380px] object-cover"
                  />
                </div>
                <div className="px-1">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#009e91]">
                    Featured AI Showcase
                  </span>
                  <h3 className="font-['Satoshi',sans-serif] text-lg font-black text-[#0f172a] mt-0.5">
                    Create Your Own AI Avatar with Google Gemini
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                    Capture your likeness and voice, generate presenter images and videos, and manage avatar-sharing permissions responsibly.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ===================== 07. MASTERCLASS CURRICULUM ===================== */}
      <section id="curriculum" className="bg-white py-14 sm:py-20 px-6 lg:px-14 max-w-[1400px] mx-auto font-['Satoshi',sans-serif]">
        <FadeUp className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="font-['Satoshi',sans-serif] text-[28px] sm:text-[38px] lg:text-[44px] font-black text-[#0f172a]">
            Everything You Need to <span className="text-[#ECAB00]">Create, Publish &amp; Grow.</span>
          </h2>
          <p className="mt-3 text-[15px] sm:text-[17px] text-gray-600 font-medium leading-relaxed">
            A practical masterclass covering personal branding, AI-powered content creation, social media strategy and digital growth for financial professionals.
          </p>
        </FadeUp>

        {/* Compact 3-Column Curriculum Grid (9 Topics Only) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {CURRICULUM_MODULES.map((mod, idx) => (
            <FadeUp
              key={mod.num}
              delay={idx * 0.04}
              className={idx === CURRICULUM_MODULES.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}
            >
              <div className="group relative overflow-hidden p-5 rounded-2xl bg-[#fcfaf2] border border-gray-200 shadow-xs hover:border-[#ECAB00] hover:bg-white hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex items-center gap-4 h-full">
                <div className="absolute top-0 left-0 w-full h-[3px] bg-[#ECAB00] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                <div className="w-11 h-11 rounded-xl bg-[#0f172a] text-[#ECAB00] group-hover:bg-[#ECAB00] group-hover:text-[#0f172a] flex items-center justify-center shrink-0 transition-colors">
                  <RenderIcon name={mod.iconName} className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono font-bold text-[#ECAB00] block">
                    {mod.num}
                  </span>
                  <h3 className="font-['Satoshi',sans-serif] text-sm sm:text-base font-black text-[#0f172a] leading-snug">
                    {mod.title}
                  </h3>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ===================== 08. ONE IDEA, MULTIPLE PLATFORMS ===================== */}
      <section className="bg-[#fcfaf2] border-y border-gray-200/80 py-14 sm:py-20 px-6 lg:px-14 font-['Satoshi',sans-serif]">
        <div className="max-w-[1400px] mx-auto">
          <FadeUp className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="font-['Satoshi',sans-serif] text-[28px] sm:text-[38px] lg:text-[44px] font-black text-[#0f172a]">
              Create Once. <span className="text-[#ECAB00]">Adapt Everywhere.</span>
            </h2>
            <p className="mt-3 text-[15px] sm:text-[17px] text-gray-600 font-medium">
              Turn a single financial education topic into a complete collection of platform-ready content.
            </p>
          </FadeUp>

          <FadeUp delay={0.05}>
            <div className="max-w-xl mx-auto mb-8 p-5 rounded-2xl bg-[#0f172a] text-white text-center shadow-xl border border-white/10">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ECAB00] mb-1">
                <Layers className="w-4 h-4" />
                <span>Core Idea Example</span>
              </div>
              <div className="text-xl sm:text-2xl font-black">Understanding SIPs</div>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {REPURPOSE_PLATFORMS.map((item, idx) => (
              <FadeUp key={item.platform} delay={idx * 0.06}>
                <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between hover:border-[#ECAB00] hover:-translate-y-1.5 hover:shadow-md transition-all duration-300 h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${item.accent}`}>
                        {item.platform}
                      </span>
                      <span className="text-[11px] font-mono text-gray-400">{item.countLabel}</span>
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm font-bold text-[#0f172a]">
                      {item.formats.map((fmt) => (
                        <li key={fmt} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ECAB00] mt-1.5 shrink-0" />
                          <span>{fmt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.1}>
            <div className="mt-8 text-center">
              <span className="inline-block px-6 py-3 rounded-full bg-[#0f172a] text-[#ECAB00] text-xs sm:text-sm font-black shadow-sm">
                One core idea. Seven content formats. A connected digital presence.
              </span>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ===================== 09. THE PSYCHOLOGY OF VIRAL CONTENT ===================== */}
      <section className="bg-[#0f172a] text-white py-14 sm:py-20 px-6 lg:px-14 font-['Satoshi',sans-serif]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-10">
            {/* Left Content */}
            <FadeUp className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-orange-500/20 to-rose-500/20 border border-orange-500/30 text-orange-300 text-xs font-bold uppercase tracking-[0.2em] mb-4">
                <Flame className="w-3.5 h-3.5" />
                <span>Content Psychology</span>
              </div>
              <h2 className="font-['Satoshi',sans-serif] text-[28px] sm:text-[38px] lg:text-[44px] font-black text-white leading-tight">
                Understand What Makes People{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ECAB00] via-orange-400 to-rose-400">
                  Watch, Engage &amp; Share.
                </span>
              </h2>
              <p className="mt-3 text-[15px] sm:text-[17px] text-gray-300 font-medium leading-relaxed">
                Explore the psychology behind attention, curiosity, relatability and shareability.
              </p>

              {/* Viral Equation Banner */}
              <div className="mt-6 p-5 rounded-2xl bg-gradient-to-r from-orange-500/15 via-[#ECAB00]/15 to-rose-500/15 border border-[#ECAB00]/35">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#ECAB00] mb-1">
                  Core Framework
                </div>
                <div className="text-base sm:text-xl font-black text-white">
                  The Viral Equation: Attention &times; Retention &times; Emotion &times; Shareability
                </div>
              </div>
            </FadeUp>

            {/* Right Visual (/ai-marketing/section9.jfif) */}
            <FadeUp delay={0.12} className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/ai-marketing/section9.jfif"
                  alt="Abstract attention and engagement visual with the Viral Equation"
                  loading="lazy"
                  className="w-full max-h-[340px] object-cover"
                />
              </div>
            </FadeUp>
          </div>

          {/* 10 Viral Strategies Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {VIRAL_STRATEGIES.map((strategy, idx) => (
              <FadeUp key={strategy.title} delay={idx * 0.04}>
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#ECAB00]/60 hover:-translate-y-1 transition-all duration-300 h-full">
                  <span className="text-xs font-mono font-bold text-[#ECAB00] block mb-2">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-['Satoshi',sans-serif] text-sm font-black text-white mb-1.5">
                    {strategy.title}
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed">{strategy.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 10. COMPLIANCE & CREDIBILITY ===================== */}
      <section className="bg-white py-14 sm:py-20 px-6 lg:px-14 max-w-[1400px] mx-auto font-['Satoshi',sans-serif]">
        <FadeUp className="max-w-3xl mb-10">
          <h2 className="font-['Satoshi',sans-serif] text-[28px] sm:text-[38px] lg:text-[44px] font-black text-[#0f172a]">
            Create Content With Confidence &amp;{' '}
            <span className="text-[#ECAB00]">Professional Integrity.</span>
          </h2>
          <p className="mt-3 text-[15px] sm:text-[17px] text-gray-600 font-medium leading-relaxed">
            Build your digital identity around educational communication, transparency and responsible financial content.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COMPLIANCE_PRINCIPLES.map((item, idx) => (
            <FadeUp key={item.title} delay={idx * 0.06}>
              <div className="p-6 rounded-2xl bg-[#fcfaf2] border border-gray-200 hover:border-[#ECAB00] hover:-translate-y-1 transition-all duration-300 h-full">
                <ShieldCheck className="w-7 h-7 text-[#00D09C] mb-3" />
                <h3 className="font-['Satoshi',sans-serif] text-base font-black text-[#0f172a] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 font-medium leading-relaxed">{item.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.1}>
          <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#0f172a] text-white flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#ECAB00] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-gray-200 leading-relaxed">
              <strong className="font-black text-[#ECAB00]">Responsible Communication Note:</strong>{' '}
              Learn the importance of responsible digital communication and professional disclosures in the MFD ecosystem. Participants are encouraged to review all published social media communication against current official AMFI and SEBI guidelines.
            </div>
          </div>
        </FadeUp>
      </section>

      {/* ===================== 11. PRACTICAL EXPERIENCE ===================== */}
      <section className="bg-[#fcfaf2] border-y border-gray-200/80 py-14 sm:py-20 px-6 lg:px-14 font-['Satoshi',sans-serif]">
        <div className="max-w-[1400px] mx-auto">
          <FadeUp className="max-w-3xl mb-10">
            <h2 className="font-['Satoshi',sans-serif] text-[28px] sm:text-[38px] lg:text-[44px] font-black text-[#0f172a]">
              Learn It. Create It. <span className="text-[#ECAB00]">Publish It.</span>
            </h2>
            <p className="mt-3 text-[15px] sm:text-[17px] text-gray-600 font-medium">
              Experience a practical learning journey where every concept connects to an actual content creation task.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Side: Deliverables Checklist */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PRACTICAL_TOOLKIT.map((task, idx) => (
                <FadeUp key={task} delay={idx * 0.03}>
                  <div className="p-4 rounded-xl bg-white border border-gray-200 flex items-center gap-3 shadow-sm hover:border-[#ECAB00] hover:shadow-md transition-all duration-300 h-full">
                    <div className="w-7 h-7 rounded-full bg-[#0f172a] text-[#ECAB00] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#0f172a]">{task}</span>
                  </div>
                </FadeUp>
              ))}
            </div>

            {/* Right Side: Practical Recording Image (/ai-marketing/section11.jfif) */}
            <FadeUp delay={0.12} className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="/ai-marketing/section11.jfif"
                  alt="Professional recording educational financial video with phone, microphone and laptop"
                  loading="lazy"
                  className="w-full max-h-[380px] object-cover"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ===================== 12. ABOUT OPERATING MEDIA ===================== */}
      <section id="about" className="bg-white py-14 sm:py-20 px-6 lg:px-14 max-w-[1400px] mx-auto font-['Satoshi',sans-serif]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Side: Institute Photograph (/ai-marketing/section12.jfif) */}
          <FadeUp className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-xl group">
              <img
                src="/ai-marketing/section12.jfif"
                alt="Operating Media Practical Digital Marketing Classroom & Training Session"
                loading="lazy"
                className="w-full max-h-[360px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </FadeUp>

          {/* Right Side: Introduction & Verified Institute-Wide Metrics */}
          <FadeUp delay={0.12} className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-4">
              <Building2 className="w-3.5 h-3.5 text-[#2563eb]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563eb]">
                About Operating Media
              </span>
            </div>
            <h2 className="font-['Satoshi',sans-serif] text-[28px] sm:text-[38px] lg:text-[42px] font-black text-[#0f172a] leading-tight">
              Learn Digital Marketing From an Institute Built Around{' '}
              <span className="text-[#ECAB00]">Practical Learning.</span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-[17px] text-gray-600 font-medium leading-relaxed">
              Operating Media brings industry-oriented digital marketing education, practical training and expert-led learning together. With a focus on real-world skills, the institute helps learners understand modern digital platforms, content strategies and AI-powered marketing workflows.
            </p>

            <div className="mt-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-400 mb-3">
                Operating Media Institute-Wide Track Record
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {INSTITUTE_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="p-4 rounded-xl bg-[#0f172a] text-center shadow-sm hover:-translate-y-1 transition-transform"
                  >
                    <div className="text-lg sm:text-xl font-black text-[#ECAB00]">{metric.value}</div>
                    <div className="text-[11px] font-semibold text-gray-300 mt-0.5">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ===================== 13. FREQUENTLY ASKED QUESTIONS ===================== */}
      <section
        id="faqs"
        className="bg-[#fcfaf2] border-y border-gray-200/80 py-14 sm:py-20 px-6 lg:px-14 font-['Satoshi',sans-serif]"
      >
        <div className="max-w-4xl mx-auto">
          <FadeUp className="text-center mb-10">
            <h2 className="font-['Satoshi',sans-serif] text-[28px] sm:text-[38px] lg:text-[44px] font-black text-[#0f172a]">
              Frequently Asked <span className="text-[#ECAB00]">Questions</span>
            </h2>
          </FadeUp>

          <div className="space-y-3">
            {MASTERCLASS_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl bg-white border overflow-hidden shadow-sm transition-colors ${
                    isOpen ? 'border-[#ECAB00]' : 'border-gray-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-['Satoshi',sans-serif] text-sm sm:text-base font-black text-[#0f172a]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0f172a] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#ECAB00]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <MotionDiv
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 text-sm text-gray-600 font-medium leading-relaxed border-t border-gray-100 pt-3">
                          {faq.a}
                        </div>
                      </MotionDiv>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {activeNote && (
        <ProtectedPdfModal note={activeNote} onClose={handleCloseNote} />
      )}
    </TestLayout>
  );
};

export default TestOnePage;
