import { ShieldCheck, Zap, Globe, Trophy, CheckCircle2, Lock } from 'lucide-react';
import { WaitlistForm } from './WaitlistForm';

export function WaitlistCTA() {
  return (
    <section
      id="waitlist"
      className="relative z-20 w-full bg-[#f8f9fc] py-20 md:py-28 px-4 sm:px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left Column: Content & Form */}
        <div className="flex-1 w-full max-w-xl flex flex-col items-start reveal-left is-visible">
          
          {/* Early Access Label */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[#1e5dd7] text-xs font-bold tracking-wide uppercase mb-6">
            <span className="w-2 h-2 rounded-full bg-[#1e5dd7]" aria-hidden="true" />
            <span>Developer Early Access Beta</span>
          </div>

          <h2 className="display-font text-[34px] sm:text-[42px] md:text-[50px] font-bold text-[#0f172a] leading-[1.12] mb-4 tracking-tight">
            Prove your actual skill.
            <br />
            <span className="text-[#1e5dd7]">Skip the resume filters.</span>
          </h2>
          <p className="text-[#475569] text-[16px] sm:text-[17px] mb-8 leading-[1.6] font-normal">
            Stop losing opportunities to keyword scanners and resume noise. Get evaluated on real-world engineering benchmarks and showcase your authentic capability.
          </p>

          {/* 4 Core Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 w-full">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200/80">
              <div className="w-8 h-8 rounded-lg bg-[#eff6ff] flex items-center justify-center text-[#1e5dd7] shrink-0">
                <ShieldCheck className="w-4 h-4" strokeWidth={2.2} />
              </div>
              <span className="text-[#0f172a] font-semibold text-sm">Verified Credentials</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200/80">
              <div className="w-8 h-8 rounded-lg bg-[#eff6ff] flex items-center justify-center text-[#1e5dd7] shrink-0">
                <Zap className="w-4 h-4" strokeWidth={2.2} />
              </div>
              <span className="text-[#0f172a] font-semibold text-sm">Objective Evaluation</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200/80">
              <div className="w-8 h-8 rounded-lg bg-[#eff6ff] flex items-center justify-center text-[#1e5dd7] shrink-0">
                <Globe className="w-4 h-4" strokeWidth={2.2} />
              </div>
              <span className="text-[#0f172a] font-semibold text-sm">Global Portability</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200/80">
              <div className="w-8 h-8 rounded-lg bg-[#eff6ff] flex items-center justify-center text-[#1e5dd7] shrink-0">
                <Trophy className="w-4 h-4" strokeWidth={2.2} />
              </div>
              <span className="text-[#0f172a] font-semibold text-sm">Merit-First Signal</span>
            </div>
          </div>

          {/* Waitlist Form */}
          <div className="w-full">
            <WaitlistForm onSuccess={() => {}} />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-500 text-xs mt-4">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                Privacy Protected
              </span>
              <span aria-hidden="true">·</span>
              <span>No Spam</span>
              <span aria-hidden="true">·</span>
              <span>Free Beta Assessment</span>
            </div>
          </div>
        </div>

        {/* Right Column: Credential Concept Preview */}
        <div className="flex-1 w-full flex items-center justify-center relative reveal-right is-visible">
          <div className="relative w-full max-w-[380px] rounded-3xl bg-white border border-slate-200 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.12)] overflow-hidden">
            {/* Clean top accent bar */}
            <div className="h-1.5 w-full bg-[#1e5dd7]" />

            <div className="p-7 sm:p-8 text-center flex flex-col items-center">
              {/* Header Row */}
              <div className="w-full flex items-center justify-between border-b border-slate-100 pb-4 mb-7">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#1e5dd7] text-white flex items-center justify-center text-[11px] font-bold tracking-tight">
                    SM
                  </div>
                  <span className="text-xs font-bold text-slate-800 tracking-tight">Verified Credential</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#eff6ff] text-[#1e5dd7] text-[11px] font-semibold border border-[#1e5dd7]/15">
                  Sample
                </span>
              </div>

              <div className="w-16 h-16 rounded-2xl bg-[#eff6ff] flex items-center justify-center mb-5 border border-[#1e5dd7]/15">
                <Trophy className="w-8 h-8 text-[#1e5dd7]" strokeWidth={1.9} />
              </div>

              <h3 className="display-font text-slate-900 text-2xl font-bold mb-1.5 tracking-tight">
                Real Code. Zero Noise.
              </h3>
              <p className="text-slate-500 text-sm mb-7">
                Objective assessment of real engineering tasks
              </p>

              {/* Breakdown Rows */}
              <div className="w-full space-y-4 bg-[#f8f9fc] rounded-2xl p-4 sm:p-5 border border-slate-200/80 text-left">
                <div>
                  <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                    <span className="text-slate-700">Architecture &amp; System Design</span>
                    <span className="text-[#1e5dd7] font-bold">Verified</span>
                  </div>
                  <div className="w-full bg-white rounded-full h-2 overflow-hidden border border-slate-200/80">
                    <div className="bg-[#1e5dd7] h-full rounded-full" style={{ width: '92%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                    <span className="text-slate-700">Live Code Execution &amp; Tests</span>
                    <span className="text-emerald-700 font-bold">Verified</span>
                  </div>
                  <div className="w-full bg-white rounded-full h-2 overflow-hidden border border-slate-200/80">
                    <div className="bg-emerald-600 h-full rounded-full" style={{ width: '96%' }} />
                  </div>
                </div>
              </div>

              {/* Footer Stamp */}
              <div className="mt-6 flex items-center justify-center gap-2 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Standardized, tamper-proof credential</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default WaitlistCTA;
