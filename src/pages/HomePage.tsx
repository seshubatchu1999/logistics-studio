import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers, Network, RefreshCw, Sparkles, Star, Plus, Truck } from 'lucide-react';
import { CASE_STUDIES, FAQ_ITEMS, TESTIMONIALS } from '../data/siteData';
import { ShowreelModal } from '../components/ShowreelModal';
import { PhysicsShapes } from '../components/PhysicsShapes';
import { HeroTruckScroll } from '../components/HeroTruckScroll';
import { TrustedClients } from '../components/TrustedClients';
import { CountUp } from '../components/Reveal';
import {
  CaseStudyVisual,
  DesignBrandingMockup,
  DesignConceptMockup,
  DesignMobileAppMockup,
  DesignWebPlatformMockup,
  DevDarkTelehealthMockup,
  DevFitnessMockup,
  DevRealEstateMockup,
} from '../components/ShowcaseMockups';

export const HomePage: React.FC = () => {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState<string>(TESTIMONIALS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const testimonialRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-testimonial-id');
            if (id) setActiveTestimonial(id);
          }
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: 0.1 }
    );

    Object.values(testimonialRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToTestimonial = (id: string) => {
    setActiveTestimonial(id);
    testimonialRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <main className="pt-[80px]">
      {/* 1. HERO SECTION WITH SCROLL-SCRUBBED TRUCK & SHATTER REVERSAL */}
      <HeroTruckScroll onOpenShowreel={() => setShowreelOpen(true)} />

      {/* 1.5. OUR TRUSTED CLIENTS MARQUEE */}
      <TrustedClients />

      {/* 2. WHAT WE DO */}
      <section className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 lg:py-28">
        <div data-aos="fade-up" className="text-[14px] text-[var(--brand-secondary)] font-semibold mb-5">
          What We Do
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div data-aos="fade-up" data-aos-delay="60" className="lg:col-span-6">
            <h2 className="text-[28px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.2] tracking-tight mb-10">
              For 14 years, LogisticsStudio has built technology for one industry only: logistics.
            </h2>
            <Link to="/how-we-work" className="ronas-circle-btn">
              View More
            </Link>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="160"
            className="lg:col-span-5 lg:col-start-8 space-y-6 text-[16px] leading-[1.7] text-[var(--text-secondary)]"
          >
            <p>
              We work with 3PLs, freight forwarders, warehouse operators and last mile carriers.
            </p>
            <p>
              Our 400 engineer team knows the code and also knows how a load tender, an ASN or a
              freight invoice moves through a business. EDI gets the most space because it's the
              part of the business that our clients feel straight away when it breaks.
            </p>
          </div>
        </div>

        {/* You may need our services if you want to: */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div data-aos="fade-up" className="lg:col-span-5">
            <h3 className="text-[22px] sm:text-[26px] font-medium text-[var(--text-secondary)] leading-snug max-w-[320px]">
              You may need our services if you want to:
            </h3>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 space-y-8">
            <div data-aos="fade-up" data-aos-delay="60" className="flex items-start gap-6">
              <Network className="w-7 h-7 text-[var(--accent-blue)] shrink-0 mt-1" />
              <p className="text-[20px] sm:text-[24px] font-medium leading-snug">
                Onboard trading partners &amp; manage EDI across 40 to 400+ partners without
                chargebacks
              </p>
            </div>
            <div data-aos="fade-up" data-aos-delay="140" className="flex items-start gap-6">
              <Layers className="w-7 h-7 text-[var(--brand-secondary)] shrink-0 mt-1" />
              <p className="text-[20px] sm:text-[24px] font-medium leading-snug">
                Integrate EDI directly with your ERP, WMS &amp; TMS so documents flow with zero
                re-keying
              </p>
            </div>
            <div data-aos="fade-up" data-aos-delay="220" className="flex items-start gap-6">
              <RefreshCw className="w-7 h-7 text-[var(--accent-blue)] shrink-0 mt-1" />
              <p className="text-[20px] sm:text-[24px] font-medium leading-snug">
                Modernize ageing BizTalk, Cleo, or IBM Sterling platforms without breaking live
                operations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 01 EDI SERVICES */}
      <section id="edi-services" className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div data-aos="fade-up">
              <div className="text-[13px] font-semibold text-[var(--brand-secondary)] mb-3">01</div>
              <h2 className="text-[38px] sm:text-[46px] font-bold tracking-tight mb-6">
                EDI Services
              </h2>
              <p className="text-[16px] leading-[1.7] text-[var(--text-secondary)] mb-8">
                We cover the whole EDI lifecycle — planning, onboarding, mapping, integration,
                connectivity, testing, support, full management and modernization on the platforms
                you already run.
              </p>
              <Link to="/services/edi-strategy-assessment" className="ronas-circle-btn">
                View More
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
            <div data-aos="fade-up" data-aos-delay="40" className="p-2">
              <h3 className="text-[22px] font-semibold mb-3">EDI Strategy &amp; Assessment</h3>
              <p className="text-[14px] leading-[1.7] text-[var(--text-secondary)]">
                We list every trading partner, document type, map and connection you run, review
                error rates and VAN charges, and deliver a clear roadmap before a major customer
                goes live or a key engineer leaves.
              </p>
            </div>

            <div data-aos="zoom-in-up" data-aos-delay="100">
              <DesignMobileAppMockup />
            </div>

            <div data-aos="zoom-in-up" data-aos-delay="40">
              <DesignWebPlatformMockup />
            </div>

            <div data-aos="fade-up" data-aos-delay="100" className="p-2">
              <h3 className="text-[22px] font-semibold mb-3">Trading Partner Onboarding</h3>
              <p className="text-[14px] leading-[1.7] text-[var(--text-secondary)]">
                From implementation guide and IDs/qualifiers to AS2/SFTP/VAN key exchange, map
                adaptation, real-world sample testing, and production cutover watch — getting
                partners live correctly the first time.
              </p>
            </div>

            <div data-aos="fade-up" data-aos-delay="40" className="p-2">
              <h3 className="text-[22px] font-semibold mb-3">EDI Mapping &amp; Translation</h3>
              <p className="text-[14px] leading-[1.7] text-[var(--text-secondary)]">
                Daily mapping expertise in BizTalk Server, Cleo, IBM Sterling B2B Integrator, and
                CData. Every map is tested against split shipments, partial receipts, and multi-stop
                loads, and fully documented.
              </p>
            </div>

            <div data-aos="zoom-in-up" data-aos-delay="100">
              <DesignBrandingMockup />
            </div>

            <div data-aos="zoom-in-up" data-aos-delay="40">
              <DesignConceptMockup />
            </div>

            <div data-aos="fade-up" data-aos-delay="100" className="p-2">
              <h3 className="text-[22px] font-semibold mb-3">
                EDI Integration (ERP, WMS &amp; TMS)
              </h3>
              <p className="text-[14px] leading-[1.7] text-[var(--text-secondary)]">
                We build database, file, message queue, and API-to-EDI bridges so load tenders and
                ASNs land directly in your WMS and TMS with zero manual re-keying.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 02 STRATEGY, TEAMS & AI */}
      <section
        id="strategy-engineering"
        className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 lg:py-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div data-aos="fade-up">
              <div className="text-[13px] font-semibold text-[var(--brand-secondary)] mb-3">02</div>
              <h2 className="text-[38px] sm:text-[46px] font-bold tracking-tight mb-6">
                Engineering &amp; AI
              </h2>
              <p className="text-[16px] leading-[1.7] text-[var(--text-secondary)] mb-8">
                Technology roadmaps, custom logistics platforms, dedicated engineers, and applied AI
                — planned and built by the same 400-engineer team.
              </p>
              <Link to="/services/strategy-development" className="ronas-circle-btn">
                View More
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
            <div data-aos="zoom-in-up" data-aos-delay="40">
              <DevRealEstateMockup />
            </div>

            <div data-aos="fade-up" data-aos-delay="100" className="p-2">
              <h3 className="text-[22px] font-semibold mb-3">Strategy &amp; Development</h3>
              <p className="text-[14px] leading-[1.7] text-[var(--text-secondary)]">
                Logistics-experienced architects and engineers building in Java &amp; Spring Boot,
                Python, Ruby on Rails, React, and native iOS/Android, with Terraform infrastructure
                as code.
              </p>
            </div>

            <div data-aos="fade-up" data-aos-delay="40" className="p-2">
              <h3 className="text-[22px] font-semibold mb-3">
                Dedicated Teams / Staff Augmentation
              </h3>
              <p className="text-[14px] leading-[1.7] text-[var(--text-secondary)]">
                Draw from our 400-engineer bench built over 14 years in logistics. Engineers join
                your sprints already knowing EDI, freight, and warehousing — productive from day
                one.
              </p>
            </div>

            <div data-aos="zoom-in-up" data-aos-delay="100">
              <DevDarkTelehealthMockup />
            </div>

            <div data-aos="fade-up" data-aos-delay="40" className="p-2">
              <h3 className="text-[22px] font-semibold mb-3">AI &amp; Data Science</h3>
              <p className="text-[14px] leading-[1.7] text-[var(--text-secondary)]">
                Forecasting, pattern detection, and automation built on the operational data already
                flowing through your EDI, TMS, and WMS — leveraging platforms such as IBM watsonx.
              </p>
            </div>

            <div data-aos="zoom-in-up" data-aos-delay="100">
              <DevFitnessMockup />
            </div>

            <div data-aos="fade-up" data-aos-delay="80" className="p-2 sm:col-start-2">
              <h3 className="text-[22px] font-semibold mb-3">Supply Chain Sustainability</h3>
              <p className="text-[14px] leading-[1.7] text-[var(--text-secondary)]">
                Technology support for emissions data capture, route and load optimization, and
                sustainability reporting from partner EDI and telematics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 03 MANAGED EDI & MIGRATION */}
      <section
        id="managed-migration"
        className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 lg:py-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div data-aos="fade-up">
              <div className="text-[13px] font-semibold text-[var(--brand-secondary)] mb-3">03</div>
              <h2 className="text-[38px] sm:text-[46px] font-bold tracking-tight mb-6">
                Managed &amp; Migration
              </h2>
              <p className="text-[16px] leading-[1.7] text-[var(--text-secondary)] mb-8">
                A failed EDI document stops orders and delays invoices. We keep your live EDI
                moving 24/7 and migrate legacy platforms in planned, risk-free waves.
              </p>
              <Link to="/services/managed-edi-services" className="ronas-circle-btn">
                View More
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
            <div data-aos="fade-up" data-aos-delay="40" className="p-2">
              <h3 className="text-[22px] font-semibold mb-3">
                EDI Support, Connectivity &amp; Compliance
              </h3>
              <p className="text-[14px] leading-[1.7] text-[var(--text-secondary)]">
                Transaction monitoring, exception reprocessing, root-cause fixes, AS2 certificate
                renewals, and 997/999/TA1 acknowledgment tracking before customers ever notice.
              </p>
            </div>

            <div
              data-aos="zoom-in-up"
              data-aos-delay="100"
              className="w-full aspect-[4/3] rounded-[16px] bg-gradient-to-br from-[#eef3ff] to-[#d9e4ff] p-6 flex items-center justify-center overflow-hidden"
            >
              <div className="w-full bg-[#081c54] text-white rounded-xl p-4 shadow-xl">
                <div className="flex items-center justify-between text-[11px] text-white/70 mb-3">
                  <span>Managed EDI Monitor</span>
                  <span className="text-emerald-400 font-semibold">99.98% SLA</span>
                </div>
                <div className="grid grid-cols-12 gap-1 h-8 items-center">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="h-6 rounded bg-emerald-500/80" />
                  ))}
                </div>
                <div className="mt-3 text-[11px] text-white/75">
                  AS2 Certs • 997/999 Acks • Exception Reprocessing
                </div>
              </div>
            </div>

            <div
              data-aos="zoom-in-up"
              data-aos-delay="40"
              className="w-full aspect-[4/3] rounded-[16px] bg-gradient-to-br from-[#081c54] to-[#002ca0] p-6 flex flex-col justify-between text-white"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white/80">Phased Cutover</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f2652f] text-white text-[11px] font-semibold">
                  Side-by-Side
                </span>
              </div>
              <div className="space-y-2.5 my-auto">
                <div className="p-2.5 rounded-lg bg-white/10 text-xs flex justify-between">
                  <span>BizTalk → Modern Cloud</span>
                  <span className="text-emerald-400">Zero Downtime</span>
                </div>
                <div className="p-2.5 rounded-lg bg-white/10 text-xs flex justify-between">
                  <span>VAN → Direct AS2 / API</span>
                  <span className="text-[#edad4f]">-42% Cost</span>
                </div>
              </div>
              <div className="text-[11px] text-white/60">Managed EDI &amp; Legacy Modernization</div>
            </div>

            <div data-aos="fade-up" data-aos-delay="100" className="p-2">
              <h3 className="text-[22px] font-semibold mb-3">
                Managed EDI &amp; Legacy Migration
              </h3>
              <p className="text-[14px] leading-[1.7] text-[var(--text-secondary)]">
                Full outsourced EDI operations or phased migrations off older BizTalk Server,
                Cleo, Sterling, or in-house scripts — running old and new side by side.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. AI & DATA SCIENCE READINESS BANNER */}
      <section className="max-w-[1200px] mx-auto px-6 sm:px-10 py-10">
        <div
          data-aos="zoom-in-up"
          className="relative rounded-[20px] p-8 sm:p-14 lg:p-16 overflow-hidden border border-[var(--border-color)]"
          style={{ background: 'var(--bg-banner)' }}
        >
          {/* 3D Blue/Orange Glossy Sphere */}
          <div
            aria-hidden="true"
            className="animate-float-slow w-14 h-14 sm:w-16 sm:h-16 rounded-full absolute -top-3 -left-3 sm:top-5 sm:left-6 shadow-lg"
            style={{
              background: 'radial-gradient(circle at 30% 30%, #428bff, #002ca0 60%, #081c54 100%)',
            }}
          />

          {/* Sparkles bottom right */}
          <div
            aria-hidden="true"
            className="animate-twinkle hidden sm:flex items-end gap-2 absolute bottom-8 right-10 text-[#f2652f]"
          >
            <Sparkles className="w-12 h-12 fill-[#f2652f]/20" />
          </div>

          <div className="max-w-[680px] mx-auto relative z-10">
            <div className="text-[14px] font-semibold text-[var(--brand-secondary)] mb-4">
              AI &amp; Data Science for Freight Forwarders &amp; Warehouse Operators
            </div>
            <h2 className="text-[24px] sm:text-[32px] font-bold leading-[1.28] tracking-tight mb-8">
              Forecasting, exception detection, and automation built on the operational data already
              flowing through your EDI, TMS, and WMS.
            </h2>
            <Link
              to="/ai-readiness"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-[14px] font-semibold bg-[var(--btn-dark-bg)] text-[var(--btn-dark-text)] hover:bg-[var(--accent-blue)] hover:text-white transition-all duration-200"
            >
              Get My AI Score
            </Link>
          </div>
        </div>
      </section>

      {/* 7. CALCULATE PROJECT TIME (WITH MATTER.JS PHYSICS SHAPES) */}
      <section className="bg-[#081c54] text-white pt-20 sm:pt-28 mt-12 relative overflow-hidden">
        <div data-aos="fade-up" className="max-w-[1200px] mx-auto px-6 sm:px-10 text-center relative z-10">
          <h2 className="text-[36px] sm:text-[52px] font-bold tracking-tight mb-4">
            Calculate project time
          </h2>
          <p className="text-[15px] sm:text-[17px] text-white/75 max-w-[500px] mx-auto mb-8">
            Scope an EDI migration, partner onboarding wave, or custom logistics platform in
            minutes.
          </p>
          <Link to="/estimate" className="ronas-dark-circle-btn">
            Start
          </Link>
        </div>

        <div className="mt-6">
          <PhysicsShapes />
        </div>
      </section>

      {/* 8. EXPLORE OUR CAPABILITIES & PLATFORMS (CASES) */}
      <section className="max-w-[1200px] mx-auto px-6 sm:px-10 py-24 lg:py-32">
        <div data-aos="fade-up" className="max-w-[780px] mb-16 sm:mb-20">
          <h2 className="text-[34px] sm:text-[48px] font-bold leading-[1.15] tracking-tight mb-6">
            EDI Platforms, Integrations &amp; Logistics Capabilities in Production
          </h2>
          <p className="text-[16px] leading-[1.7] text-[var(--text-secondary)]">
            Most providers handle one piece of EDI. We handle the entire lifecycle across BizTalk
            Server, Cleo, IBM Sterling B2B Integrator, CData, and modern cloud APIs.
          </p>
        </div>

        <div className="space-y-20 sm:space-y-28">
          {CASE_STUDIES.map((cs) => (
            <div
              key={cs.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            >
              <div data-aos="fade-up" data-aos-delay="40" className="lg:col-span-5">
                <div className="text-[14px] text-[var(--brand-secondary)] font-semibold mb-3">
                  {cs.client}
                </div>
                <h3 className="text-[28px] sm:text-[34px] font-bold leading-[1.2] tracking-tight mb-5">
                  {cs.title}
                </h3>
                <div className="flex flex-wrap gap-3 text-[13px] text-[var(--text-muted)] mb-8">
                  {cs.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <Link to={`/cases/${cs.slug}`} className="ronas-circle-btn">
                  View More
                </Link>
              </div>

              <div data-aos="zoom-in-up" data-aos-delay="120" className="lg:col-span-7">
                <Link to={`/cases/${cs.slug}`} className="block group">
                  <div className="transition-transform duration-500 group-hover:scale-[1.02]">
                    <CaseStudyVisual type={cs.mockupType} />
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. WHY LOGISTICS STUDIO (STICKY LEFT PILLARS + QUOTES) */}
      <section className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 lg:py-28">
        <div data-aos="fade-up">
          <h2 className="text-[32px] sm:text-[42px] font-bold leading-[1.2] tracking-tight max-w-[680px] mb-14">
            Why 3PLs, forwarders &amp; carriers choose Logistics Studio:
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Pillar List */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            {TESTIMONIALS.map((t) => {
              const isActive = activeTestimonial === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => scrollToTestimonial(t.id)}
                  className={`w-full text-left flex items-center gap-4 transition-all duration-300 cursor-pointer ${
                    isActive ? 'opacity-100 translate-x-1' : 'opacity-40 hover:opacity-75'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-full text-white font-bold text-[11px] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isActive ? 'scale-105 shadow-md' : ''
                    }`}
                    style={{ backgroundColor: t.avatarBg }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                      {t.name}
                    </div>
                    <div className="text-[12px] text-[var(--text-muted)]">{t.role}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Pillar Details */}
          <div className="lg:col-span-8 space-y-16 sm:space-y-24">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                data-testimonial-id={t.id}
                ref={(el) => {
                  testimonialRefs.current[t.id] = el;
                }}
                className="scroll-mt-32"
              >
                <div data-aos="fade-up">
                  <div className="flex items-center gap-2 mb-5">
                    <div className="flex items-center gap-1 text-[#eb3d4a]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-[15px] font-semibold ml-1 text-[var(--brand-secondary)]">
                      {t.rating}
                    </span>
                  </div>
                  <blockquote className="text-[22px] sm:text-[28px] font-medium leading-[1.45] tracking-tight">
                    {t.quote}
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. NUMBERS & PLATFORMS */}
      <section className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div data-aos="fade-up" className="lg:col-span-4">
            <h2 className="text-[28px] font-semibold">By the Numbers</h2>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-14">
              <div data-aos="fade-up" data-aos-delay="40">
                <div className="text-[48px] sm:text-[56px] font-bold tracking-tight leading-none mb-2 text-[var(--brand-primary)] dark:text-white">
                  <CountUp end={14} suffix="+" />
                </div>
                <div className="text-[15px] text-[var(--text-secondary)]">
                  years building logistics tech only
                </div>
              </div>
              <div data-aos="fade-up" data-aos-delay="120">
                <div className="text-[48px] sm:text-[56px] font-bold tracking-tight leading-none mb-2 text-[var(--brand-secondary)]">
                  <CountUp end={400} suffix="+" />
                </div>
                <div className="text-[15px] text-[var(--text-secondary)]">
                  domain-experienced engineers
                </div>
              </div>
            </div>

            {/* 4 EDI Platforms */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-14 border-b border-[var(--border-color)]">
              {[
                {
                  badge: 'BT',
                  color: '#002ca0',
                  name: 'BizTalk Server',
                  desc: 'Integration, orchestration & legacy upgrades',
                },
                {
                  badge: 'CL',
                  color: '#f2652f',
                  name: 'Cleo',
                  desc: 'B2B, EDI integration & managed file transfer',
                },
                {
                  badge: 'IBM',
                  color: '#081c54',
                  name: 'IBM Sterling B2B',
                  desc: 'High-volume B2B & trading partner management',
                },
                {
                  badge: 'CD',
                  color: '#1368f6',
                  name: 'CData',
                  desc: 'Connectivity & data integration across formats',
                },
              ].map((p, idx) => (
                <div
                  key={idx}
                  data-aos="fade-up"
                  data-aos-delay={idx * 70}
                  className="flex items-center gap-4"
                >
                  <div
                    className="w-12 h-12 rounded-xl text-white font-extrabold text-sm flex items-center justify-center shrink-0"
                    style={{ backgroundColor: p.color }}
                  >
                    {p.badge}
                  </div>
                  <div>
                    <div className="font-bold text-[15px]">{p.name}</div>
                    <div className="text-[13px] text-[var(--text-secondary)] mt-0.5">{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* 6 Service Lines Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-12 items-stretch">
              {[
                { title: 'EDI Services', sub: '10 Lifecycle Areas' },
                { title: 'Strategy & Dev', sub: 'Java • Python • React' },
                { title: 'Dedicated Teams', sub: 'Staff Augmentation' },
                { title: 'AI & Data Science', sub: 'Forecasting • watsonx' },
                { title: 'Legacy Migration', sub: 'Zero-Downtime Waves' },
                { title: 'Sustainability', sub: 'Emissions & Route Tech' },
              ].map((badge, idx) => (
                <div
                  key={badge.title}
                  data-aos="fade-up"
                  data-aos-delay={idx * 50}
                  className="flex flex-col items-center text-center p-4 rounded-2xl border border-[var(--border-color)] hover:border-[var(--accent-blue)] transition-colors"
                >
                  <Truck className="w-4 h-4 text-[var(--brand-secondary)] mb-1.5" />
                  <span className="text-sm font-bold tracking-tight">{badge.title}</span>
                  <span className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                    {badge.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. FAQ ACCORDION */}
      <section className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div data-aos="fade-up" className="lg:col-span-4">
            <h2 className="text-[28px] font-semibold">FAQ</h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--border-color)]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  data-aos="fade-up"
                  data-aos-delay={idx * 45}
                  className="py-6 first:pt-0"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-start gap-5 text-left group cursor-pointer"
                  >
                    <Plus
                      className={`w-6 h-6 shrink-0 mt-1 text-[var(--accent-coral)] transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                    />
                    <span className="text-[19px] sm:text-[22px] font-medium leading-snug group-hover:text-[var(--accent-blue)] transition-colors">
                      {item.question}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pl-11 pt-4 pr-4 text-[15px] leading-[1.7] text-[var(--text-secondary)] whitespace-pre-line">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Showreel Modal */}
      <ShowreelModal open={showreelOpen} onClose={() => setShowreelOpen(false)} />
    </main>
  );
};
