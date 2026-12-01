import React from 'react';
import { Link } from 'react-router-dom';
import TestLayout from '../../components/TestShared/TestLayout';
import {
  Briefcase,
  Check,
  Calendar,
  Clock,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  FileCheck,
  CheckCircle2
} from 'lucide-react';

const TIERS = [
  {
    name: 'Pilot 90-Day Sprint',
    target: 'Market validation & Initial CAC discovery',
    fee: '₹1,50,000 / month',
    adSpendRange: 'Ad Spend: Up to ₹10L / mo',
    features: [
      'Google Search & App Campaign Setup',
      'Meta Performance Ads & Retargeting',
      '3 High-Converting SIP Landing Pages',
      'Basic GA4 & GTM Event Setup',
      'Bi-Weekly Performance Reviews',
      'Dedicated Account Strategist',
    ],
  },
  {
    name: 'Growth Scale Retainer',
    recommended: true,
    target: 'Aggressive user acquisition & AUM velocity',
    fee: '₹2,75,000 / month',
    adSpendRange: 'Ad Spend: ₹10L - ₹30L / mo',
    features: [
      'Full Multi-Channel Management (Google + Meta + YouTube)',
      'Server-Side GTM & Meta CAPI Integration',
      'Generative Engine Optimization (GEO) & Schema',
      'Weekly 20+ Ad Creative Iterations & Motion Graphics',
      'Interactive SIP / Wealth Calculators',
      'Weekly Strategy Calls & 24/7 Slack War Room',
      'Branch/AppsFlyer Deep-Link Optimization',
    ],
  },
  {
    name: 'Enterprise Co-Lab',
    target: 'Category domination & Pan-India vernacular expansion',
    fee: '₹4,50,000 / month',
    adSpendRange: 'Ad Spend: ₹30L+ / mo',
    features: [
      'Unlimited Media Management & Programmatic Buying',
      'Vernacular Tier 2/3 Content Engine (6 Languages)',
      'Custom BigQuery & Looker Studio BI Dashboard',
      'Dedicated Creative Pod (2 Designers + 1 Copywriter)',
      'SEBI-Compliant Financial Influencer Co-Marketing',
      'Executive Steering Committee & SLA Guarantees',
    ],
  },
];

const TIMELINE = [
  {
    phase: 'Phase 1 (Days 1 - 15)',
    title: 'Audit, Tracking & Infrastructure Setup',
    items: [
      'Server-side GTM container deployment on AWS/Cloud Run',
      'Branch/AppsFlyer deep-link configuration for mutual fund schemes',
      'Creative blueprinting & first batch of 15 high-converting ad variants',
    ],
  },
  {
    phase: 'Phase 2 (Days 16 - 45)',
    title: 'Alpha Launch & Micro-Cohort Bidding',
    items: [
      'Launch Google Search high-intent campaigns for index & smallcap funds',
      'Meta Advantage+ app install testing across 6 audience cohorts',
      'Continuous daily negative keyword grooming & bid optimization',
    ],
  },
  {
    phase: 'Phase 3 (Days 46 - 75)',
    title: 'CAC Compression & Multi-Channel Scaling',
    items: [
      'Deploy dynamic retargeting for users who dropped off at KYC stage',
      'Scale top-performing creative angles across YouTube and Instagram',
      'Roll out vernacular regional ad sets to capture Tier-2/3 volume',
    ],
  },
  {
    phase: 'Phase 4 (Days 76 - 90)',
    title: 'Quarterly Review & AUM Expansion Blueprint',
    items: [
      'Comprehensive cohort LTV & 90-day SIP retention analysis',
      'Executive presentation with CAC benchmarking & roadmap to 100k SIPs',
      'Contract transition into sustained growth retainer',
    ],
  },
];

const TestFourPage = () => {
  return (
    <TestLayout title="Track 04: Commercials & Deliverables">
      {/* Top Header */}
      <section className="bg-slate-900 text-white py-10 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
            <Link to="/test" className="hover:text-[#00D09C] transition-colors">
              Overview
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#fa8a34] font-semibold">Track 04</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#fa8a34] bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20">
                Engagement Matrix
              </span>
              <h1 className="text-2xl sm:text-4xl font-bold font-lora mt-2">
                Deliverables & Commercial Tiers
              </h1>
              <p className="mt-2 text-sm text-slate-300 max-w-2xl font-sans">
                Predictable, SLA-backed retainer packages and a structured 90-day execution milestone roadmap.
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-2">
              <Link
                to="/contact-us/"
                className="px-5 py-2.5 rounded-xl bg-[#00D09C] hover:bg-[#00b386] text-slate-950 text-xs font-bold transition-all flex items-center gap-2 shadow-sm"
              >
                <span>Initiate Engagement</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== RETAINER PACKAGES ===================== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-8 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0072BC]">
            Commercial Framework
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold font-lora text-slate-900 mt-1">
            Agency Retainer Tiers
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 font-sans">
            Transparent retainer fees with no hidden margins. All ad spend passes through directly to Groww’s billing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TIERS.map((tier, idx) => (
            <div
              key={idx}
              className={`p-6 sm:p-7 rounded-2xl border flex flex-col justify-between transition-all ${
                tier.recommended
                  ? 'bg-gradient-to-b from-white to-blue-50/40 border-[#0072BC] shadow-xl ring-2 ring-[#0072BC]/20 relative'
                  : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              {tier.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#0072BC] text-white text-[11px] font-bold tracking-wider uppercase shadow-xs">
                  Most Popular
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold font-lora text-slate-900 mb-1">{tier.name}</h3>
                <p className="text-xs text-slate-500 font-sans mb-4">{tier.target}</p>

                <div className="text-2xl sm:text-3xl font-black font-sans text-slate-950 mb-1">
                  {tier.fee}
                </div>
                <div className="text-xs font-mono font-medium text-[#0072BC] mb-5">
                  {tier.adSpendRange}
                </div>

                <div className="space-y-2.5 pt-4 border-t border-slate-200/80 text-xs font-sans">
                  {tier.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  to="/contact-us/"
                  className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors ${
                    tier.recommended
                      ? 'bg-[#0072BC] hover:bg-[#005ea6] text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                  }`}
                >
                  <span>Select {tier.name.split(' ')[0]} Scope</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== 90-DAY ROADMAP ===================== */}
      <section className="bg-slate-50 border-y border-slate-200 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#fa8a34]">
              Deployment Timeline
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-lora text-slate-900 mt-1">
              90-Day Execution Roadmap
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 font-sans">
              Structured sprint cycles guaranteeing zero downtime and swift time-to-market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {TIMELINE.map((time, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <span className="text-[11px] font-mono font-bold text-[#fa8a34] bg-orange-50 px-2.5 py-1 rounded-full border border-orange-200 block w-max mb-3">
                  {time.phase}
                </span>
                <h3 className="text-base font-bold font-lora text-slate-900 mb-3">{time.title}</h3>

                <ul className="space-y-2 text-xs font-sans text-slate-600">
                  {time.items.map((it, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0 mt-1.5" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Navigation */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="/test-3"
          className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
        >
          <span>← Back to Track 03</span>
        </Link>
        <Link
          to="/test"
          className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-all"
        >
          <span>Return to Pitch Overview Hub</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>
    </TestLayout>
  );
};

export default TestFourPage;
