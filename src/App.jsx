import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop/ScrollToTop'; // 
import TopHeader from './components/TopHeader/TopHeader';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import BrochureModal from './components/Models/BrochureModal/BrochureModal';
import FloatingButtons from './components/FloatingButtons/FloatingButtons.jsx';

import Homepage from './pages/Homepage/Homepage.jsx';
import MastersProgram from './pages/MastersProgram/MastersProgram.jsx';
import AdvanceDiploma from './pages/AdvanceProgram/AdvanceDiploma.jsx';
import DiplomaPage from './pages/DiplomaPage/DiplomaPage.jsx';
import PlacementsPage from './pages/PlacementsPage/PlacementsPage.jsx';
import Reviewspage from './pages/Reviewspage/Reviewspage.jsx';
import TestimonialsPage from './pages/TestimonialsPage/TestimonialsPage.jsx';
import Trainer from './pages/Trainer/Trainer.jsx';
import BlogsPage from './pages/BlogsPage/BlogsPage.jsx';
import BlogPostPage from './pages/BlogsPage/BlogPostPage.jsx';
import HireFromUsPage from './pages/HireFromUsPage/HireFromUsPage.jsx';
import ContactPage from './pages/ContactPage/ContactPage.jsx';
import AboutUs from './pages/AboutUs/AboutUs.jsx';
import CaseStudiesPage from './pages/CaseStudiesPage/CaseStudiesPage.jsx';
import UpcomingBatches from './pages/UpcomingBatches/UpcomingBatches.jsx'
import Faq from './pages/Faq/Faq.jsx'
import Gallery from './pages/Gallery/Gallery.jsx'
import PayPerClick from './pages/PayPerClick/PayPerClick.jsx';
import GoogleAnalytics from './pages/GoogleAnalytics/GoogleAnalytics.jsx';
import WordPress from './pages/WordPress/WordPress.jsx';
import SocialMediaOptimization from './pages/SocialMediaOptimization/SocialMediaOptimization.jsx';
import SearchEngineOptimization from './pages/SearchEngineOptimization/SearchEngineOptimization.jsx';
import CorporateTraining from './pages/CorporateTraining/CorporateTraining.jsx'
import TermsConditions from './pages/TermsConditions/TermsConditions.jsx';

// Isolated Co-Branded Masterclass Pages (Operating Media × Groww Mutual Fund)
import MasterclassPage from './pages/Masterclass/MasterclassPage.jsx';




const MASTERCLASS_ROUTE_PREFIXES = [
  '/ai-content-creation-and-marketing',
  '/ai-search-and-digital-discovery',
  '/ai-search-&-digital_discovery',
  '/artificial-intelligence-for-business',
  '/artificial_intelligence-for-business',
  '/lead-generation-and-digital-marketing',
  '/lead-generation-digital_marketing',
];

