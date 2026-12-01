import React from 'react';
import { Link } from 'react-router-dom';
import TestLayout from '../../components/TestShared/TestLayout';
import {
  TrendingUp,
  BarChart3,
  Target,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  DollarSign,
  Layers,
  Filter,
  Zap,
  MousePointerClick,
  Smartphone,
  Eye,
  RefreshCw
} from 'lucide-react';

const FUNNEL_STAGES = [
  {
    stage: 'Stage 01: Top-of-Funnel',
    title: 'High-Intent Financial Discovery',
    channels: 'Google Search Ads, YouTube Action, High-Traffic Finance Portals',
    objective: 'Capture active searchers looking for "Best Nifty 50 Index Fund", "Low expense ratio mutual funds", or "Direct mutual funds vs Regular".',
    kpis: 'CPC: ₹12 - ₹28 | CTR: 6.8% | Quality Score: 8.5+',
  },
  {
    stage: 'Stage 02: Mid-Funnel',
    title: 'Interactive SIP Calculators & Intent Capture',
    channels: 'Custom Landing Pages, Meta Advantage+ Retargeting, WhatsApp Lead Bots',
    objective: 'Drive engagement through interactive "₹10,000/mo in Nifty vs FD after 10 years" compounding calculators with instant phone/email OTP verification.',
    kpis: 'Calculator Engagement: 42% | Lead Capture Rate: 18.5%',
  },
  {
    stage: 'Stage 03: Bottom-of-Funnel',
    title: 'App Install, Instant KYC & First SIP mandate',
    channels: 'Google App Campaigns (UAC), Branch/AppsFlyer Deep-links, SMS Drops',
    objective: 'Seamless 1-tap app install directly opening the selected fund page with automated UPI AutoPay mandate setup.',
    kpis: 'Install-to-KYC: 54% | KYC-to-First-SIP: 72% | Target CAC: ₹180',
  },
];

const CAMPAIGN_BUDGET_MODELS = [
  {
    tier: 'Sprint Alpha (Monthly ₹5L Ad Spend)',
    reach: '1.2M - 1.8M Targeted Impressions',
    installs: '8,500 - 11,000 App Installs',
    kycCompleted: '4,500+ Verified KYC Users',
    firstSipUsers: '3,200+ Active SIP Mandates',
    blendedCac: '₹156 per First SIP',
  },
  {
    tier: 'Scale Beta (Monthly ₹15L Ad Spend)',
    reach: '4.5M - 6.2M Targeted Impressions',
    installs: '30,000 - 38,000 App Installs',
    kycCompleted: '16,500+ Verified KYC Users',
    firstSipUsers: '11,800+ Active SIP Mandates',
    blendedCac: '₹127 per First SIP',
  },
  {
    tier: 'Domination Gamma (Monthly ₹35L Ad Spend)',
    reach: '12M - 18M Targeted Impressions',
    installs: '80,000 - 105,000 App Installs',
    kycCompleted: '45,000+ Verified KYC Users',
    firstSipUsers: '32,500+ Active SIP Mandates',
    blendedCac: '₹108 per First SIP',
  },
];

const TestTwoPage = () => {
  return (
    <TestLayout title="Track 02: Performance & CAC Engine">
      {/* Top Header */}
      <section className="bg-slate-900 text-white py-10 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
            <Link to="/test" className="hover:text-[#00D09C] transition-colors">
              Overview
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#0072BC] font-semibold">Track 02</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0072BC] bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                Acquisition Framework
              </span>
              <h1 className="text-2xl sm:text-4xl font-bold font-lora mt-2">
                Performance Marketing & CAC Engine
              </h1>
              <p className="mt-2 text-sm text-slate-300 max-w-2xl font-sans">
                Algorithmic ad spend scaling across Google, Meta, and Affiliate networks engineered for lowest blended Cost-Per-Acquired-SIP.
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-2">
              <Link
                to="/test-3"
                className="px-4 py-2.5 rounded-xl bg-[#0072BC] hover:bg-[#005ea6] text-white text-xs font-bold transition-all flex items-center gap-2"
              >
                <span>Jump to Track 03 (Media & Tech)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FUNNEL STAGES ===================== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0072BC]">
            Conversion Architecture
          </span>
          <h2 className="text-xl sm:text-3xl font-bold font-lora text-slate-900 mt-1">
            3-Tier Investor Acquisition Funnel
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FUNNEL_STAGES.map((f, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono font-bold text-[#0072BC] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100 block w-max mb-3">
                  {f.stage}
                </span>
                <h3 className="text-lg font-bold font-lora text-slate-900 mb-2">
                  {f.title}
                </h3>
                <p className="text-xs text-slate-600 font-sans mb-4 leading-relaxed">
                  {f.objective}
                </p>

                <div className="text-xs font-sans space-y-2 pt-3 border-t border-slate-100">
                  <div>
                    <strong className="text-slate-800 block text-[11px] uppercase tracking-wider mb-0.5">
                      Target Channels:
                    </strong>
                    <span className="text-slate-600 font-mono text-[11px]">{f.channels}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 bg-slate-50 p-3 rounded-xl">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Expected Benchmarks:
                </span>
                <span className="text-xs font-bold text-emerald-600 font-mono">{f.kpis}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== BUDGET SCALING MATRIX ===================== */}
      <section className="bg-slate-50 border-y border-slate-200 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00D09C]">
              Media Scopes
            </span>
            <h2 className="text-xl sm:text-3xl font-bold font-lora text-slate-900 mt-1">
              Projected Acquisition Scenarios & CAC Milestones
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 font-sans">
              Dynamic modeling demonstrating economy-of-scale efficiencies as ad spend tiers graduate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAMPAIGN_BUDGET_MODELS.map((m, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-[#0072BC] transition-colors"
              >
                <div className="text-xs font-bold font-mono text-[#0072BC] mb-2">{m.tier}</div>
                <div className="text-2xl font-black font-sans text-slate-950 mb-4">{m.blendedCac}</div>

                <div className="space-y-2.5 text-xs font-sans pt-3 border-t border-slate-100">
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Impressions:</span>
                    <strong className="text-slate-800">{m.reach}</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">App Installs:</span>
                    <strong className="text-slate-800">{m.installs}</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Completed KYC:</span>
                    <strong className="text-emerald-600 font-bold">{m.kycCompleted}</strong>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">New SIP Investors:</span>
                    <strong className="text-[#0072BC] font-bold">{m.firstSipUsers}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Navigation */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="/test-1"
          className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
        >
          <span>← Back to Track 01</span>
        </Link>
        <Link
          to="/test-3"
          className="px-5 py-2.5 rounded-xl bg-[#0072BC] hover:bg-[#005ea6] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-all"
        >
          <span>Next: Track 03 (Media & Tech Stack)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>
    </TestLayout>
  );
};

export default TestTwoPage;
