export const MASTERCLASS_HERO = {
  pageTitle: 'AI Content Creation & Marketing Masterclass',
  badge: 'AI Content Creation & Marketing Masterclass',
  headingPrefix: 'Turn Your Financial Expertise Into a',
  headingHighlight: 'Digital Presence.',
  description:
    'Explore the official Masterclass notes, AI video & thumbnail prompt guides, and SEBI/AMFI social media checklists below — built to help you create consistent, compliant content with confidence.',
  audience:
    'Curated for Mutual Fund Distributors, financial professionals & aspiring finance creators.',
  image: '/ai-marketing/hero.jfif',
  imageAlt: 'One professional creating an entire digital content ecosystem',
};

export const MASTERCLASS_HERO_FLOATERS = [
  {
    id: 'content-calendar',
    noteId: 'mfd-calendar',
    variant: 'profile-chips',
    avatarText: 'MFD',
    title: 'Content Calendar',
    subtitle: 'Weekly Posting Plan',
    chips: [
      { label: 'Who', className: 'bg-[#fcfaf2] text-[#0f172a]' },
      { label: 'SIP', className: 'bg-[#00D09C]/15 text-emerald-800' },
      { label: 'Myths', className: 'bg-blue-50 text-[#2563eb]' },
    ],
    positionClass: 'top-2 left-0 w-[195px]',
    cardClass: 'bg-white/95 border-gray-100 shadow-[0_18px_36px_-10px_rgba(15,23,42,0.16)]',
    animateY: [-5, 5, -5],
    duration: 5,
    mobileClass: 'bg-white border border-gray-200 text-[#0f172a]',
  },
  {
    id: 'google-flow-ai',
    noteId: 'google-flow',
    variant: 'dark-badge',
    badge: 'Google Flow AI',
    iconName: 'UserSquare2',
    title: 'AI Scene & Avatar',
    subtitle: 'Script → video clips ready',
    positionClass: 'top-0 right-0 w-[195px]',
    cardClass: 'bg-[#0f172a]/95 border-white/15 text-white shadow-[0_18px_36px_-10px_rgba(15,23,42,0.3)]',
    animateY: [5, -5, 5],
    duration: 5.8,
    mobileClass: 'bg-[#0f172a] text-[#00D09C]',
    mobileLabel: 'Google Flow AI',
  },
  {
    id: 'virality-hooks',
    noteId: 'psychology-virality',
    variant: 'dark-preview',
    title: 'Virality Hooks',
    iconName: 'Video',
    previewLeft: '“3 SIP Mistakes”',
    previewRight: 'Save',
    positionClass: 'top-1/2 -translate-y-1/2 -left-2 w-[195px]',
    cardClass: 'bg-[#0f172a]/95 border-white/15 text-white shadow-[0_18px_36px_-10px_rgba(15,23,42,0.3)]',
    animateY: [-4, 4, -4],
    duration: 6.2,
    mobileClass: 'bg-[#0f172a] text-white',
  },
  {
    id: 'sebi-amfi-rules',
    noteId: 'sebi-amfi-rules',
    variant: 'light-chips',
    title: 'SEBI & AMFI Rules',
    iconName: 'CalendarDays',
    chips: [
      { label: 'ARN', className: 'bg-[#fcfaf2] text-[#0f172a]' },
      { label: 'Edu', className: 'bg-[#00D09C]/15 text-emerald-800' },
      { label: 'Safe', className: 'bg-[#0f172a] text-[#ECAB00]' },
    ],
    positionClass: 'top-[44%] -translate-y-1/2 -right-2 w-[200px]',
    cardClass: 'bg-white/95 border-gray-100 shadow-[0_18px_36px_-10px_rgba(15,23,42,0.16)]',
    animateY: [4, -4, 4],
    duration: 5.4,
    mobileClass: 'bg-white border border-gray-200 text-[#0f172a]',
  },
  {
    id: 'thumbnail-prompts',
    noteId: 'thumbnail-prompt',
    variant: 'light-quote',
    title: 'Thumbnail Prompts',
    badge: 'AI Design',
    quote: '“High-contrast finance thumbnails in minutes...”',
    positionClass: 'bottom-2 left-0 w-[205px]',
    cardClass: 'bg-white/95 border-gray-100 shadow-[0_18px_36px_-10px_rgba(15,23,42,0.16)]',
    animateY: [-3, 5, -3],
    duration: 6,
    mobileClass: 'bg-white border border-gray-200 text-[#0f172a]',
  },
  {
    id: 'masterclass-notes',
    scrollTo: 'masterclass-notes',
    variant: 'dark-terminal',
    title: 'Masterclass Notes',
    iconName: 'Terminal',
    terminalText: '> 8 PDF guides & prompts',
    positionClass: 'bottom-0 right-0 w-[205px]',
    cardClass: 'bg-[#0f172a]/95 border-[#ECAB00]/40 text-white shadow-[0_18px_36px_-10px_rgba(15,23,42,0.3)]',
    animateY: [5, -3, 5],
    duration: 5.2,
    mobileClass: 'bg-[#0f172a] text-[#ECAB00]',
  },
];

