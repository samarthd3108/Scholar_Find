import React from 'react';
import { EligibilityResult, Scholarship } from '../types';
import { SearchX, RefreshCw, AlertTriangle, ArrowRight, HelpCircle, BookOpen } from 'lucide-react';

interface NoMatchViewProps {
  nearMisses: EligibilityResult[];
  onModifySearch: () => void;
  onExploreAll: () => void;
  onViewDetails: (scholarship: Scholarship, result: EligibilityResult) => void;
}

export const NoMatchView: React.FC<NoMatchViewProps> = ({
  nearMisses,
  onModifySearch,
  onExploreAll,
  onViewDetails
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-14 text-center">
      {/* Empty Icon */}
      <div className="w-16 h-16 rounded-xs bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309] flex items-center justify-center mx-auto mb-6 shadow-xs">
        <SearchX className="w-8 h-8" />
      </div>

      <h2 className="text-4xl sm:text-5xl font-serif font-light text-[#2D2A26] tracking-tight">
        No Matching Scholarships <span className="italic text-[#8C867E]">Found.</span>
      </h2>

      <p className="mt-3 text-sm sm:text-base text-[#5C5751] max-w-xl mx-auto leading-relaxed font-serif">
        We couldn&apos;t find active scholarships matching all your specified statutory criteria. You can revise your profile parameters and re-query.
      </p>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={onModifySearch}
          className="px-6 py-3 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-xs transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Update Student Details</span>
        </button>

        <button
          onClick={onExploreAll}
          className="px-6 py-3 rounded-xs bg-white hover:bg-[#F2EFE9] border border-[#E5E1DA] text-[#1A1A1A] text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-colors"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#8C867E]" />
          <span>Browse All Registry</span>
        </button>
      </div>

      {/* Recommended Next Steps */}
      <div className="mt-14 text-left bg-white rounded-xs border border-[#E5E1DA] p-6 sm:p-8 shadow-xs">
        <h3 className="text-xl font-serif font-bold text-[#1A1A1A] mb-5 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#1A1A1A]" />
          Recommended Consultations & Actions
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <li className="p-4 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA] flex items-start gap-3">
            <span className="text-[#1A1A1A] font-bold">•</span>
            <div>
              <p className="font-bold uppercase text-[10px] tracking-wider text-[#1A1A1A]">Check Specific Fields</p>
              <p className="text-[#5C5751] mt-1 leading-relaxed">Ensure academic percentages, state domicile, and annual gross income reflect authentic records.</p>
            </div>
          </li>
          <li className="p-4 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA] flex items-start gap-3">
            <span className="text-[#1A1A1A] font-bold">•</span>
            <div>
              <p className="font-bold uppercase text-[10px] tracking-wider text-[#1A1A1A]">Subsequent Cycle Releases</p>
              <p className="text-[#5C5751] mt-1 leading-relaxed">New central ministries and corporate trusts routinely announce opportunities each quarter.</p>
            </div>
          </li>
          <li className="p-4 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA] flex items-start gap-3">
            <span className="text-[#1A1A1A] font-bold">•</span>
            <div>
              <p className="font-bold uppercase text-[10px] tracking-wider text-[#1A1A1A]">General Merit Endowments</p>
              <p className="text-[#5C5751] mt-1 leading-relaxed">Certain private foundations do not enforce stringent categorical or domicile boundaries.</p>
            </div>
          </li>
          <li className="p-4 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA] flex items-start gap-3">
            <span className="text-[#1A1A1A] font-bold">•</span>
            <div>
              <p className="font-bold uppercase text-[10px] tracking-wider text-[#1A1A1A]">Examine Near-Misses</p>
              <p className="text-[#5C5751] mt-1 leading-relaxed">Review programs below where your qualifications fell short by only one criterion.</p>
            </div>
          </li>
        </ul>
      </div>

      {/* Near Misses section */}
      {nearMisses.length > 0 && (
        <div className="mt-12 text-left">
          <div className="mb-5">
            <h3 className="text-2xl font-serif font-bold text-[#1A1A1A] flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#B45309]" />
              Near-Miss Scholarship Matches
            </h3>
            <p className="text-xs text-[#8C867E] mt-1 font-serif">
              You were remarkably close to qualifying for these programs. Note the specific missed criteria below:
            </p>
          </div>

          <div className="space-y-3">
            {nearMisses.map((nearResult) => (
              <div
                key={nearResult.scholarship.id}
                className="bg-white rounded-xs border border-[#E5E1DA] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs hover:border-[#1A1A1A] transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs bg-[#F8F5F0] text-[#5C5751] border border-[#E5E1DA]">
                      {nearResult.scholarship.type}
                    </span>
                    <span className="text-xs font-serif font-bold text-[#1A1A1A]">
                      {nearResult.scholarship.awardAmount}
                    </span>
                  </div>
                  <h4 className="text-base font-serif font-bold text-[#1A1A1A] mt-1">
                    {nearResult.scholarship.name}
                  </h4>
                  <div className="mt-2 space-y-1">
                    {nearResult.missingRequirements.map((missing, idx) => (
                      <p key={idx} className="text-xs text-[#991B1B] font-medium flex items-center gap-1.5">
                        <span className="font-bold">✕</span> {missing}
                      </p>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onViewDetails(nearResult.scholarship, nearResult)}
                  className="px-4 py-2 rounded-xs border border-[#1A1A1A] hover:bg-[#F2EFE9] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider shrink-0 transition-colors"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
