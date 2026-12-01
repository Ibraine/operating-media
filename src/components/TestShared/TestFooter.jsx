import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Globe } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const MASTERCLASS_LINKS = [
  { label: 'AI Content & Marketing', to: '/ai-content-creation-and-marketing-masterclass/' },
  { label: 'Test 2', to: '/test-2' },
  { label: 'Test 3', to: '/test-3' },
  { label: 'Test 4', to: '/test-4' },
];

const SOCIAL_LINKS = [
  { name: 'Facebook', href: 'https://www.facebook.com/operatingmedia/', Icon: FaFacebookF },
  { name: 'Instagram', href: 'https://www.instagram.com/operatingmedia/', Icon: FaInstagram },
  { name: 'X', href: 'https://x.com/OperatingMedia/', Icon: FaXTwitter },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/operating-media', Icon: FaLinkedinIn },
  { name: 'YouTube', href: 'https://www.youtube.com/@operatingmedia', Icon: FaYoutube },
];

const TestFooter = () => {
  return (
    <footer className="bg-[#0f172a] text-white font-['Satoshi',sans-serif] border-t border-white/10">
      <div className="h-1 bg-gradient-to-r from-[#ECAB00] via-[#00D09C] to-[#2563eb]" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-14 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Column 1: Who We Are + operatingmedia.com */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-4 bg-white px-5 py-3 rounded-2xl shadow-sm">
              <img
                src="/images/OM-logo.png"
                alt="Operating Media"
                className="h-12 sm:h-14 w-auto object-contain"
              />
              <span className="text-[#ECAB00] text-xl font-black select-none">×</span>
              <img
                src="/logo/groww-logo.png"
                alt="Groww Mutual Fund"
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#ECAB00] mb-1.5">
                Who We Are
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-md">
                Operating Media is Mumbai&apos;s practical Digital Marketing &amp; AI Training Institute since 2011 — helping professionals, entrepreneurs, and Mutual Fund Distributors build an authentic digital presence.
              </p>
            </div>

            <a
              href="https://www.operatingmedia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#00D09C] hover:text-[#ECAB00] transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>operatingmedia.com</span>
            </a>
          </div>

          {/* Column 2: Middle Masterclass List (All 4 URLs) */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#ECAB00] mb-4">
              Masterclasses
            </h3>
            <ul className="space-y-2.5">
              {MASTERCLASS_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-2.5 text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                  >
                    <span className="w-5 h-5 rounded-md border border-white/15 bg-white/5 group-hover:bg-[#ECAB00] group-hover:border-[#ECAB00] group-hover:text-[#0f172a] flex items-center justify-center transition-colors">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect With Operating Media (Social Links) */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#ECAB00]">
              Connect With Us
            </h3>
            <div className="flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Operating Media on ${social.name}`}
                  className="w-10 h-10 rounded-full bg-white/10 border border-white/10 text-gray-200 hover:bg-[#ECAB00] hover:text-[#0f172a] hover:border-[#ECAB00] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                >
                  {React.createElement(social.Icon, { className: 'w-4 h-4' })}
                </a>
              ))}
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              15+ Years Experience &bull; 16,000+ Students Trained &bull; Andheri &amp; Borivali
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default TestFooter;