function App() {
  const location = useLocation();
  const isMasterclassRoute = MASTERCLASS_ROUTE_PREFIXES.some((prefix) =>
    location.pathname.startsWith(prefix)
  );

  return (
    <div className="min-h-screen">
      <ScrollToTop />
      {/* <TopHeader/> */}
      {!isMasterclassRoute && <Navbar />}
      <Routes>
        <Route path="/" element={<Homepage />} />

        <Route path="/courses/masters-program-in-digital-marketing/" element={<MastersProgram />} />
        <Route path="/courses/advance-diploma-in-digital-marketing/" element={<AdvanceDiploma />} />
        <Route path="/courses/diploma-in-digital-marketing/" element={<DiplomaPage />} />
        <Route path="/courses/pay-per-click-management-courses/" element={<PayPerClick />} />
        <Route path="/courses/google-analytics-courses/" element={<GoogleAnalytics />} />
        <Route path="/courses/wordpress-courses/" element={<WordPress />} />
        <Route path="/courses/social-media-optimization-courses/" element={<SocialMediaOptimization />} />
        <Route path="/courses/search-engine-optimization-courses/" element={<SearchEngineOptimization />} />

        {/* <Route path="/placements" element={<PlacementsPage />} /> */}
        <Route path="/testimonials/" element={<TestimonialsPage />} />
        <Route path="/our-trainers/" element={<Trainer />} />




        <Route path="/blogs/" element={<BlogsPage />} />
        <Route path="/blogs/:slug/" element={<BlogPostPage />} />


        <Route path="/hire-from-us/" element={<HireFromUsPage />} />

        <Route path="/contact-us/" element={<ContactPage />} />
        <Route path="/about-us/" element={<AboutUs />} />
        {/* <Route path="/case-studies" element={<CaseStudiesPage />} /> */}
        <Route path="/upcoming-batches/" element={<UpcomingBatches />} />
        <Route path="/frequently-asked-questions/" element={< Faq/>} />
        <Route path="/gallery/" element={<Gallery />} />
        <Route path="/corporate-training/" element={<CorporateTraining />} />
        <Route path="/terms-and-conditions/" element={<TermsConditions />} />

        {/* Isolated & Noindexed Co-Branded Masterclass Routes */}
        <Route
          path="/ai-content-creation-and-marketing-masterclass/"
          element={<MasterclassPage key="ai-content-creation-and-marketing-masterclass" courseSlug="ai-content-creation-and-marketing-masterclass" />}
        />
        <Route
          path="/ai-content-creation-and-marketing-masterclass"
          element={<MasterclassPage key="ai-content-creation-and-marketing-masterclass" courseSlug="ai-content-creation-and-marketing-masterclass" />}
        />
        <Route
          path="/ai-content-creation-and-marketing-masterclass/notes/:noteId"
          element={<MasterclassPage key="ai-content-creation-and-marketing-masterclass" courseSlug="ai-content-creation-and-marketing-masterclass" />}
        />
        <Route
          path="/ai-content-creation-and-marketing-masterclass/notes/:noteId/"
          element={<MasterclassPage key="ai-content-creation-and-marketing-masterclass" courseSlug="ai-content-creation-and-marketing-masterclass" />}
        />
        <Route path="/ai-content-creation-and-marketing/" element={<Navigate to="/ai-content-creation-and-marketing-masterclass/" replace />} />
        <Route path="/ai-content-creation-and-marketing" element={<Navigate to="/ai-content-creation-and-marketing-masterclass/" replace />} />

        {/* Course 2: AI Search & Digital Discovery */}
        <Route
          path="/ai-search-and-digital-discovery/"
          element={<MasterclassPage key="ai-search-and-digital-discovery" courseSlug="ai-search-and-digital-discovery" />}
        />
        <Route
          path="/ai-search-and-digital-discovery"
          element={<MasterclassPage key="ai-search-and-digital-discovery" courseSlug="ai-search-and-digital-discovery" />}
        />
        <Route path="/ai-search-&-digital_discovery" element={<Navigate to="/ai-search-and-digital-discovery/" replace />} />
        <Route path="/ai-search-&-digital_discovery/" element={<Navigate to="/ai-search-and-digital-discovery/" replace />} />

        {/* Course 3: Artificial Intelligence for Business */}
        <Route
          path="/artificial-intelligence-for-business/"
          element={<MasterclassPage key="artificial-intelligence-for-business" courseSlug="artificial-intelligence-for-business" />}
        />
        <Route
          path="/artificial-intelligence-for-business"
          element={<MasterclassPage key="artificial-intelligence-for-business" courseSlug="artificial-intelligence-for-business" />}
        />
        <Route path="/artificial_intelligence-for-business" element={<Navigate to="/artificial-intelligence-for-business/" replace />} />
        <Route path="/artificial_intelligence-for-business/" element={<Navigate to="/artificial-intelligence-for-business/" replace />} />

        {/* Course 4: Lead Generation & Digital Marketing */}
        <Route
          path="/lead-generation-and-digital-marketing/"
          element={<MasterclassPage key="lead-generation-and-digital-marketing" courseSlug="lead-generation-and-digital-marketing" />}
        />
        <Route
          path="/lead-generation-and-digital-marketing"
          element={<MasterclassPage key="lead-generation-and-digital-marketing" courseSlug="lead-generation-and-digital-marketing" />}
        />
        <Route path="/lead-generation-digital_marketing" element={<Navigate to="/lead-generation-and-digital-marketing/" replace />} />
        <Route path="/lead-generation-digital_marketing/" element={<Navigate to="/lead-generation-and-digital-marketing/" replace />} />

        {/* Redirects for legacy location URLs */}
        <Route path="/digital-marketing-courses-in-:slug/" element={<Navigate to="/courses/masters-program-in-digital-marketing/" replace />} />
        <Route path="/digital-marketing-courses-in-:slug" element={<Navigate to="/courses/masters-program-in-digital-marketing/" replace />} />

      </Routes>
      {!isMasterclassRoute && <Footer />}
      {!isMasterclassRoute && <FloatingButtons />}
      {!isMasterclassRoute && <BrochureModal />}
    </div>
  );
}

export default App;