export const MASTERCLASS_NOTES_SECTION = {
  heading: 'AI Content & Marketing — Notes & Reference Guides',
  subtitle: 'Click any guide below to read it right here without leaving the page',
  ctaLabel: 'Open Notes',
};

export const STICKY_NAV_ITEMS = [
  { label: 'Overview', href: '#overview' },
  { label: "What You'll Learn", href: '#achieve' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'AI Tools', href: '#ai-studio' },
  { label: 'About Us', href: '#about' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Enquire Now', href: '#enquire', isCta: true },
];

export const MASTERCLASS_NOTES = [
  {
    id: 'mfd-calendar',
    title: 'MFD Social Media Content Calendar Interview',
    tag: 'Content Planning',
    description:
      'Provided to help you build a realistic weekly posting routine. Use these interview insights and prompts to plan consistent investor education without running out of ideas.',
    extendedDescription:
      'This guide breaks down how active Mutual Fund Distributors structure weekly themes across Instagram, LinkedIn, and WhatsApp without spending hours daily. Refer to it whenever you need to map out your 7-day or 30-day calendar, balance educational vs relatable posts, and turn client FAQs into repeatable weekly series.',
    fileUrl: '/ai-marketing/notes/MFD Social Media Content Calendar Interview.pdf',
  },
  {
    id: 'sebi-amfi-rules',
    title: 'SEBI and AMFI Social Media Rules for MFD',
    tag: 'Compliance Guide',
    description:
      'Provided as a regulatory reference for Mutual Fund Distributors. Use this guide to verify ARN disclosures, educational framing, and compliant CTAs before publishing.',
    extendedDescription:
      'Keep this checklist beside you before posting Reels, carousels, WhatsApp statuses, or paid ads about mutual funds and SIPs. It outlines responsible educational wording, mandatory ARN visibility principles, avoiding guaranteed-return claims, and ensuring every piece of digital communication builds trust safely.',
    fileUrl: '/ai-marketing/notes/SEBI & AMFI Rules for MFDs on Social Media.pdf',
  },
  {
    id: 'google-flow',
    title: 'Step by Step Google Flow Scene Generator',
    tag: 'AI Video Workflow',
    description:
      'Provided to help you turn written scripts into AI-generated video scenes. Use this walkthrough to structure prompts, visual cues, and scene transitions inside Google Flow.',
    extendedDescription:
      'Designed for busy financial professionals who want studio-quality visual storytelling without complex editing timelines. Follow the step-by-step instructions to convert short educational scripts into cohesive video clips, maintain visual consistency across scenes, and export B-roll or presenter clips ready for Reels and YouTube Shorts.',
    fileUrl: '/ai-marketing/notes/Step_by_Step_Google_Flow_Scene_Generator.pdf',
  },
  {
    id: 'psychology-virality',
    title: 'The Psychology of Virality — Viral Marketing',
    tag: 'Virality Framework',
    description:
      'Provided to explain why audiences pause, watch, save, and share content. Use these psychological triggers and hook frameworks to boost retention on Reels and Shorts.',
    extendedDescription:
      'Instead of guessing what makes an educational finance post perform, use these proven behavioral frameworks—including open loops, identity mirrors, and scroll-stopping hooks. Apply the techniques inside when scripting your next video or carousel to turn passive scrollers into engaged, save-and-share followers.',
    fileUrl: '/ai-marketing/notes/The Psychology of Virality  Viral marketing.pdf',
  },
  {
    id: 'thumbnail-prompt',
    title: 'Thumbnail Generation Prompt',
    tag: 'AI Prompting',
    description:
      'Provided to help you design high-click visuals using AI image prompts. Use these ready-made templates to generate clean, trustworthy thumbnails for YouTube and Reels.',
    extendedDescription:
      'A strong thumbnail decides whether an investor clicks your educational video or scrolls past it. Copy and customize these structured prompt formulas with your topic, facial expression, and brand colours to produce crisp, high-contrast thumbnails in minutes without needing advanced Photoshop skills.',
    fileUrl: '/ai-marketing/notes/Thumbnail_Generation_Prompt.pdf',
  },
  {
    id: 'ai-avatar-gemini',
    title: 'How to Create an AI Avatar in Google Gemini App',
    tag: 'AI Avatar Guide',
    description:
      'Step-by-step walkthrough to create a consistent, realistic AI presenter avatar in the Google Gemini App for educational finance videos.',
    extendedDescription:
      'Learn how to craft your personal AI presenter using Google Gemini so you can produce clear, trustworthy educational reels and explainer clips without setting up cameras or studio lighting every time.',
    fileUrl: '/ai-marketing/notes/How to Create an AI Avatar in Google Gemini App.pdf',
  },
  {
    id: 'mfd-social-presence',
    title: 'MFDs with Social Media Presence',
    tag: 'Case Studies',
    description:
      'Curated examples of Mutual Fund Distributors actively building visibility, trust, and investor education across digital platforms.',
    extendedDescription:
      'Explore how practicing Mutual Fund Distributors position their digital office, structure educational series, and stay consistent online so you can model proven formats for your own practice.',
    fileUrl: '/ai-marketing/notes/MFDs with Social Media Presence.pdf',
  },
  {
    id: 'verified-mfds-list',
    title: 'Verified MFDs Social Media List',
    tag: 'Reference Directory',
    description:
      'Directory of verified Mutual Fund Distributor social profiles to study real-world branding, bios, and educational content styles.',
    extendedDescription:
      'Use this reference list to benchmark bio clarity, content formats, compliance-friendly hooks, and posting cadence from verified MFDs across Instagram, YouTube, and LinkedIn.',
    fileUrl: '/ai-marketing/notes/Verified MFDs Social Media List.pdf',
  },
];

export const COURSE_INFO_STRIP = [
  { label: 'Learning Format', value: 'Live / Offline / Hybrid' },
  { label: 'Audience', value: 'MFDs & Finance Creators' },
  { label: 'Structure', value: '9 Practical Modules' },
  { label: 'Schedule & Batch', value: 'Confirm on Enquiry' },
];

export const TRUST_CAPABILITIES = [
  { label: 'AI-Powered Creation', iconName: 'Sparkles' },
  { label: 'Personal Branding', iconName: 'UserCheck' },
  { label: 'Reels & Video Content', iconName: 'Video' },
  { label: 'Content Strategy', iconName: 'CalendarDays' },
  { label: 'Responsible Communication', iconName: 'ShieldCheck' },
];

export const DISCOVERY_FLOW = [
  'Content',
  'Discovery',
  'Familiarity',
  'Trust',
  'Conversation',
];

export const OPPORTUNITY_CARDS = [
  {
    title: 'Be Discoverable',
    desc: 'Help your audience find you through educational content and relevant digital platforms.',
    iconName: 'Search',
  },
  {
    title: 'Build Familiarity',
    desc: 'Develop a consistent identity through regular, recognisable communication.',
    iconName: 'Users',
  },
  {
    title: 'Establish Trust',
    desc: 'Share knowledge, explain concepts and create valuable audience experiences.',
    iconName: 'ShieldCheck',
  },
];

export const OUTCOMES = [
  {
    num: '01',
    title: 'Build Your Personal Brand',
    desc: 'Develop your profile, positioning, professional identity and digital presence.',
  },
  {
    num: '02',
    title: 'Create With AI',
    desc: 'Explore AI avatars, visual generation, prompts, scripts and content workflows.',
  },
  {
    num: '03',
    title: 'Master Content Formats',
    desc: 'Create reels, carousels, educational posts, stories and videos.',
  },
  {
    num: '04',
    title: 'Develop a Content Strategy',
    desc: 'Plan content pillars, publishing calendars, platform strategies and audience engagement.',
  },
];

export const CONTENT_PILLARS = [
  {
    num: '01',
    title: 'Education',
    desc: 'Simplify financial concepts, SIPs, compounding and investor awareness.',
    tag: '70% Value Bucket',
  },
  {
    num: '02',
    title: 'Authority',
    desc: 'Demonstrate your knowledge through insights, explanations and professional perspectives.',
    tag: 'Expertise Signal',
  },
  {
    num: '03',
    title: 'Relatability',
    desc: 'Share your journey, experiences, professional personality and everyday stories.',
    tag: '20% Relationship Bucket',
  },
  {
    num: '04',
    title: 'Community',
    desc: 'Encourage conversations, answer common questions and develop audience relationships.',
    tag: 'Two-Way Trust',
  },
  {
    num: '05',
    title: 'Conversion',
    desc: 'Communicate your services and invite appropriate professional enquiries.',
    tag: '10% Business Bucket',
    spanFull: true,
  },
];

export const AI_CAPABILITIES = [
  {
    title: 'AI Avatar',
    desc: 'Create a reusable digital representation of yourself.',
    iconName: 'UserSquare2',
  },
  {
    title: 'AI Images',
    desc: 'Generate professional visuals for content.',
    iconName: 'Image',
  },
  {
    title: 'AI Video',
    desc: 'Explore AI-powered video creation.',
    iconName: 'Clapperboard',
  },
  {
    title: 'Prompt Engineering',
    desc: 'Turn ideas into effective AI instructions.',
    iconName: 'Terminal',
  },
  {
    title: 'Script Generation',
    desc: 'Develop engaging educational scripts.',
    iconName: 'FileText',
  },
  {
    title: 'Content Repurposing',
    desc: 'Adapt one idea into multiple formats.',
    iconName: 'Repeat',
  },
];

export const AVATAR_STAGES = [
  {
    step: 'Stage 01',
    title: 'Avatar Setup',
    desc: 'Capture clear likeness & voice references using Google Gemini workflows and manage avatar-sharing permissions responsibly.',
  },
  {
    step: 'Stage 02',
    title: 'Generated Portrait',
    desc: 'Produce studio-grade, consistent advisor visuals tailored to your brand palette without repeated studio shoots.',
  },
  {
    step: 'Stage 03',
    title: 'Avatar Presenter Video',
    desc: 'Pair educational SIP or compounding scripts with your digital avatar to publish consistent video explainers.',
  },
];

export const CURRICULUM_MODULES = [
  {
    num: '01',
    title: 'Digital Branding & Discovery',
    iconName: 'Search',
  },
  {
    num: '02',
    title: 'Content Pillars & Planning',
    iconName: 'Layers',
  },
  {
    num: '03',
    title: 'Instagram Profile Optimization',
    iconName: 'UserCheck',
  },
  {
    num: '04',
    title: 'LinkedIn & YouTube Marketing',
    iconName: 'Video',
  },
  {
    num: '05',
    title: 'AI Content & Avatar Creation',
    iconName: 'Sparkles',
  },
  {
    num: '06',
    title: 'Multi-Platform Content Marketing',
    iconName: 'Repeat',
  },
  {
    num: '07',
    title: 'Psychology of Viral Content',
    iconName: 'Flame',
  },
  {
    num: '08',
    title: 'Responsible Financial Content',
    iconName: 'ShieldCheck',
  },
  {
    num: '09',
    title: '30-Day Content Strategy',
    iconName: 'CalendarDays',
  },
];

export const REPURPOSE_PLATFORMS = [
  {
    platform: 'Instagram',
    formats: ['Educational Reel', 'Five-Slide Carousel'],
    countLabel: '2 Formats',
    accent: 'text-pink-600 bg-pink-50 border-pink-100',
  },
  {
    platform: 'LinkedIn',
    formats: ['Professional Insight Post'],
    countLabel: '1 Format',
    accent: 'text-[#173B83] bg-[#EAF1FF] border-blue-200',
  },
  {
    platform: 'YouTube',
    formats: ['Educational Short', 'Detailed Explainer Video'],
    countLabel: '2 Formats',
    accent: 'text-red-600 bg-red-50 border-red-100',
  },
  {
    platform: 'WhatsApp',
    formats: ['Educational Status'],
    countLabel: '1 Format',
    accent: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  },
  {
    platform: 'Facebook',
    formats: ['Community Discussion Post'],
    countLabel: '1 Format',
    accent: 'text-blue-700 bg-blue-50 border-blue-200',
  },
];

export const VIRAL_STRATEGIES = [
  {
    title: 'The Send This To Strategy',
    desc: 'Create relatable content audiences want to share.',
  },
  {
    title: 'Open Loop + Delayed Payoff',
    desc: 'Build curiosity and deliver a satisfying explanation.',
  },
  {
    title: 'Strong Perspective',
    desc: 'Develop a recognisable point of view.',
  },
  {
    title: 'Scroll-Stopping Hooks',
    desc: 'Capture attention through an unexpected opening.',
  },
  {
    title: 'Identity Mirror',
    desc: 'Help audiences recognise their own experiences.',
  },
  {
    title: 'Micro-Niche to Mass Emotion',
    desc: 'Begin with a specific audience and connect through universal emotions.',
  },
  {
    title: 'Incomplete List Technique',
    desc: 'Use structured curiosity to encourage continued viewing.',
  },
  {
    title: 'Steal My Framework',
    desc: 'Offer useful, immediately applicable resources.',
  },
  {
    title: 'Content Sequence Strategy',
    desc: 'Build a connected series rather than isolated posts.',
  },
  {
    title: 'Viral Remix Matrix',
    desc: 'Apply attention, retention, emotion and shareability to content planning.',
  },
];

export const COMPLIANCE_PRINCIPLES = [
  {
    title: 'Educational First',
    desc: 'Explain general financial concepts such as SIPs, compounding and diversification.',
  },
  {
    title: 'Transparent Identity',
    desc: 'Display the AMFI-registered Mutual Fund Distributor designation and ARN.',
  },
  {
    title: 'Professional Communication',
    desc: 'Use appropriate claims, language and calls to action.',
  },
  {
    title: 'Responsible Publishing',
    desc: 'Review content before publishing across every platform.',
  },
];

export const PRACTICAL_TOOLKIT = [
  'A professionally optimized Instagram profile',
  'Personal brand bio and positioning statement',
  'Educational content ideas tailored to your audience',
  'AI-generated professional avatar setup',
  'AI-generated visuals ready for social publishing',
  'Reel scripts and scroll-stopping content hooks',
  'LinkedIn authority post template & draft',
  'Multi-platform content calendar',
  'Content repurposing workflow (1 Idea → 7 Formats)',
  'Complete 30-day publishing strategy',
];

export const INSTITUTE_METRICS = [
  { value: '15+', label: 'Years of Experience' },
  { value: '16,000+', label: 'Students Trained' },
  { value: '250+', label: 'Hiring Partners' },
  { value: '4.8★', label: 'Google Rating' },
];

export const MASTERCLASS_FAQS = [
  {
    q: 'Who should attend this masterclass?',
    a: 'This masterclass is designed for Mutual Fund Distributors, financial professionals and individuals interested in AI-powered content creation and digital marketing.',
  },
  {
    q: 'Do I need prior content creation experience?',
    a: 'No prior experience is required. The masterclass introduces the essential concepts of personal branding, content strategy, AI tools and social media content creation in a structured learning journey.',
  },
  {
    q: 'Will I learn AI avatar creation?',
    a: 'Yes. The curriculum includes an introduction to AI avatar creation, AI-generated images, video generation and prompt engineering.',
  },
  {
    q: 'Which platforms will be covered?',
    a: 'Instagram, LinkedIn, YouTube, WhatsApp, Facebook and Snapchat.',
  },
  {
    q: 'Will there be practical assignments?',
    a: 'Yes. The learning framework includes practical content creation activities, profile optimization, content planning and publishing workflows.',
  },
  {
    q: 'Will I receive a certificate?',
    a: 'Please get in touch with our admissions counselors via the enquiry form below for confirmed cohort certification details and format specifications.',
  },
  {
    q: 'How can I enrol?',
    a: 'Submit your details through the registration form below and the Operating Media team will share the upcoming batch information and enrolment steps.',
  },
];
