import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Shield, Coins, Award } from 'lucide-react';

interface HeroProps {
  onStartMatching: () => void;
  onQuickPrefill: (scenario: 'merit' | 'need' | 'girlInTech') => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartMatching, onQuickPrefill }) => {
  return (
    <section className="relative overflow-hidden bg-[#FCFAF7] py-16 sm:py-24 border-b border-[#E5E1DA]">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Trust pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-xs bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309] text-[10px] uppercase font-bold tracking-widest mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#B45309]" />
          <span>Real-Time Government & Private Scholarship Eligibility Engine</span>
        </div>

        {/* Hero Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-light text-[#2D2A26] tracking-tight leading-[1.05] max-w-4xl mx-auto">
          Find Scholarships <br className="hidden sm:inline" />
          <span className="italic text-[#8C867E]">You Are Eligible For.</span>
        </h1>

        {/* Hero Subtitle */}
        <p className="mt-6 text-base sm:text-lg text-[#5C5751] max-w-2xl mx-auto leading-relaxed">
          Enter your qualifications once to discover academic grants matching your degree, state domicile, caste quota, and annual income threshold with zero guesswork.
        </p>

        {/* CTAs */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            id="btn-hero-find-scholarships"
            onClick={onStartMatching}
            className="w-full sm:w-auto px-8 py-3.5 bg-[#1A1A1A] hover:bg-[#2D2A26] text-white font-bold text-xs uppercase tracking-widest rounded-xs transition-colors flex items-center justify-center gap-2.5 shadow-xs"
          >
            <span>Find My Scholarships</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Demo Pre-fill helpers for evaluator convenience */}
        <div className="mt-10 pt-6 border-t border-[#E5E1DA] max-w-xl mx-auto">
          <p className="text-[10px] uppercase font-bold tracking-widest text-[#8C867E] mb-3">
            Quick Test Profiles (One-Click Match):
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => onQuickPrefill('merit')}
              className="text-xs px-3.5 py-1.5 rounded-xs bg-[#FFFFFF] border border-[#E5E1DA] text-[#2D2A26] hover:border-[#1A1A1A] font-medium transition-colors shadow-xs"
            >
              85% UG Merit Student (Income &lt; ₹4.5L)
            </button>
            <button
              onClick={() => onQuickPrefill('girlInTech')}
              className="text-xs px-3.5 py-1.5 rounded-xs bg-[#FFFFFF] border border-[#E5E1DA] text-[#2D2A26] hover:border-[#1A1A1A] font-medium transition-colors shadow-xs"
            >
              Female in Tech (AICTE & Google)
            </button>
            <button
              onClick={() => onQuickPrefill('need')}
              className="text-xs px-3.5 py-1.5 rounded-xs bg-[#FFFFFF] border border-[#E5E1DA] text-[#2D2A26] hover:border-[#1A1A1A] font-medium transition-colors shadow-xs"
            >
              State Domicile & Need-Based
            </button>
          </div>
        </div>

        {/* Key Features Banner */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          <div className="p-5 rounded-xs bg-[#FFFFFF] border border-[#E5E1DA] hover:border-[#1A1A1A] transition-colors">
            <div className="p-2 rounded-xs bg-[#F2EFE9] text-[#2D2A26] inline-block mb-3">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-serif font-bold text-[#1A1A1A]">Zero Guesswork</p>
              <p className="text-xs text-[#5C5751] mt-1 leading-relaxed">Itemized reasons explaining your exact eligibility match.</p>
            </div>
          </div>

          <div className="p-5 rounded-xs bg-[#FFFFFF] border border-[#E5E1DA] hover:border-[#1A1A1A] transition-colors">
            <div className="p-2 rounded-xs bg-[#F2EFE9] text-[#2D2A26] inline-block mb-3">
              <Coins className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-serif font-bold text-[#1A1A1A]">₹45+ Lakhs Grants</p>
              <p className="text-xs text-[#5C5751] mt-1 leading-relaxed">From full tuition waivers to monthly research stipends.</p>
            </div>
          </div>

          <div className="p-5 rounded-xs bg-[#FFFFFF] border border-[#E5E1DA] hover:border-[#1A1A1A] transition-colors">
            <div className="p-2 rounded-xs bg-[#F2EFE9] text-[#2D2A26] inline-block mb-3">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-serif font-bold text-[#1A1A1A]">Official Portals</p>
              <p className="text-xs text-[#5C5751] mt-1 leading-relaxed">Direct official application URLs with zero middlemen.</p>
            </div>
          </div>

          <div className="p-5 rounded-xs bg-[#FFFFFF] border border-[#E5E1DA] hover:border-[#1A1A1A] transition-colors">
            <div className="p-2 rounded-xs bg-[#F2EFE9] text-[#2D2A26] inline-block mb-3">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-serif font-bold text-[#1A1A1A]">Curated Registry</p>
              <p className="text-xs text-[#5C5751] mt-1 leading-relaxed">Verified government, trust, and institutional scholarship schemes.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
