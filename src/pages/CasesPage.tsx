import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteData';
import {
  CaseStudyVisual,
  DesignBrandingMockup,
  DesignConceptMockup,
  DesignMobileAppMockup,
  DesignWebPlatformMockup,
} from '../components/ShowcaseMockups';

export const CasesPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const activeCase = slug ? CASE_STUDIES.find((c) => c.slug === slug) : null;

  if (activeCase) {
    return (
      <main className="pt-[120px] pb-24 max-w-[1100px] mx-auto px-6 sm:px-10">
        <Link
          to="/cases"
          className="inline-flex items-center gap-2 text-[14px] text-[var(--text-secondary)] hover:text-[var(--accent-blue)] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          All Capabilities &amp; Cases
        </Link>

        <div className="text-[14px] text-[var(--brand-secondary)] font-semibold mb-3">
          {activeCase.client}
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-6 max-w-[820px]">
          {activeCase.title}
        </h1>
        <div className="flex flex-wrap gap-2 mb-10">
          {activeCase.tags.map((tag) => (
            <span
              key={tag}
              className="px-3.5 py-1 rounded-full text-[13px] border border-[var(--border-color)] text-[var(--text-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mb-14">
          <CaseStudyVisual type={activeCase.mockupType} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
          <div>
            <h2 className="text-xl font-bold mb-3">The Challenge</h2>
            <p className="text-[16px] leading-[1.7] text-[var(--text-secondary)]">
              {activeCase.challenge}
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold mb-3">How We Deliver It</h2>
            <p className="text-[16px] leading-[1.7] text-[var(--text-secondary)]">
              {activeCase.solution}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 p-8 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] mb-12">
          <div>
            <h3 className="text-lg font-bold mb-4">Operational Impact</h3>
            <ul className="space-y-3">
              {activeCase.results.map((r) => (
                <li key={r} className="flex items-center gap-3 text-[15px]">
                  <CheckCircle2 className="w-5 h-5 text-[var(--brand-secondary)] shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Platforms &amp; Standards</h3>
            <div className="flex flex-wrap gap-2">
              {activeCase.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-1.5 rounded-full bg-[var(--bg-primary)] border border-[var(--border-color)] text-[14px] font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <Link
          to="/estimate"
          className="inline-flex items-center justify-center px-8 py-4 rounded-full text-[15px] font-semibold bg-[var(--btn-dark-bg)] text-[var(--btn-dark-text)] hover:bg-[var(--accent-blue)] hover:text-white transition-all"
        >
          Scope a Similar Initiative
        </Link>
      </main>
    );
  }

  return (
    <main className="pt-[120px] pb-24 max-w-[1200px] mx-auto px-6 sm:px-10">
      <div className="max-w-[780px] mb-16">
        <div className="text-[14px] text-[var(--brand-secondary)] font-semibold mb-3">Cases</div>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
          EDI Platforms &amp; Logistics Delivery in Production
        </h1>
        <p className="text-[17px] leading-[1.7] text-[var(--text-secondary)]">
          See how 3PLs, freight forwarders, and warehouse operators modernize BizTalk, Cleo, and
          Sterling, eliminate manual re-keying, and apply AI to operational freight data.
        </p>
      </div>

      <div className="space-y-20">
        {CASE_STUDIES.map((cs) => (
          <div key={cs.id} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="text-[14px] text-[var(--brand-secondary)] font-semibold mb-2">
                {cs.client}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">{cs.title}</h2>
              <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed mb-5">
                {cs.summary}
              </p>
              <Link to={`/cases/${cs.slug}`} className="ronas-circle-btn">
                View More
              </Link>
            </div>
            <div className="lg:col-span-7">
              <Link to={`/cases/${cs.slug}`}>
                <CaseStudyVisual type={cs.mockupType} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export const DesignProjectsPage: React.FC = () => (
  <main className="pt-[120px] pb-24 max-w-[1200px] mx-auto px-6 sm:px-10">
    <div className="max-w-[780px] mb-16">
      <div className="text-[14px] text-[var(--brand-secondary)] font-semibold mb-3">
        EDI Capabilities
      </div>
      <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
        The Complete EDI Lifecycle Under One Roof
      </h1>
      <p className="text-[17px] leading-[1.7] text-[var(--text-secondary)]">
        From initial EDI strategy and partner onboarding to X12 mapping, ERP/WMS/TMS integration,
        AS2/SFTP connectivity, compliance testing, and 24/7 managed support.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      <div>
        <DesignMobileAppMockup />
        <h2 className="text-xl font-bold mt-5">1. EDI Strategy &amp; Assessment</h2>
        <p className="text-[14px] text-[var(--text-secondary)] mt-1">
          Full partner, map, VAN fee, and licence audit before platform changes or peak season
        </p>
      </div>
      <div>
        <DesignWebPlatformMockup />
        <h2 className="text-xl font-bold mt-5">2. Trading Partner Onboarding</h2>
        <p className="text-[14px] text-[var(--text-secondary)] mt-1">
          Repeatable 6-step certification from implementation guide to production cutover watch
        </p>
      </div>
      <div>
        <DesignBrandingMockup />
        <h2 className="text-xl font-bold mt-5">3. EDI Mapping &amp; Translation</h2>
        <p className="text-[14px] text-[var(--text-secondary)] mt-1">
          BizTalk, Cleo, IBM Sterling &amp; CData maps tested for split shipments and multi-stop loads
        </p>
      </div>
      <div>
        <DesignConceptMockup />
        <h2 className="text-xl font-bold mt-5">4. ERP, WMS &amp; TMS Integration</h2>
        <p className="text-[14px] text-[var(--text-secondary)] mt-1">
          Database, file, message queue, and API-to-EDI bridges with zero manual re-keying
        </p>
      </div>
    </div>
  </main>
);
