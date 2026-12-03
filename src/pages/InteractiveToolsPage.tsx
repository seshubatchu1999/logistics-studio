import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Sparkles } from 'lucide-react';

export const EstimatePage: React.FC = () => {
  const [engagement, setEngagement] = useState<'project' | 'dedicated' | 'managed'>('project');
  const [platform, setPlatform] = useState<'biztalk' | 'cleo' | 'sterling' | 'custom'>('cleo');
  const [features, setFeatures] = useState<string[]>([
    'Trading Partner Onboarding',
    'ERP / WMS / TMS Integration',
  ]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const featureOptions = [
    'EDI Strategy & Assessment',
    'Trading Partner Onboarding',
    'EDI Mapping (X12)',
    'ERP / WMS / TMS Integration',
    'AS2 / SFTP / VAN Setup',
    'Legacy Migration',
    '24/7 Managed EDI',
    'AI Freight Forecasting',
  ];

  const toggleFeature = (f: string) => {
    setFeatures((prev) =>
      prev.includes(f) ? prev.filter((item) => item !== f) : [...prev, f]
    );
  };

  const baseWeeks =
    (engagement === 'project' ? 4 : engagement === 'dedicated' ? 6 : 3) +
    features.length * 1.5;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="pt-[120px] pb-24 max-w-[1000px] mx-auto px-6 sm:px-10">
      <div className="mb-12">
        <div className="text-[14px] text-[var(--brand-secondary)] font-semibold mb-3">
          Logistics &amp; EDI Estimator
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          Scope Your EDI or Logistics Initiative
        </h1>
        <p className="text-[16px] text-[var(--text-secondary)]">
          Select your engagement model, target platform, and required capabilities to plan your
          timeline with our logistics architects.
        </p>
      </div>

      {submitted ? (
        <div className="p-10 rounded-[24px] border border-[var(--border-color)] bg-[var(--bg-secondary)] text-center">
          <CheckCircle2 className="w-12 h-12 text-[var(--brand-secondary)] mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Scope Request Received!</h2>
          <p className="text-[var(--text-secondary)] max-w-[520px] mx-auto mb-6">
            Thank you{name ? `, ${name}` : ''}. A Logistics Studio EDI architect will review your{' '}
            <span className="font-semibold capitalize">{engagement}</span> scope (~
            {Math.round(baseWeeks)} weeks initial rollout) and follow up shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="ronas-outline-btn px-7 py-3 text-[14px]"
          >
            Adjust Scope
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <label className="block text-sm font-semibold mb-3">1. Engagement Model</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'project', label: 'Project' },
                  { id: 'dedicated', label: 'Dedicated Team' },
                  { id: 'managed', label: 'Managed EDI' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEngagement(opt.id as 'project' | 'dedicated' | 'managed')}
                    className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                      engagement === opt.id
                        ? 'border-[var(--accent-blue)] bg-[var(--accent-blue)] text-white'
                        : 'border-[var(--border-color)] bg-[var(--bg-secondary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-3">2. Primary Platform</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'biztalk', label: 'BizTalk' },
                  { id: 'cleo', label: 'Cleo' },
                  { id: 'sterling', label: 'IBM Sterling' },
                  { id: 'custom', label: 'CData / Custom' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setPlatform(opt.id as 'biztalk' | 'cleo' | 'sterling' | 'custom')
                    }
                    className={`py-3 px-3 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                      platform === opt.id
                        ? 'border-[var(--brand-secondary)] bg-[var(--brand-secondary)] text-white'
                        : 'border-[var(--border-color)] bg-[var(--bg-secondary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-3">3. Capabilities Needed</label>
              <div className="flex flex-wrap gap-2.5">
                {featureOptions.map((f) => {
                  const selected = features.includes(f);
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => toggleFeature(f)}
                      className={`py-2 px-4 rounded-full border text-sm transition-all cursor-pointer ${
                        selected
                          ? 'border-[var(--accent-blue)] bg-[var(--accent-blue)]/15 text-[var(--accent-blue)] font-semibold'
                          : 'border-[var(--border-color)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {f}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[14px] outline-none focus:border-[var(--accent-blue)]"
              />
              <input
                type="email"
                required
                placeholder="Work Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[14px] outline-none focus:border-[var(--accent-blue)]"
              />
            </div>

            <textarea
              rows={3}
              placeholder="Tell us about your trading partners, TMS/WMS, or migration goals..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[14px] outline-none focus:border-[var(--accent-blue)]"
            />
          </div>

          <div className="lg:col-span-5">
            <div className="p-8 rounded-[24px] bg-[#081c54] text-white sticky top-28">
              <div className="text-xs uppercase tracking-wider text-white/60 mb-2">
                Estimated Delivery Horizon
              </div>
              <div className="text-4xl font-bold mb-1">
                {Math.round(baseWeeks)}–{Math.round(baseWeeks + 3)} Weeks
              </div>
              <div className="text-sm text-[#f2652f] font-semibold mb-6">
                5-Step Phased Rollout • Zero Downtime
              </div>

              <div className="space-y-2 text-sm text-white/75 border-t border-white/15 pt-5 mb-8">
                <div className="flex justify-between">
                  <span>Model</span>
                  <span className="text-white capitalize">{engagement}</span>
                </div>
                <div className="flex justify-between">
                  <span>Platform</span>
                  <span className="text-white uppercase">{platform}</span>
                </div>
                <div className="flex justify-between">
                  <span>Capabilities</span>
                  <span className="text-white">{features.length} selected</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#f2652f] hover:bg-[#1368f6] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Request Architect Review
              </button>
            </div>
          </div>
        </form>
      )}
    </main>
  );
};

export const AiReadinessPage: React.FC = () => {
  const questions = [
    'Are your load tenders (204), ASNs (856), and invoices (210/810) flowing digitally via EDI/API?',
    'Do your TMS and WMS systems store historical shipment timestamps and exception codes?',
    'Are dispatchers or billing teams spending hours manually resolving exceptions or rate audits?',
    'Do you want predictive delay alerts or automated capacity forecasting across lanes?',
  ];
  const [answers, setAnswers] = useState<boolean[]>([true, true, true, false]);
  const score = Math.round((answers.filter(Boolean).length / questions.length) * 100);

  return (
    <main className="pt-[120px] pb-24 max-w-[900px] mx-auto px-6 sm:px-10">
      <div className="text-[14px] text-[var(--brand-secondary)] font-semibold mb-3 flex items-center gap-2">
        <Sparkles className="w-4 h-4" /> AI &amp; Data Science Readiness
      </div>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
        Check Your Logistics AI Readiness
      </h1>
      <p className="text-[16px] text-[var(--text-secondary)] mb-10">
        Toggle the statements that reflect your current EDI, TMS, and WMS data pipelines.
      </p>

      <div className="space-y-4 mb-10">
        {questions.map((q, idx) => (
          <button
            key={q}
            type="button"
            onClick={() =>
              setAnswers((prev) => prev.map((val, i) => (i === idx ? !val : val)))
            }
            className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${
              answers[idx]
                ? 'border-[var(--accent-blue)] bg-[var(--accent-blue)]/10'
                : 'border-[var(--border-color)] bg-[var(--bg-secondary)]'
            }`}
          >
            <span className="text-[15px] font-medium">{q}</span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                answers[idx]
                  ? 'bg-[var(--accent-blue)] text-white'
                  : 'bg-[var(--bg-primary)] text-[var(--text-muted)]'
              }`}
            >
              {answers[idx] ? 'Yes' : 'Not yet'}
            </span>
          </button>
        ))}
      </div>

      <div
        className="p-8 rounded-[20px] border border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-6"
        style={{ background: 'var(--bg-banner)' }}
      >
        <div>
          <div className="text-sm text-[var(--brand-secondary)] font-semibold">
            Your Logistics AI Score
          </div>
          <div className="text-5xl font-extrabold mt-1">{score}%</div>
          <p className="text-sm text-[var(--text-secondary)] mt-2">
            {score >= 75
              ? 'Ready for predictive freight forecasting & automated exception detection (IBM watsonx).'
              : 'Start by unifying EDI and TMS/WMS feeds so operational data is AI-ready.'}
          </p>
        </div>
        <Link
          to="/estimate"
          className="px-7 py-3.5 rounded-full bg-[var(--btn-dark-bg)] text-[var(--btn-dark-text)] text-sm font-semibold hover:bg-[var(--accent-blue)] hover:text-white transition-colors shrink-0"
        >
          Talk to AI &amp; EDI Team
        </Link>
      </div>
    </main>
  );
};
