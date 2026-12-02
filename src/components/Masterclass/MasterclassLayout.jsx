import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import MasterclassHeader from './MasterclassHeader';
import MasterclassFooter from './MasterclassFooter';
import ReviewPromptModal from './ReviewPromptModal';

const MasterclassLayout = ({
  children,
  title = 'Operating Media × Groww Mutual Fund',
  navLabel,
  homeTo,
}) => {
  const fullTitle = `${title} | Operating Media × Groww MF`;

  // Enforce dynamic noindex, nofollow for all masterclass routes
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
      <MasterclassHeader navLabel={navLabel || title} homeTo={homeTo} />
      <main className="flex-grow">{children}</main>
      <MasterclassFooter />
      <ReviewPromptModal />
    </div>
  );
};

export default MasterclassLayout;
