import React from 'react';
import { Shield, Sparkles, CheckCircle2, Cpu, Database, Award, ArrowRight } from 'lucide-react';

interface AboutViewProps {
  onStartMatching: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onStartMatching }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Title */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-xs bg-[#FFFBEB] text-[#B45309] text-[10px] uppercase font-bold tracking-widest mb-4 border border-[#FDE68A]">
          <Sparkles className="w-3.5 h-3.5 text-[#B45309]" />
          <span>Transparent Algorithm & Live Architecture</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif font-light text-[#2D2A26] tracking-tight">
          How ScholarFind <span className="italic text-[#8C867E]">Works.</span>
        </h1>
        <p className="mt-4 text-base text-[#5C5751] max-w-xl mx-auto font-serif">
          We bridge the gap between talented students and authentic scholarship funding through intelligent, rule-based matching.
        </p>
      </div>

      {/* Grid of details */}
      <div className="space-y-6">
        <div className="p-8 rounded-xs bg-white border border-[#E5E1DA] shadow-xs">
          <h2 className="text-2xl font-serif font-bold text-[#1A1A1A] flex items-center gap-2.5 mb-3">
            <Cpu className="w-5 h-5 text-[#1A1A1A]" />
            The Decoupled Eligibility Engine
          </h2>
          <p className="text-sm text-[#5C5751] leading-relaxed mb-6">
            Unlike superficial directory sites that show endless lists of expired or irrelevant schemes, ScholarFind runs an authentic server-side eligibility evaluation on every inquiry.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA] flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#1A1A1A] uppercase text-[10px] tracking-wider">Mandatory Gatekeeper Rules</p>
                <p className="text-[#5C5751] mt-1 leading-relaxed">Education level, minimum marks, and income thresholds are evaluated strictly to eliminate non-viable options.</p>
              </div>
            </div>
            <div className="p-4 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA] flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#1A1A1A] uppercase text-[10px] tracking-wider">Weighted Match Score</p>
                <p className="text-[#5C5751] mt-1 leading-relaxed">Specialized quotas (female in STEM, first-generation learners, PwD, single parent) reward targeted compatibility.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 rounded-xs bg-white border border-[#E5E1DA] shadow-xs">
          <h2 className="text-2xl font-serif font-bold text-[#1A1A1A] flex items-center gap-2.5 mb-3">
            <Database className="w-5 h-5 text-[#1A1A1A]" />
            Curated Scholarship Repository
          </h2>
          <p className="text-sm text-[#5C5751] leading-relaxed">
            The platform organizes government, corporate CSR, and charitable trust scholarships in a clean, structured repository so students can filter and evaluate eligibility instantly.
          </p>
        </div>

        <div className="p-8 rounded-xs bg-white border border-[#E5E1DA] shadow-xs">
          <h2 className="text-2xl font-serif font-bold text-[#1A1A1A] flex items-center gap-2.5 mb-3">
            <Shield className="w-5 h-5 text-[#1A1A1A]" />
            Zero-Compromise Privacy
          </h2>
          <p className="text-sm text-[#5C5751] leading-relaxed">
            Your personal background, family income, and marks are only processed in memory for eligibility calculation. We do not require Aadhaar biometric verification or tax documents to browse opportunities.
          </p>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 text-center">
        <button
          onClick={onStartMatching}
          className="px-8 py-3.5 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white font-bold text-xs uppercase tracking-widest inline-flex items-center gap-2.5 shadow-xs transition-colors"
        >
          <span>Find Scholarships Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
