export interface ServiceLink {
  label: string;
  slug: string;
  description?: string;
}

export interface MegaMenuColumn {
  title: string;
  items: ServiceLink[];
  secondaryGroup?: {
    title: string;
    items: ServiceLink[];
  };
}

export const SERVICES_MEGA_MENU: MegaMenuColumn[] = [
  {
    title: 'EDI Services',
    items: [
      { label: 'EDI Strategy & Assessment', slug: '/services/edi-strategy-assessment' },
      { label: 'Trading Partner Onboarding', slug: '/services/trading-partner-onboarding' },
      { label: 'EDI Mapping & Translation', slug: '/services/edi-mapping-translation' },
      { label: 'EDI Integration (ERP, WMS, TMS)', slug: '/services/edi-integration' },
      { label: 'Communication & Connectivity', slug: '/services/communication-connectivity' },
      { label: 'Testing, Certification & Compliance', slug: '/services/testing-certification-compliance' },
      { label: 'EDI Support & Monitoring', slug: '/services/edi-support-monitoring' },
      { label: 'Managed EDI Services', slug: '/services/managed-edi-services' },
      { label: 'EDI Migration & Modernization', slug: '/services/edi-migration-modernization' },
    ],
  },
  {
    title: 'Core Services',
    items: [
      { label: 'Strategy & Development', slug: '/services/strategy-development' },
      { label: 'Dedicated Teams / Staff Augmentation', slug: '/services/dedicated-teams' },
      { label: 'AI & Data Science', slug: '/services/ai-data-science' },
      { label: 'Legacy Migration & Modernization', slug: '/services/legacy-migration' },
      { label: 'Supply Chain Sustainability', slug: '/services/supply-chain-sustainability' },
    ],
  },
  {
    title: 'EDI Platforms',
    items: [
      { label: 'BizTalk Server', slug: '/services/biztalk-server' },
      { label: 'Cleo Integration Cloud', slug: '/services/cleo' },
      { label: 'IBM Sterling B2B Integrator', slug: '/services/ibm-sterling' },
      { label: 'CData Connectivity', slug: '/services/cdata' },
      { label: 'AS2, SFTP & VAN Connectivity', slug: '/services/as2-sftp-van' },
      { label: 'API-to-EDI Bridges', slug: '/services/api-edi-bridges' },
    ],
  },
  {
    title: 'X12 Standards',
    items: [
      { label: 'Truckload & LTL (204, 990, 214, 210)', slug: '/services/truckload-ltl-edi' },
      { label: 'Ocean & Intermodal (300, 304, 315)', slug: '/services/ocean-intermodal-edi' },
      { label: 'Warehousing (940, 945, 947, 856)', slug: '/services/warehousing-edi' },
      { label: 'Orders & Finance (850, 810, 820)', slug: '/services/orders-finance-edi' },
      { label: 'Acknowledgments (997, 999, TA1)', slug: '/services/edi-acknowledgments' },
    ],
    secondaryGroup: {
      title: 'Engagement Models',
      items: [
        { label: 'Project Delivery', slug: '/how-we-work' },
        { label: 'Dedicated Engineering Team', slug: '/how-we-work' },
        { label: 'Managed EDI Service', slug: '/pricing' },
      ],
    },
  },
];

