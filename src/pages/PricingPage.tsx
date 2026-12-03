import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

export const PricingPage: React.FC = () => {
  const models = [
    {
      name: 'Project',
      badge: 'Fixed Scope & Timeline',
      desc: 'Delivered end-to-end by our logistics engineering team with clear milestones and acceptance criteria.',
      goodFor: 'A platform migration, a batch of partner onboardings, or a new ERP/WMS/TMS integration.',
      features: [
        'Fixed scope, timeline & success metrics',
        'EDI assessment, mapping & partner testing',
        'Phased cutover with zero live disruption',
        'Full map & architecture documentation',
      ],
    },
    {
      name: 'Dedicated Team',
      badge: '400-Engineer Logistics Bench',
      desc: 'Experienced logistics and EDI engineers assigned directly to your team, working to your priorities.',
      goodFor: 'Ongoing platform development, customer portals, and long-term product roadmaps.',
      features: [
        'Engineers who already know ASNs & load tenders',
        'Java, Spring Boot, Python, Rails, React & Mobile',
        'Scale team size up or down as workload changes',
        'Productive from Sprint 1 with zero ramp-up',
      ],
    },
    {
      name: 'Managed EDI Service',
      badge: 'Ongoing Outcome Ownership',
      desc: 'We own your entire EDI operation under one agreement with a named team and single point of contact.',
      goodFor: 'Companies wanting reliable 24/7 EDI without hiring and retaining an in-house EDI team.',
      features: [
        'Partner onboarding, mapping & AS2/SFTP certs',
        'Live transaction monitoring & exception fixes',
        '997/999/TA1 tracking & partner follow-up',
        'Predictable monthly, per-partner, or volume model',
      ],
    },
  ];

  return (
    <main className="pt-[120px] pb-24 max-w-[1200px] mx-auto px-6 sm:px-10">
      <div className="max-w-[780px] mb-16">
        <div className="text-[14px] text-[var(--brand-secondary)] font-semibold mb-3">
          Engagement Models
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
          Three Ways to Work With Logistics Studio
        </h1>
        <p className="text-[17px] leading-[1.7] text-[var(--text-secondary)]">
          Start with a fixed-scope project, embed a dedicated logistics engineering squad, or hand
          over your entire EDI operation — and move between models as your needs change.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {models.map((m) => (
          <div
            key={m.name}
            className="p-8 rounded-[24px] border border-[var(--border-color)] bg-[var(--bg-secondary)] flex flex-col justify-between"
          >
            <div>
              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--brand-secondary)] mb-4">
                {m.badge}
              </span>
              <h2 className="text-2xl font-bold mb-3">{m.name}</h2>
              <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed mb-4">
                {m.desc}
              </p>
              <p className="text-[13px] font-medium text-[var(--text-primary)] mb-6">
                Good for: {m.goodFor}
              </p>
              <ul className="space-y-3 mb-8">
                {m.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[14px]">
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent-blue)] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/estimate" className="ronas-outline-btn py-3.5 text-[14px] w-full">
              Discuss {m.name}
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
};

export const HowWeWorkPage: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Discover',
      desc: 'We learn your operation, trading partners, EDI/TMS/WMS systems, error rates, and pain points.',
    },
    {
      num: '02',
      title: 'Plan',
      desc: 'We agree on scope, partner waves, priorities, timeline, and how operational success will be measured.',
    },
    {
      num: '03',
      title: 'Build',
      desc: 'We deliver maps, integrations, and custom software in short cycles so your team sees progress early.',
    },
    {
      num: '04',
      title: 'Test & Go Live',
      desc: 'We test syntax and edge cases with your partners and real-world data, then go live with close production watch.',
    },
    {
      num: '05',
      title: 'Support & Improve',
      desc: 'We stay on to monitor transactions, handle exceptions, renew AS2 certs, and improve either as a managed service or alongside your team.',
    },
  ];

  return (
    <main className="pt-[120px] pb-24 max-w-[1100px] mx-auto px-6 sm:px-10">
      <div className="max-w-[780px] mb-16">
        <div className="text-[14px] text-[var(--brand-secondary)] font-semibold mb-3">
          How We Work
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
          Five Steps From Discovery to Live Operations
        </h1>
        <p className="text-[17px] leading-[1.7] text-[var(--text-secondary)]">
          For 14 years, our 400-engineer team has delivered logistics technology and EDI programs
          with a disciplined, zero-surprise process.
        </p>
      </div>

      <div className="space-y-6 mb-14">
        {steps.map((s) => (
          <div
            key={s.num}
            className="p-8 rounded-[20px] border border-[var(--border-color)] bg-[var(--bg-secondary)] grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            <div className="md:col-span-2 text-3xl font-extrabold text-[var(--brand-secondary)]">
              {s.num}
            </div>
            <div className="md:col-span-10">
              <h2 className="text-2xl font-bold mb-2">{s.title}</h2>
              <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <Link
        to="/estimate"
        className="inline-flex items-center justify-center px-8 py-4 rounded-full text-[15px] font-semibold bg-[var(--btn-dark-bg)] text-[var(--btn-dark-text)] hover:bg-[var(--accent-blue)] hover:text-white transition-all"
      >
        Start Your Assessment
      </Link>
    </main>
  );
};

export const BlogPage: React.FC = () => {
  const standards = [
    {
      area: 'Truckload & LTL',
      docs: '204 Load Tender, 990 Response to Load Tender, 214 Shipment Status, 210 Freight Invoice, 211 Bill of Lading',
    },
    {
      area: 'Ocean & Intermodal',
      docs: '300 Booking Request, 301 Booking Confirmation, 304 Shipping Instructions, 310 Freight Receipt and Invoice, 315 Container Status, 322 Terminal Operations',
    },
    {
      area: 'Rail & Customs',
      docs: '404 Rail Shipment Information, 309 Customs Manifest',
    },
    {
      area: 'Warehousing',
      docs: '940 Warehouse Shipping Order, 945 Warehouse Shipping Advice, 943 Stock Transfer Shipment Advice, 944 Stock Transfer Receipt Advice, 947 Inventory Adjustment, 846 Inventory Advice, 861 Receiving Advice',
    },
    {
      area: 'Orders & Retail',
      docs: '850 Purchase Order, 855 PO Acknowledgment, 860 PO Change, 856 Advance Ship Notice, 830 Planning Schedule, 852 Product Activity',
    },
    {
      area: 'Finance & Acknowledgments',
      docs: '810 Invoice, 812 Credit/Debit Adjustment, 820 Payment & Remittance Advice | 997 Functional, 999 Implementation, TA1 Interchange',
    },
  ];

  return (
    <main className="pt-[120px] pb-24 max-w-[1100px] mx-auto px-6 sm:px-10">
      <div className="max-w-[760px] mb-14">
        <div className="text-[14px] text-[var(--brand-secondary)] font-semibold mb-3">
          Standards &amp; Documents
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
          EDI Standards &amp; Documents We Handle
        </h1>
        <p className="text-[17px] leading-[1.7] text-[var(--text-secondary)]">
          Production-tested X12 mapping and compliance across Truckload, Ocean, Rail, Warehousing,
          Retail, and Finance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {standards.map((s) => (
          <div
            key={s.area}
            className="p-7 rounded-[20px] border border-[var(--border-color)] bg-[var(--bg-secondary)]"
          >
            <div className="text-xs font-semibold text-[var(--brand-secondary)] uppercase tracking-wider mb-2">
              X12 Standard Area
            </div>
            <h2 className="text-xl font-bold mb-3">{s.area}</h2>
            <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed">{s.docs}</p>
          </div>
        ))}
      </div>
    </main>
  );
};
