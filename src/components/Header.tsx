import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X, ChevronDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { SERVICES_MEGA_MENU } from '../data/siteData';
import { RonasSwirlIcon, RonasWordmark } from './RonasLogo';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [howWeWorkOpen, setHowWeWorkOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileHowOpen, setMobileHowOpen] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const howCloseTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaMenuOpen(false);
    setHowWeWorkOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleMegaEnter = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setHowWeWorkOpen(false);
    setMegaMenuOpen(true);
  };

  const handleMegaLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setMegaMenuOpen(false);
    }, 150);
  };

  const handleHowEnter = () => {
    if (howCloseTimeoutRef.current) {
      window.clearTimeout(howCloseTimeoutRef.current);
      howCloseTimeoutRef.current = null;
    }
    setMegaMenuOpen(false);
    setHowWeWorkOpen(true);
  };

  const handleHowLeave = () => {
    howCloseTimeoutRef.current = window.setTimeout(() => {
      setHowWeWorkOpen(false);
    }, 150);
  };

  const howWeWorkLinks = [
    { label: 'Delivery Process', to: '/how-we-work' },
    { label: 'Engagement Models', to: '/pricing' },
    { label: 'EDI Capabilities', to: '/design-projects' },
    { label: 'Standards & Insights', to: '/blog' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || megaMenuOpen
          ? 'bg-[var(--header-bg)] backdrop-blur-md border-b border-[var(--border-color)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 h-[80px] flex items-center justify-between">
        {/* Left Logo: Swirl at top, Ronas. on scroll */}
        <Link
          to="/"
          className="flex items-center gap-2 text-[var(--text-primary)] hover:opacity-85 transition-opacity min-w-[130px]"
          aria-label="Logistics Studio Home"
        >
          <RonasWordmark />
        </Link>

        {/* Desktop Nav — 3 items: Services v, How We Work v, Why Us */}
        <nav className="hidden lg:flex items-center gap-10 text-[15px] font-medium">
          <div
            className="relative"
            onMouseEnter={handleMegaEnter}
            onMouseLeave={handleMegaLeave}
          >
            <button
              type="button"
              onClick={() => setMegaMenuOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 py-2 transition-colors cursor-pointer ${
                megaMenuOpen || location.pathname.startsWith('/services')
                  ? 'text-[var(--accent-blue)]'
                  : 'text-[var(--text-primary)] hover:text-[var(--accent-blue)]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  megaMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          <div
            className="relative"
            onMouseEnter={handleHowEnter}
            onMouseLeave={handleHowLeave}
          >
            <button
              type="button"
              onClick={() => setHowWeWorkOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 py-2 transition-colors cursor-pointer ${
                howWeWorkOpen || location.pathname === '/how-we-work'
                  ? 'text-[var(--accent-blue)]'
                  : 'text-[var(--text-primary)] hover:text-[var(--accent-blue)]'
              }`}
            >
              <span>How We Work</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  howWeWorkOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {howWeWorkOpen && (
              <div className="absolute left-0 top-full pt-2 w-56 z-50">
                <div className="rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] shadow-[var(--shadow-soft)] py-2">
                  {howWeWorkLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setHowWeWorkOpen(false)}
                      className={`block px-4 py-2.5 text-[14px] transition-colors ${
                        location.pathname === item.to
                          ? 'text-[var(--accent-blue)] bg-[var(--bg-secondary)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--accent-blue)] hover:bg-[var(--bg-secondary)]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/cases"
            className={`py-2 transition-colors ${
              location.pathname === '/cases'
                ? 'text-[var(--accent-blue)]'
                : 'text-[var(--text-primary)] hover:text-[var(--accent-blue)]'
            }`}
          >
            Why Us
          </Link>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle Pill */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className={`relative w-[54px] h-[28px] rounded-full transition-colors duration-300 flex items-center px-1 cursor-pointer ${
              theme === 'dark' ? 'bg-[#1e2436]' : 'bg-[#14171f]'
            }`}
          >
            <span
              className={`w-[20px] h-[20px] rounded-full bg-white flex items-center justify-center transition-transform duration-300 ${
                theme === 'dark' ? 'translate-x-[26px]' : 'translate-x-0'
              }`}
            >
              {theme === 'dark' ? (
                <Moon className="w-3 h-3 text-[#14171f]" />
              ) : (
                <Sun className="w-3 h-3 text-[#14171f]" />
              )}
            </span>
          </button>

          {/* Estimate Project CTA */}
          <Link
            to="/estimate"
            className="hidden sm:inline-flex items-center justify-center px-6 py-3 rounded-full text-[14px] font-semibold bg-[var(--btn-dark-bg)] text-[var(--btn-dark-text)] hover:bg-[var(--accent-blue)] hover:text-white transition-all duration-200"
          >
            Estimate Project
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop Services Mega Menu */}
      {megaMenuOpen && (
        <div
          onMouseEnter={handleMegaEnter}
          onMouseLeave={handleMegaLeave}
          className="hidden lg:block absolute left-0 right-0 top-[80px] bg-[var(--bg-primary)] border-b border-[var(--border-color)] shadow-[var(--shadow-soft)] z-40 animate-mega-menu"
        >
          <div className="max-w-[1200px] mx-auto px-10 py-10">
            <div className="mb-8">
              <Link
                to="/services"
                className="ronas-outline-btn px-7 py-2.5 text-[14px]"
                onClick={() => setMegaMenuOpen(false)}
              >
                All services
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-10">
              {SERVICES_MEGA_MENU.map((col) => (
                <div key={col.title}>
                  <h3 className="text-[18px] font-semibold text-[var(--text-primary)] mb-5">
                    {col.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {col.items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to={item.slug}
                          onClick={() => setMegaMenuOpen(false)}
                          className="text-[14px] text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors block leading-snug"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {col.secondaryGroup && (
                    <div className="mt-9">
                      <h3 className="text-[18px] font-semibold text-[var(--text-primary)] mb-5">
                        {col.secondaryGroup.title}
                      </h3>
                      <ul className="space-y-2.5">
                        {col.secondaryGroup.items.map((item) => (
                          <li key={item.slug}>
                            <Link
                              to={item.slug}
                              onClick={() => setMegaMenuOpen(false)}
                              className="text-[14px] text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors block leading-snug"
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
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[80px] bottom-0 bg-[var(--bg-primary)] z-40 overflow-y-auto px-6 py-6 border-t border-[var(--border-color)]">
          <div className="space-y-4">
            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((p) => !p)}
                className="w-full flex items-center justify-between py-3 text-[18px] font-semibold text-[var(--text-primary)]"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pl-3 pb-4 space-y-5">
                  <Link
                    to="/services"
                    className="inline-block text-[14px] font-medium text-[var(--accent-blue)]"
                  >
                    All services →
                  </Link>
                  {SERVICES_MEGA_MENU.map((col) => (
                    <div key={col.title}>
                      <div className="text-[14px] font-semibold text-[var(--text-primary)] mb-2">
                        {col.title}
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 pl-2">
                        {col.items.map((item) => (
                          <Link
                            key={item.slug}
                            to={item.slug}
                            className="text-[14px] text-[var(--text-secondary)] py-1"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-[var(--border-color)] pt-2">
              <button
                type="button"
                onClick={() => setMobileHowOpen((p) => !p)}
                className="w-full flex items-center justify-between py-3 text-[18px] font-semibold text-[var(--text-primary)]"
              >
                <span>How We Work</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    mobileHowOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileHowOpen && (
                <div className="pl-3 pb-3 space-y-1.5">
                  {howWeWorkLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block text-[14px] text-[var(--text-secondary)] py-1.5"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/cases"
              className="block py-3 text-[18px] font-semibold text-[var(--text-primary)] border-t border-[var(--border-color)]"
            >
              Why Us
            </Link>

            <div className="pt-6">
              <Link
                to="/estimate"
                className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full text-[15px] font-semibold bg-[var(--btn-dark-bg)] text-[var(--btn-dark-text)]"
              >
                Estimate Project
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