export interface CaseStudy {
  id: string;
  slug: string;
  client: string;
  title: string;
  tags: string[];
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  stack: string[];
  mockupType: 'boa' | 'facto' | 'selfcare' | 'food';
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'biztalk-migration',
    slug: 'biztalk-cleo-migration',
    client: 'BizTalk Server & Cleo',
    title: 'Zero-downtime EDI migration across 240+ active trading partners',
    tags: ['edi migration', 'managed service'],
    summary:
      'Phased migration from ageing BizTalk Server environments and legacy VAN mailboxes to modern Cleo B2B orchestration with direct AS2 connectivity.',
    challenge:
      'Legacy EDI ran on unsupported BizTalk versions with fragile custom scripts that only one engineer understood, creating high risk during peak freight seasons.',
    solution:
      'We inventoried every map, partner profile, and qualifier, rebuilt maps on the target platform, ran old and new side by side, and cut over partners in planned waves.',
    results: [
      '240+ trading partners migrated with zero missed loads',
      '42% reduction in annual VAN transmission fees',
      'Full map documentation & 24/7 certificate monitoring',
    ],
    stack: ['BizTalk Server', 'Cleo', 'AS2 / SFTP', 'X12 204 / 214 / 210'],
    mockupType: 'boa',
  },
  {
    id: 'wms-tms-integration',
    slug: 'erp-wms-tms-edi-integration',
    client: 'ERP, WMS & TMS Integration',
    title: 'Automated 940/945 warehouse & 204/214 load tender workflows',
    tags: ['edi integration', 'api bridges'],
    summary:
      'End-to-end integration layer connecting EDI directly to WMS and TMS systems, eliminating manual re-keying of ASNs, load tenders, and freight invoices.',
    challenge:
      'Warehouse and dispatch teams were manually re-typing incoming EDI 204 load tenders and 856 ASNs, causing chargebacks and delayed billing.',
    solution:
      'We engineered automated message queues and API-to-EDI bridges so X12 documents validate, translate, and land directly inside the TMS and WMS in real time.',
    results: [
      '100% elimination of manual ASN & load tender re-keying',
      '99.8% 997/999 acknowledgment compliance',
      'Sub-minute dispatch sync for split & multi-stop loads',
    ],
    stack: ['IBM Sterling B2B', 'CData', 'REST APIs', 'Java / Spring Boot'],
    mockupType: 'facto',
  },
  {
    id: 'ai-freight-forecasting',
    slug: 'ai-freight-exception-forecasting',
    client: 'AI & Data Science',
    title: 'Predictive exception detection & capacity forecasting on operational data',
    tags: ['ai & data science', 'ibm watsonx'],
    summary:
      'Applied AI models built on historical EDI, TMS, and WMS data to predict late deliveries, spot invoice discrepancies, and automate repetitive ops triage.',
    challenge:
      'Freight forwarders and warehouse operators generated massive EDI and telematics datasets that were only used for backward-looking reports.',
    solution:
      'Using operational data already flowing through EDI and TMS/WMS pipelines, we deployed forecasting and anomaly detection models powered by Python and IBM watsonx.',
    results: [
      'Early detection of at-risk shipments 18 hours sooner',
      'Automated freight invoice 210/810 audit matching',
      '65% reduction in repetitive manual exception triage',
    ],
    stack: ['Python', 'IBM watsonx', 'PostgreSQL', 'Terraform'],
    mockupType: 'selfcare',
  },
  {
    id: 'global-partner-onboarding',
    slug: 'trading-partner-onboarding-program',
    client: 'Trading Partner Onboarding',
    title: 'Repeatable certification & compliance engine for 3PLs and retailers',
    tags: ['onboarding', 'compliance'],
    summary:
      'Standardized trading partner onboarding, syntax validation, and retail compliance testing from initial implementation guide to production go-live.',
    challenge:
      'Slow partner onboarding delayed revenue for weeks, while rushed maps triggered costly retailer chargebacks for late or malformed 856 ASNs.',
    solution:
      'We established a repeatable 6-step onboarding pipeline covering profile setup, AS2/SFTP key exchange, edge-case map testing, and 997/999/TA1 verification.',
    results: [
      '3x faster trading partner time-to-live',
      'Zero retailer ASN chargebacks post-certification',
      'Reusable test scripts for rapid spec updates',
    ],
    stack: ['Cleo', 'X12 850 / 856 / 810', 'AS2 / FTPS', 'React Portal'],
    mockupType: 'food',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: string;
  quote: string;
  initials: string;
  avatarBg: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'pillar-1',
    name: 'Logistics Only, 14 Years',
    role: '3PLs, Forwarders & Carriers',
    rating: '14 Yrs',
    quote:
      "We don't split our attention across banking, retail, and healthcare. For 14 years, everything we have learned and built has come from logistics — from load tenders and ASNs to freight invoices.",
    initials: '14',
    avatarBg: '#002ca0',
  },
  {
    id: 'pillar-2',
    name: '400 Domain Engineers',
    role: 'Code + Freight Operations',
    rating: '400+',
    quote:
      'Our 400-engineer team knows Java, Python, React, and EDI mapping — and also knows how a 204 load tender, a 945 warehouse advice, or an 856 ASN moves through your business.',
    initials: '400',
    avatarBg: '#f2652f',
  },
  {
    id: 'pillar-3',
    name: 'Full EDI Lifecycle',
    role: 'Strategy to Managed Ops',
    rating: '10 Areas',
    quote:
      'Strategy, partner onboarding, mapping, ERP/WMS/TMS integration, AS2/SFTP connectivity, compliance testing, 24/7 monitoring, managed service, and migration — all under one roof.',
    initials: 'EDI',
    avatarBg: '#1368f6',
  },
  {
    id: 'pillar-4',
    name: 'Old & New Together',
    role: 'BizTalk, Cleo, Sterling & Cloud',
    rating: 'Zero Risk',
    quote:
      'We keep your legacy BizTalk Server, Cleo, or IBM Sterling systems running smoothly while building what replaces them in planned waves — so live trading is never put at risk.',
    initials: '0%',
    avatarBg: '#081c54',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which EDI platforms and connectivity protocols do you support?',
    answer:
      'We have deep production experience on BizTalk Server (including older environments), Cleo, IBM Sterling B2B Integrator, and CData. For connectivity, we configure and manage AS2 (with certificate tracking and MDN receipts), SFTP/FTPS, VAN mailboxes, direct HTTPS/REST APIs, and API-to-EDI bridges.',
  },
  {
    question: 'Which X12 EDI documents and logistics areas do you handle?',
    answer:
      'We handle Truckload & LTL (204, 990, 214, 210, 211), Ocean & Intermodal (300, 301, 304, 310, 315, 322), Rail & Customs (404, 309), Warehousing (940, 945, 943, 944, 947, 846, 861), Orders & Retail (850, 855, 860, 856, 830, 852), Finance (810, 812, 820), and Acknowledgments (997, 999, TA1).',
  },
  {
    question: 'How can we engage Logistics Studio (Project, Dedicated Team, or Managed Service)?',
    answer:
      'You can work with us in three flexible models and move between them as your needs evolve:\n\n• Project: Fixed scope and timeline for a platform migration, batch of partner onboardings, or new integration.\n• Dedicated Team: Domain-experienced engineers assigned to your priorities for ongoing product work.\n• Managed Service: We own your entire EDI operation—onboarding, mapping, connectivity, and monitoring—under one agreement.',
  },
  {
    question: 'How do you migrate off legacy BizTalk, Cleo, or in-house EDI without breaking live ops?',
    answer:
      'We never do risky big-bang cutovers. We inventory every existing partner, map, and connection, rebuild profiles on the target platform, run old and new side by side, and migrate trading partners across in planned, verified waves.',
  },
  {
    question: 'What is your 5-step delivery process?',
    answer:
      'Every engagement follows five structured steps: 1) Discover (operation, partners, systems, pain points), 2) Plan (scope, priorities, timeline, success metrics), 3) Build (short iterative cycles), 4) Test & Go Live (end-to-end partner testing with real data), and 5) Support & Improve (ongoing monitoring and optimization).',
  },
  {
    question: 'Do you build custom software and AI solutions beyond EDI?',
    answer:
      'Yes. Beyond EDI Services, we offer Strategy & Development (Java/Spring Boot, Python, Ruby on Rails, React, iOS/Android, Terraform), Staff Augmentation from our 400-engineer bench, AI & Data Science (forecasting, exception detection, IBM watsonx), Legacy Modernization, and Supply Chain Sustainability solutions.',
  },
];

export const FOOTER_BOTTOM_LINKS = {
  howWeWork: [
    { label: 'About Logistics Studio', to: '/how-we-work' },
    { label: '5-Step Delivery Process', to: '/how-we-work' },
    { label: 'Engagement Models', to: '/pricing' },
    { label: 'Estimate Project', to: '/estimate' },
  ],
  expertise: [
    '3PLs',
    'Freight Forwarders',
    'Warehouse Operators',
    'Last Mile Carriers',
    'Truckload & LTL',
    'Ocean & Intermodal',
    'Rail & Customs',
    'Retail Compliance',
  ],
  technologiesCol1: ['BizTalk Server', 'Cleo', 'IBM Sterling B2B', 'CData', 'AS2 / SFTP / VAN'],
  technologiesCol2: ['Java / Spring Boot', 'Python / watsonx', 'React / Mobile', 'Terraform'],
};
