import React from 'react';
import { CheckCircle2, Cpu, Database, FileCheck2, ShieldCheck, Truck, Warehouse } from 'lucide-react';

export const DesignMobileAppMockup: React.FC = () => (
  <div className="w-full aspect-[4/3.6] rounded-[16px] bg-gradient-to-br from-[#eef3ff] to-[#dfe8ff] p-5 sm:p-7 flex items-center justify-center overflow-hidden">
    <div className="w-full max-w-[270px] bg-white rounded-[20px] p-4 shadow-xl text-[#081c54] transform -rotate-2">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-[10px] text-[#7a869a] uppercase font-semibold">EDI Assessment</div>
          <div className="text-sm font-bold">Partner Matrix</div>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#f2652f]/15 text-[#f2652f] text-[10px] font-bold">
          400+ Partners
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="rounded-xl bg-[#eef3ff] p-2.5">
          <div className="text-[10px] text-[#002ca0] font-semibold">X12 Maps</div>
          <div className="text-sm font-bold mt-0.5">99.8% Valid</div>
        </div>
        <div className="rounded-xl bg-[#fff3ee] p-2.5">
          <div className="text-[10px] text-[#f2652f] font-semibold">VAN Savings</div>
          <div className="text-sm font-bold mt-0.5">-42% Cost</div>
        </div>
      </div>
      <div className="space-y-2 text-[11px]">
        <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50">
          <span className="font-medium">AS2 Certificate Audit</span>
          <span className="text-emerald-600 font-semibold">Passed</span>
        </div>
        <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50">
          <span className="font-medium">997 / 999 Ack SLA</span>
          <span className="text-[#1368f6] font-semibold">&lt; 2 min</span>
        </div>
      </div>
    </div>
  </div>
);

export const DesignWebPlatformMockup: React.FC = () => (
  <div className="w-full aspect-[4/3.6] rounded-[16px] bg-gradient-to-br from-[#e6edff] to-[#d5e2ff] p-5 sm:p-7 flex items-center justify-center overflow-hidden">
    <div className="w-full bg-white rounded-[18px] p-4 shadow-xl text-[#081c54] transform rotate-1">
      <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-3">
        <span className="text-xs font-bold">Trading Partner Onboarding</span>
        <span className="text-[10px] font-semibold text-[#1368f6]">Step 4 of 6</span>
      </div>
      <div className="space-y-2 mb-3 text-[11px]">
        {[
          { label: 'Implementation Guide & IDs', done: true },
          { label: 'AS2 / SFTP Cert Exchange', done: true },
          { label: 'Map Build (204, 214, 210)', done: true },
          { label: 'Production Cutover Watch', done: false },
        ].map((step) => (
          <div key={step.label} className="flex items-center justify-between p-2 rounded-lg bg-[#f5f7fc]">
            <span className="font-medium">{step.label}</span>
            <span className={step.done ? 'text-emerald-600 font-bold' : 'text-[#f2652f] font-bold'}>
              {step.done ? '✓' : 'Live'}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const DesignBrandingMockup: React.FC = () => (
  <div className="w-full aspect-[4/3.6] rounded-[16px] bg-[#fff3ee] p-5 sm:p-7 flex items-center justify-center overflow-hidden">
    <div className="w-full max-w-[270px] bg-white rounded-[16px] p-5 shadow-xl text-[#081c54]">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold text-[#002ca0]">EDI Mapping Engine</span>
        <FileCheck2 className="w-4 h-4 text-[#f2652f]" />
      </div>
      <div className="space-y-2 text-[11px] font-mono bg-[#081c54] text-white p-3 rounded-xl">
        <div className="text-[#edad4f]">ISA*00*          *00*...</div>
        <div>ST*204*0001~</div>
        <div className="text-[#428bff]">B2**SCAC**LOAD9942~</div>
        <div className="text-emerald-400">SE*28*0001~</div>
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] text-gray-500">
        <span>Split &amp; Multi-Stop Tested</span>
        <span className="font-bold text-[#002ca0]">X12 Valid</span>
      </div>
    </div>
  </div>
);

export const DesignConceptMockup: React.FC = () => (
  <div className="w-full aspect-[4/3.6] rounded-[16px] bg-[#f5f7fc] p-5 sm:p-7 flex flex-col justify-center gap-3 overflow-hidden">
    <div className="bg-white rounded-[16px] p-4 shadow-md text-[#081c54] flex items-center justify-between">
      <div>
        <div className="text-[10px] text-[#7a869a] uppercase font-semibold">API-to-EDI Bridge</div>
        <div className="text-sm font-bold text-[#002ca0] mt-0.5">ERP • WMS • TMS Sync</div>
      </div>
      <div className="w-10 h-10 rounded-xl bg-[#f2652f] flex items-center justify-center text-white">
        <Database className="w-4 h-4" />
      </div>
    </div>
    <div className="bg-white rounded-[16px] p-4 shadow-md text-[#081c54]">
      <div className="text-xs font-bold mb-2">Zero Re-Keying Flow</div>
      <div className="flex gap-2 text-[10px]">
        <div className="flex-1 rounded-xl bg-[#eef3ff] p-2.5">
          <div className="font-semibold text-[#002ca0]">REST / JSON</div>
          <div className="text-gray-500 mt-0.5">Partner API</div>
        </div>
        <div className="flex-1 rounded-xl bg-[#fff3ee] p-2.5">
          <div className="font-semibold text-[#f2652f]">940 / 856</div>
          <div className="text-gray-500 mt-0.5">WMS Direct</div>
        </div>
      </div>
    </div>
  </div>
);

export const DevRealEstateMockup: React.FC = () => (
  <div className="w-full aspect-[4/3.6] rounded-[16px] bg-[#eef3ff] p-5 sm:p-7 flex items-center justify-center overflow-hidden">
    <div className="w-full bg-white rounded-[18px] p-4 shadow-xl text-[#081c54] transform -rotate-2">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5 text-xs font-bold">
          <Truck className="w-4 h-4 text-[#f2652f]" />
          <span>Platform Architecture</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#002ca0] text-white font-semibold">
          Terraform IaC
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold">
        <div className="p-2.5 rounded-lg bg-[#f5f7fc]">Java / Spring Boot</div>
        <div className="p-2.5 rounded-lg bg-[#f5f7fc]">Python / Rails</div>
        <div className="p-2.5 rounded-lg bg-[#f5f7fc]">React Web Portal</div>
        <div className="p-2.5 rounded-lg bg-[#f5f7fc]">iOS &amp; Android</div>
      </div>
    </div>
  </div>
);

export const DevDarkTelehealthMockup: React.FC = () => (
  <div className="w-full aspect-[4/3.6] rounded-[16px] bg-[#081c54] p-5 sm:p-7 flex items-center justify-center overflow-hidden">
    <div className="w-full max-w-[270px] bg-[#0d2466] rounded-[20px] p-4 shadow-2xl text-white border border-white/15">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-[10px] text-white/60">Logistics Engineering Bench</div>
          <div className="text-sm font-bold">400+ Specialists</div>
        </div>
        <Cpu className="w-4 h-4 text-[#f2652f]" />
      </div>
      <div className="space-y-2 text-[11px]">
        <div className="p-2.5 rounded-xl bg-white/10 flex items-center justify-between">
          <span>EDI &amp; B2B Architects</span>
          <span className="text-[#edad4f] font-bold">Sprint 1 Ready</span>
        </div>
        <div className="p-2.5 rounded-xl bg-white/10 flex items-center justify-between">
          <span>TMS / WMS Integrations</span>
          <span className="text-emerald-400 font-bold">Active</span>
        </div>
      </div>
    </div>
  </div>
);

export const DevFitnessMockup: React.FC = () => (
  <div className="w-full aspect-[4/3.6] rounded-[16px] bg-[#061238] p-5 sm:p-7 flex items-center justify-center overflow-hidden">
    <div className="w-full max-w-[260px] bg-[#081c54] rounded-[20px] p-4 shadow-2xl text-white border border-white/15">
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-bold">AI &amp; Data Science</span>
        <span className="text-[10px] px-2 py-0.5 rounded bg-[#f2652f] font-semibold">watsonx</span>
      </div>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="rounded-xl bg-white/10 p-2.5">
          <div className="text-lg font-bold text-[#1368f6]">-65%</div>
          <div className="text-[10px] text-white/60">manual triage</div>
        </div>
        <div className="rounded-xl bg-white/10 p-2.5">
          <div className="text-lg font-bold text-[#edad4f]">18h</div>
          <div className="text-[10px] text-white/60">earlier alerts</div>
        </div>
      </div>
      <div className="h-12 flex items-end gap-1.5">
        {[40, 65, 50, 85, 70, 95, 80].map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className={`flex-1 rounded-t ${i === 5 ? 'bg-[#f2652f]' : 'bg-[#1368f6]'}`}
          />
        ))}
      </div>
    </div>
  </div>
);

export const CaseStudyVisual: React.FC<{ type: 'boa' | 'facto' | 'selfcare' | 'food' }> = ({
  type,
}) => {
  if (type === 'boa') {
    return (
      <div className="w-full aspect-[16/11] rounded-[20px] bg-gradient-to-br from-[#eef3ff] to-[#d9e4ff] p-6 sm:p-10 flex items-center justify-center overflow-hidden">
        <div className="flex gap-4 -rotate-3 scale-95 sm:scale-100">
          <div className="w-[185px] sm:w-[215px] bg-white rounded-[22px] p-4 shadow-xl text-[#081c54]">
            <div className="text-[11px] font-semibold mb-2 text-[#002ca0]">BizTalk Server</div>
            <div className="rounded-xl bg-[#002ca0] text-white p-3 mb-2">
              <div className="text-[9px] opacity-80">Wave 1–4 Cutover</div>
              <div className="text-base font-bold">240 Partners</div>
            </div>
            <div className="space-y-1.5 text-[10px] text-gray-600">
              <div className="flex justify-between">
                <span>Side-by-Side Test</span>
                <span className="font-semibold text-emerald-600">Verified</span>
              </div>
              <div className="flex justify-between">
                <span>Missed Loads</span>
                <span className="font-semibold text-[#081c54]">0</span>
              </div>
            </div>
          </div>

          <div className="w-[185px] sm:w-[215px] bg-white rounded-[22px] p-4 shadow-xl text-[#081c54] translate-y-4">
            <div className="text-[11px] font-semibold mb-2 text-[#f2652f]">Cleo B2B Cloud</div>
            <div className="rounded-xl bg-[#081c54] text-white p-3 mb-2">
              <div className="text-[9px] text-white/60">Direct AS2 &amp; SFTP</div>
              <div className="text-base font-bold">-42% VAN Cost</div>
            </div>
            <div className="flex justify-between text-[10px] text-gray-500">
              <span>MDN Receipts</span>
              <span className="font-semibold text-emerald-600">100%</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'facto') {
    return (
      <div className="w-full aspect-[16/11] rounded-[20px] bg-gradient-to-br from-[#f5f7fc] to-[#e2e8f4] p-6 sm:p-10 flex items-center justify-center overflow-hidden">
        <div className="w-full bg-white rounded-[16px] shadow-xl overflow-hidden text-[#081c54] grid grid-cols-12">
          <div className="col-span-4 bg-[#081c54] text-white p-4 space-y-2">
            <div className="text-xs font-bold text-[#f2652f] mb-3">EDI Hub</div>
            {['204 Load Tender', '940 Ship Order', '856 ASN Sync', '210 Freight Inv', '997 Acks'].map(
              (item, i) => (
                <div
                  key={item}
                  className={`text-[11px] px-2 py-1 rounded ${
                    i === 0 ? 'bg-[#1368f6] text-white font-semibold' : 'text-white/70'
                  }`}
                >
                  {item}
                </div>
              )
            )}
          </div>
          <div className="col-span-8 p-4">
            <div className="text-xs font-bold mb-2">WMS &amp; TMS Automation</div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-[#eef3ff]">
                <div className="text-[9px] text-gray-500">997/999 Compliance</div>
                <div className="text-xl font-bold text-[#002ca0]">99.8%</div>
              </div>
              <div className="flex-1 h-12 flex items-end gap-1">
                {[45, 60, 72, 68, 85, 92, 96].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className="flex-1 bg-[#1368f6] rounded-t"
                  />
                ))}
              </div>
            </div>
            <div className="space-y-1.5 text-[10px] text-gray-600">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>Zero manual re-keying into TMS/WMS</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-[#f2652f]" />
                <span>API-to-EDI bridge active for REST partners</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'selfcare') {
    return (
      <div className="w-full aspect-[16/11] rounded-[20px] bg-gradient-to-br from-[#081c54] to-[#002ca0] p-6 sm:p-10 flex items-center justify-center overflow-hidden text-white">
        <div className="w-full max-w-[300px] bg-[#061238] rounded-[22px] p-5 shadow-2xl border border-white/15">
          <div className="text-xs font-bold text-[#edad4f] mb-3">Operational AI Forecast</div>
          <div className="grid grid-cols-2 gap-2.5 mb-3">
            <div className="rounded-xl bg-white/10 p-3">
              <Warehouse className="w-4 h-4 text-[#1368f6] mb-1" />
              <div className="text-[10px] font-semibold">Dock Capacity</div>
              <div className="text-sm font-bold">+24%</div>
            </div>
            <div className="rounded-xl bg-white/10 p-3">
              <ShieldCheck className="w-4 h-4 text-[#f2652f] mb-1" />
              <div className="text-[10px] font-semibold">210/810 Audit</div>
              <div className="text-sm font-bold">Auto-Matched</div>
            </div>
          </div>
          <div className="h-8 rounded-lg bg-white/10 flex items-center justify-between px-3 text-[10px]">
            <span>IBM watsonx Exception Engine</span>
            <span className="text-emerald-400 font-bold">Live</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[16/11] rounded-[20px] bg-gradient-to-br from-[#fff3ee] to-[#ffe4d9] p-6 sm:p-10 flex items-center justify-center overflow-hidden">
      <div className="flex gap-4 -rotate-3">
        <div className="w-[180px] sm:w-[205px] bg-white rounded-[22px] p-4 shadow-xl text-[#081c54]">
          <div className="text-xs font-bold mb-2 text-[#002ca0]">Partner Certification</div>
          <div className="rounded-xl bg-[#f2652f] text-white p-3 mb-2">
            <div className="text-xs font-bold">856 ASN &amp; 810</div>
            <div className="text-[10px] opacity-90">0 Retailer Chargebacks</div>
          </div>
          <div className="flex justify-between text-[10px] font-semibold text-gray-600">
            <span>997</span>
            <span>999</span>
            <span>TA1</span>
          </div>
        </div>
        <div className="hidden sm:block w-[180px] bg-[#002ca0] text-white rounded-[22px] p-4 shadow-xl translate-y-4">
          <div className="text-xs font-bold mb-2">Go-Live Velocity</div>
          <div className="text-lg font-extrabold leading-snug">3x Faster Onboarding</div>
          <div className="mt-4 inline-block text-[10px] bg-white text-[#002ca0] px-2.5 py-1 rounded-full font-bold">
            Automated Scripts
          </div>
        </div>
      </div>
    </div>
  );
};
