import React from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_BOTTOM_LINKS, SERVICES_MEGA_MENU } from '../data/siteData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[var(--bg-primary)] text-[var(--text-primary)] pt-20 pb-12 border-t border-[var(--border-color)]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        {/* Contacts / Get in Touch Header */}
        <div className="mb-16">
          <div className="text-[14px] text-[var(--text-secondary)] mb-3">Contacts</div>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">Get in Touch</h2>
        </div>

        {/* Services Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          {SERVICES_MEGA_MENU.map((col) => (
            <div key={col.title}>
              <h3 className="text-[17px] font-semibold mb-5">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={item.slug}
                      className="text-[14px] text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {col.secondaryGroup && (
                <div className="mt-8">
                  <h3 className="text-[17px] font-semibold mb-4">{col.secondaryGroup.title}</h3>
                  <ul className="space-y-2.5">
                    {col.secondaryGroup.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          to={item.slug}
                          className="text-[14px] text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors block"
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

        <div className="pb-14 border-b border-[var(--border-color)]">
          <Link to="/services" className="ronas-outline-btn px-8 py-3 text-[14px]">
            All services
          </Link>
        </div>

        {/* Bottom 3 Columns: How we work / Expertise / Our technologies */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14 border-b border-[var(--border-color)]">
          <div>
            <h3 className="text-[17px] font-semibold mb-5">How we work</h3>
            <ul className="space-y-2.5">
              {FOOTER_BOTTOM_LINKS.howWeWork.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-[14px] text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[17px] font-semibold mb-5">Logistics Expertise</h3>
            <ul className="space-y-2.5">
              {FOOTER_BOTTOM_LINKS.expertise.map((item) => (
                <li key={item}>
                  <Link
                    to="/cases"
                    className="text-[14px] text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2">
            <h3 className="text-[17px] font-semibold mb-5">Platforms &amp; Stack</h3>
            <div className="grid grid-cols-2 gap-6 mb-8 max-w-[380px]">
              <ul className="space-y-2.5">
                {FOOTER_BOTTOM_LINKS.technologiesCol1.map((tech) => (
                  <li key={tech}>
                    <Link
                      to="/services"
                      className="text-[14px] text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors"
                    >
                      {tech}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {FOOTER_BOTTOM_LINKS.technologiesCol2.map((tech) => (
                  <li key={tech}>
                    <Link
                      to="/services"
                      className="text-[14px] text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors"
                    >
                      {tech}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link to="/blog" className="ronas-outline-btn px-7 py-2.5 text-[14px]">
              X12 Document Standards
            </Link>
          </div>
        </div>

        {/* Contact Details */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 py-14 border-b border-[var(--border-color)]">
          <div>
            <h4 className="text-[17px] font-semibold mb-4">Focus</h4>
            <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">
              Innovate, Automate &amp; Predict
              <br />
              14 Years • Logistics Only
            </p>
          </div>

          <div>
            <h4 className="text-[17px] font-semibold mb-4">Write</h4>
            <ul className="space-y-2 text-[15px] text-[var(--text-secondary)]">
              <li>
                <a
                  href="mailto:hello@logisticsstudio.com"
                  className="hover:text-[var(--accent-blue)] transition-colors"
                >
                  hello@logisticsstudio.com
                </a>
              </li>
              <li>
                <Link to="/estimate" className="hover:text-[var(--accent-blue)] transition-colors">
                  Talk to an EDI Architect
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[17px] font-semibold mb-4">Engineering Scale</h4>
            <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">
              400+ Domain Engineers
              <br />
              3PLs • Forwarders • Warehouses • Carriers
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[13px] text-[var(--text-muted)]">
          <div>
            <p>© 2025 Logistics Studio — Technology for Logistics &amp; EDI.</p>
            <p className="mt-1">Innovate, Automate &amp; Predict • All rights reserved.</p>
          </div>

          <div className="flex flex-wrap gap-6">
            <Link to="/pricing" className="hover:text-[var(--text-primary)] transition-colors">
              Engagement Models
            </Link>
            <Link to="/how-we-work" className="hover:text-[var(--text-primary)] transition-colors">
              Delivery Process
            </Link>
            <button
              type="button"
              onClick={() => alert('Cookie preferences saved.')}
              className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Cookie preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
