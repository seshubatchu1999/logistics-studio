import React from 'react';

interface ClientLogo {
  id: string;
  name: string;
  render: () => React.ReactNode;
}

const CLIENTS: ClientLogo[] = [
  {
    id: 'pgt',
    name: 'PGT Services',
    render: () => (
      <div className="inline-flex items-center gap-2.5 text-[var(--text-primary)]">
        <svg width="18" height="22" viewBox="0 0 18 22" fill="none" aria-hidden="true">
          <path d="M2 2L14 11L2 20V14.5L7.5 11L2 7.5V2Z" fill="currentColor" />
        </svg>
        <div className="flex flex-col leading-[1.05] text-left">
          <span className="text-[12px] font-extrabold tracking-wider">PGT</span>
          <span className="text-[11px] font-bold tracking-wider">SERVICES</span>
        </div>
      </div>
    ),
  },
  {
    id: 'echo',
    name: 'Echo Global Logistics',
    render: () => (
      <div className="inline-flex items-center gap-2 text-[var(--text-primary)]">
        <span className="text-[15px] font-extrabold tracking-[0.12em]">ECHO</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <path
            d="M12 6.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M12 3a9 9 0 0 1 9 9 9 9 0 0 1-9 9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M12 17.5A5.5 5.5 0 0 1 6.5 12 5.5 5.5 0 0 1 12 6.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      </div>
    ),
  },
  {
    id: 'jbhunt',
    name: 'J.B. Hunt',
    render: () => (
      <div className="relative px-4 py-1.5 border-[1.5px] border-[var(--text-primary)] text-[var(--text-primary)]">
        <div className="border border-[var(--text-primary)]/70 px-3 py-0.5">
          <span className="text-[11px] font-extrabold tracking-[0.12em]">J.B. HUNT</span>
        </div>
      </div>
    ),
  },
  {
    id: 'transplace',
    name: 'Transplace',
    render: () => (
      <span className="text-[14px] font-extrabold italic tracking-[0.06em] text-[var(--text-primary)]">
        TRANSPLACE
      </span>
    ),
  },
  {
    id: 'tank',
    name: 'Tank',
    render: () => (
      <span className="text-[15px] font-bold tracking-[0.22em] text-[var(--text-primary)]">
        TANK
      </span>
    ),
  },
  {
    id: 'becker',
    name: 'Becker Logistics',
    render: () => (
      <div className="inline-flex items-center gap-2.5 text-[var(--text-primary)]">
        <div className="flex flex-col leading-none text-left">
          <span className="text-[14px] font-extrabold tracking-[0.06em]">BECKER</span>
          <span className="text-[6.5px] font-semibold tracking-[0.28em] opacity-75 mt-0.5 text-center">
            LOGISTICS
          </span>
        </div>
        <svg width="16" height="22" viewBox="0 0 16 22" fill="none" aria-hidden="true">
          <path
            d="M3 2L13 11L3 20"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
  },
];

export const TrustedClients: React.FC = () => {
  const items = [...CLIENTS, ...CLIENTS];

  return (
    <section
      aria-label="Our Trusted Clients"
      className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-6 pb-10 lg:pt-8 lg:pb-12"
    >
      <h2
        data-aos="fade-up"
        className="text-center text-[24px] sm:text-[28px] font-bold tracking-tight mb-8"
      >
        <span className="text-[var(--text-primary)]">Our </span>
        <span className="text-[var(--brand-secondary)]">Trusted Clients</span>
      </h2>

      <div className="relative overflow-hidden py-2">
        {/* Soft left & right edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-28 z-10 bg-gradient-to-r from-[var(--bg-primary)] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-28 z-10 bg-gradient-to-l from-[var(--bg-primary)] to-transparent"
        />

        <div className="flex w-max gap-5 animate-clients-marquee hover:[animation-play-state:paused]">
          {items.map((client, idx) => (
            <div
              key={`${client.id}-${idx}`}
              aria-label={client.name}
              className="shrink-0 w-[210px] sm:w-[232px] h-[74px] rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)]/70 flex items-center justify-center px-6 select-none transition-transform duration-200 hover:-translate-y-0.5"
            >
              {client.render()}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
