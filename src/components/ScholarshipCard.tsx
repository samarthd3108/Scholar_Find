import React from 'react';
import { Scholarship, EligibilityResult } from '../types';
import {
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Heart,
  Eye,
  Sparkles,
  Shield,
  Clock,
  Award
} from 'lucide-react';

interface ScholarshipCardProps {
  result: EligibilityResult;
  isSaved?: boolean;
  onViewDetails: (scholarship: Scholarship, result: EligibilityResult) => void;
  onApplyNow: (scholarship: Scholarship) => void;
  onToggleSave: (scholarshipId: string) => void;
}

export const ScholarshipCard: React.FC<ScholarshipCardProps> = ({
  result,
  isSaved = false,
  onViewDetails,
  onApplyNow,
  onToggleSave
}) => {
  const { scholarship, matchPercentage, reasons, isDeadlineSoon } = result;

  // Format date
  let formattedDeadline = scholarship.applicationDeadline;
  try {
    const d = new Date(scholarship.applicationDeadline);
    formattedDeadline = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    // fallback
  }

  // Determine badge styling
  const getBadgeStyle = (badgeType?: string) => {
    switch (badgeType) {
      case 'Government':
        return 'bg-[#F1F5F9] text-[#2D2A26] border-[#E2E8F0]';
      case 'Private':
        return 'bg-[#FAF5FF] text-[#581C87] border-[#F3E8FF]';
      case 'Highly Matched':
        return 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]';
      case 'Highest Award':
        return 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]';
      case 'Deadline Soon':
        return 'bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]';
      default:
        return 'bg-[#F8F5F0] text-[#5C5751] border-[#E5E1DA]';
    }
  };

  return (
    <div
      id={`scholarship-card-${scholarship.id}`}
      className="group relative bg-white border border-[#E5E1DA] hover:border-[#1A1A1A] p-6 hover:shadow-xl transition-all duration-300 rounded-xs flex flex-col justify-between"
    >
      {/* Top Card Header */}
      <div>
        {/* Badges & Save Toggle */}
        <div className="flex items-start justify-between gap-2 mb-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {/* Match Score Badge */}
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-xs border ${
                matchPercentage >= 90
                  ? 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
                  : 'bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]'
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#B45309]" />
              {matchPercentage}% Match
            </span>

            {/* Type badge */}
            <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-xs border ${getBadgeStyle(scholarship.type)}`}>
              {scholarship.type}
            </span>

            {/* Urgent deadline badge */}
            {isDeadlineSoon && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-xs bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA]">
                <Clock className="w-3 h-3" />
                Deadline Soon
              </span>
            )}

            {scholarship.badge && scholarship.badge !== scholarship.type && (
              <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-xs border ${getBadgeStyle(scholarship.badge)}`}>
                {scholarship.badge}
              </span>
            )}
          </div>

          {/* Bookmark Button */}
          <button
            onClick={() => onToggleSave(scholarship.id)}
            title={isSaved ? 'Remove from saved' : 'Save scholarship'}
            className={`p-2 rounded-xs transition-colors ${
              isSaved
                ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                : 'text-[#8C867E] hover:text-[#1A1A1A] hover:bg-[#F8F5F0]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
        </div>

        {/* Scholarship Name & Award in Editorial Layout */}
        <div className="flex justify-between items-start gap-4 mb-2">
          <div className="space-y-1 flex-1">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1A1A1A] group-hover:text-[#2D2A26] transition-colors leading-snug">
              {scholarship.name}
            </h3>
            <p className="text-xs text-[#8C867E]">
              Offered by <span className="font-medium text-[#5C5751]">{scholarship.provider}</span>
            </p>
          </div>

          <div className="text-right shrink-0">
            <p className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1A1A]">
              {scholarship.awardAmount}
            </p>
            <p className="text-[10px] text-[#8C867E] uppercase tracking-wider">
              {scholarship.awardAmountNumeric >= 50000 ? 'Grant Value' : 'Scholarship'}
            </p>
          </div>
        </div>

        {/* Information Meta Row */}
        <div className="flex border-t border-[#F2EFE9] pt-3.5 mt-3 justify-between items-center text-xs">
          <div className="flex space-x-6">
            <div>
              <p className="text-[10px] text-[#8C867E] uppercase tracking-wider mb-0.5">Deadline</p>
              <p className="text-xs font-bold text-[#1A1A1A]">{formattedDeadline}</p>
            </div>
            <div>
              <p className="text-[10px] text-[#8C867E] uppercase tracking-wider mb-0.5">Eligibility</p>
              <p className="text-xs font-bold text-[#1A1A1A]">
                {scholarship.educationLevel?.slice(0, 2).join(', ')} · Min {scholarship.minimumPercentage}%
              </p>
            </div>
          </div>
        </div>

        {/* Itemized Reasons Why Student is Eligible */}
        <div className="mt-4 pt-3 border-t border-[#F2EFE9]">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#8C867E] mb-2">
            Why You Qualify:
          </p>
          <div className="space-y-1.5">
            {reasons.slice(0, 3).map((reason, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-[#5C5751]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <span className="line-clamp-1">{reason}</span>
              </div>
            ))}
            {reasons.length > 3 && (
              <p className="text-[10px] text-[#2D2A26] font-bold uppercase tracking-wider pl-5">
                +{reasons.length - 3} more criteria verified
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Card Action Buttons */}
      <div className="flex border-t border-[#F2EFE9] pt-4 mt-5 justify-end items-center gap-2.5">
        <button
          onClick={() => onViewDetails(scholarship, result)}
          className="px-5 py-2 text-xs font-bold uppercase tracking-wider border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors rounded-xs flex items-center gap-1.5"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Details</span>
        </button>

        <button
          onClick={() => onApplyNow(scholarship)}
          className="px-5 py-2 text-xs font-bold uppercase tracking-wider bg-[#1A1A1A] text-white hover:bg-[#2D2A26] transition-colors rounded-xs flex items-center gap-1.5"
        >
          <span>Apply Now</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
