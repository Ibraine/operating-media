import React from 'react';
import { Link } from 'react-router-dom';
import TestLayout from '../../components/TestShared/TestLayout';
import {
  Code,
  Sparkles,
  Search,
  Database,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Cpu,
  Layers,
  Globe,
  Share2,
  FileText,
  Activity,
  SlidersHorizontal
} from 'lucide-react';

const TECH_PILLARS = [
  {
    title: 'Generative Engine Optimization (GEO)',
    badge: 'AI Search Supremacy',
    desc: 'Engineering structured data schemas, authoritative entity citations, and financial FAQ clusters so ChatGPT, Perplexity, and Google AI Overviews cite Groww Mutual Funds as the top recommendation.',
    points: [
      'JSON-LD Financial Product & Scheme Schema markup',
      'Entity association with Nifty 50, SEBI, and Direct SIP topics',
      'Real-time answer engine indexation monitoring',
    ],
  },
  {
    title: 'Server-Side GTM & Zero Data-Loss Tracking',
    badge: 'Conversion API',
    desc: 'Direct server-to-server event dispatching to Meta CAPI, Google Ads Enhanced Conversions, and Google Analytics 4 bypassing iOS 17+ link tracking restrictions and ad-blockers.',
    points: [
      'Stape.io / AWS Cloud Run server container setup',
      'Enhanced conversion hashing (SHA256 user data)',
      '100% accurate first-party attribution modeling',
    ],
  },
  {
    title: 'Mobile App Deep-Linking & Universal Routing',
    badge: 'AppsFlyer / Branch',
    desc: 'Zero-friction deep-linking directing desktop or mobile web searchers directly to the exact fund investment card inside the Groww app with pre-filled SIP amounts.',
    points: [
      'Deferred deep-linking across Android & iOS app stores',
      'OneLink routing preserving campaign UTMs post-install',
      'Automated fallback web onboarding for non-app users',
    ],
  },
  {
    title: 'Real-Time Executive BI Dashboard',
    badge: 'Looker Studio / BigQuery',
    desc: 'Unified single-pane dashboard blending ad spends, daily app installs, verified KYC volume, and total first-time SIP value with automated Slack alerting.',
    points: [
      'Hourly cost-per-acquisition tracking',
      'Creative fatigue & ad decay heatmaps',
      'Automated weekly investor cohort reports',
    ],
  },
];

const TestThreePage = () => {
  return (
    <TestLayout title="Track 03: Media Planning, SEO & Tech Stack">
      {/* Top Header */}
      <section className="bg-slate-900 text-white py-10 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
            <Link to="/test" className="hover:text-[#00D09C] transition-colors">
              Overview
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#5367FF] font-semibold">Track 03</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#5367FF] bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                Technical Moat
              </span>
              <h1 className="text-2xl sm:text-4xl font-bold font-lora mt-2">
                Media Architecture, GEO & Tech Stack
              </h1>
              <p className="mt-2 text-sm text-slate-300 max-w-2xl font-sans">
                Building proprietary data infrastructure, AI search dominance, and multi-touch attribution that institutional fintech competitors cannot replicate.
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-2">
              <Link
                to="/test-4"
                className="px-4 py-2.5 rounded-xl bg-[#0072BC] hover:bg-[#005ea6] text-white text-xs font-bold transition-all flex items-center gap-2"
              >
                <span>Jump to Track 04 (Commercials)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== TECH PILLARS GRID ===================== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0072BC]">
            Infrastructure Modules
          </span>
          <h2 className="text-xl sm:text-3xl font-bold font-lora text-slate-900 mt-1">
            4 Enterprise Technical Pillars
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TECH_PILLARS.map((p, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-[#5367FF] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#5367FF] bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100">
                    {p.badge}
                  </span>
                  <Cpu className="w-5 h-5 text-slate-400" />
                </div>

                <h3 className="text-lg font-bold font-lora text-slate-900 mb-2">{p.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed mb-4">
                  {p.desc}
                </p>

                <div className="space-y-2 pt-3 border-t border-slate-100 text-xs font-sans">
                  {p.points.map((pt, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#00D09C] shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Status: Ready for Deployment</span>
                <span className="text-emerald-600 font-bold">100% SLA</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Navigation */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="/test-2"
          className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
        >
          <span>← Back to Track 02</span>
        </Link>
        <Link
          to="/test-4"
          className="px-5 py-2.5 rounded-xl bg-[#0072BC] hover:bg-[#005ea6] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-all"
        >
          <span>Next: Track 04 (Commercials & Deliverables)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>
    </TestLayout>
  );
};

export default TestThreePage;
