import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import TestHeader from './TestHeader';
import TestFooter from './TestFooter';

const TestLayout = ({ children, title = 'Operating Media × Groww Mutual Fund' }) => {
  const fullTitle = `${title} | Operating Media × Groww MF`;

  // Enforce dynamic noindex, nofollow for all test routes
  useEffect(() => {
    let metaRobots = document.querySelector('meta[name="robots"]');
    let created = false;
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
      created = true;
    }
    const prevContent = metaRobots.getAttribute('content');
    metaRobots.setAttribute('content', 'noindex, nofollow');

    document.title = fullTitle;

    return () => {
      if (created) {
        metaRobots.remove();
      } else if (prevContent) {
        metaRobots.setAttribute('content', prevContent);
      } else {
        metaRobots.removeAttribute('content');
      }
    };
  }, [fullTitle]);

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfefe] text-slate-900 selection:bg-[#00D09C] selection:text-slate-900">
      <Helmet>
        <title>{fullTitle}</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="googlebot" content="noindex, nofollow" />
      </Helmet>
      <TestHeader />
      <main className="flex-grow">{children}</main>
      <TestFooter />
    </div>
  );
};

export default TestLayout;
