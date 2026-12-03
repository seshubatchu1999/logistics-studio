import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { SERVICES_MEGA_MENU } from '../data/siteData';

export const ServicesPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();

  const allItems = SERVICES_MEGA_MENU.flatMap((col) => [
    ...col.items.map((i) => ({ ...i, category: col.title })),
    ...(col.secondaryGroup
      ? col.secondaryGroup.items.map((i) => ({
          ...i,
          category: col.secondaryGroup!.title,
        }))
      : []),
  ]);

  const activeService = slug
    ? allItems.find((item) => item.slug === `/services/${slug}`)
    : null;

  if (activeService) {
    return (
      <main className="pt-[120px] pb-24 max-w-[1000px] mx-auto px-6 sm:px-10">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-[14px] text-[var(--text-secondary)] hover:text-[var(--accent-blue)] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Services
        </Link>

        <div className="text-[14px] font-semibold text-[var(--brand-secondary)] mb-3">
          {activeService.category}
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
          {activeService.label}
        </h1>
        <p className="text-[17px] leading-[1.7] text-[var(--text-secondary)] mb-12 max-w-[740px]">
          For 14 years, Logistics Studio has delivered {activeService.label.toLowerCase()} exclusively
          for 3PLs, freight forwarders, warehouse operators, and last-mile carriers. Our
          400-engineer team understands both the code and how a load tender, ASN, or freight invoice
          moves through your business.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {[
            'Production experience on BizTalk, Cleo, IBM Sterling & CData',
            'Full X12 coverage: 204, 214, 210, 300, 315, 940, 945, 850, 856, 810',
            'AS2, SFTP/FTPS, VAN & API-to-EDI bridge connectivity',
            'Phased, zero-downtime delivery with 5-step governance',
          ].map((bullet) => (
            <div
              key={bullet}
              className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-[var(--brand-secondary)] shrink-0 mt-0.5" />
              <span className="text-[15px] font-medium">{bullet}</span>
            </div>
          ))}
        </div>

        <Link
          to="/estimate"
          className="inline-flex items-center justify-center px-8 py-4 rounded-full text-[15px] font-semibold bg-[var(--btn-dark-bg)] text-[var(--btn-dark-text)] hover:bg-[var(--accent-blue)] hover:text-white transition-all"
        >
          Estimate Your Project
        </Link>
      </main>
    );
  }

  return (
    <main className="pt-[120px] pb-24 max-w-[1200px] mx-auto px-6 sm:px-10">
      <div className="max-w-[780px] mb-16">
        <div className="text-[14px] text-[var(--brand-secondary)] font-semibold mb-3">
          Services &amp; EDI Capabilities
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
          Six Logistics Service Lines. Ten End-to-End EDI Areas.
        </h1>
        <p className="text-[17px] leading-[1.7] text-[var(--text-secondary)]">
          From EDI strategy, partner onboarding, and mapping to custom platform engineering, staff
          augmentation, AI forecasting, legacy migration, and supply chain sustainability.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {SERVICES_MEGA_MENU.map((col) => (
          <div key={col.title} className="space-y-8">
            <div>
              <h2 className="text-[22px] font-bold mb-5 pb-3 border-b border-[var(--border-color)]">
                {col.title}
              </h2>
              <ul className="space-y-3">
                {col.items.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={item.slug}
                      className="text-[15px] text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {col.secondaryGroup && (
              <div>
                <h2 className="text-[22px] font-bold mb-5 pb-3 border-b border-[var(--border-color)]">
                  {col.secondaryGroup.title}
                </h2>
                <ul className="space-y-3">
                  {col.secondaryGroup.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.slug}
                        className="text-[15px] text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors block"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
};
