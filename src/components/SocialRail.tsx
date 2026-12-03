import React from 'react';

export const SocialRail: React.FC = () => {
  const socials = [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/ronasit/',
      content: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/ronasit/',
      content: (
        <span className="text-[13px] font-bold leading-none">f</span>
      ),
    },
    {
      label: 'Behance',
      href: 'https://www.behance.net/ronasit',
      content: (
        <span className="text-[11px] font-bold tracking-tight leading-none">Bē</span>
      ),
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/ronas-it/',
      content: (
        <span className="text-[12px] font-bold leading-none">in</span>
      ),
    },
  ];

  return (
    <aside
      aria-label="Social media"
      className="hidden lg:flex fixed left-6 bottom-12 z-30 flex-col gap-3"
    >
      {socials.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="w-8 h-8 rounded-full bg-[var(--btn-dark-bg)] text-[var(--btn-dark-text)] hover:bg-[var(--accent-blue)] hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm"
        >
          {s.content}
        </a>
      ))}
    </aside>
  );
};
