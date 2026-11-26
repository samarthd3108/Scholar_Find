import React from 'react';
import { Scholarship, EligibilityResult } from '../types';
import {
  X,
  Building2,
  Calendar,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Heart,
  FileText,
  Award,
  Sparkles,
  Clock,
  Layers,
  HelpCircle,
  Globe,
  GraduationCap,
  Users,
  MapPin,
  Mail,
  Phone,
  ShieldCheck,
  Check,
  BookOpen,
  Info,
  DollarSign
} from 'lucide-react';

interface ScholarshipDetailsModalProps {
  scholarship: Scholarship | null;
  result?: EligibilityResult | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onApplyNow: (scholarship: Scholarship) => void;
}

export const ScholarshipDetailsModal: React.FC<ScholarshipDetailsModalProps> = ({
  scholarship,
  result,
  isSaved,
  onClose,
  onToggleSave,
  onApplyNow
}) => {
  if (!scholarship) return null;

  let formattedDeadline = scholarship.applicationDeadline;
  try {
    const d = new Date(scholarship.applicationDeadline);
    formattedDeadline = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    // fallback
  }

  let formattedStartDate = scholarship.applicationStartDate;
  if (scholarship.applicationStartDate) {
    try {
      const d = new Date(scholarship.applicationStartDate);
      formattedStartDate = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch {
      // fallback
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A1A1A]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-150">
      <div className="relative w-full max-w-3xl bg-[#FCFAF7] rounded-xs shadow-2xl border border-[#E5E1DA] overflow-hidden my-6 max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-6 pb-5 border-b border-[#E5E1DA] flex items-start justify-between gap-4 bg-white">
          <div className="space-y-1.5 flex-1 pr-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-xs bg-[#F8F5F0] text-[#5C5751] border border-[#E5E1DA]">
                {scholarship.type}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-xs bg-[#F8F5F0] text-[#5C5751] border border-[#E5E1DA]">
                {scholarship.scope} Scope
              </span>
              {scholarship.schemeCode && (
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs bg-[#F1F5F9] text-[#334155] border border-[#E2E8F0]">
                  Ref: {scholarship.schemeCode}
                </span>
              )}
              {scholarship.academicSession && (
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE]">
                  Session: {scholarship.academicSession}
                </span>
              )}
              {result && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-xs bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                  <Sparkles className="w-3 h-3 text-[#B45309]" />
                  {result.matchPercentage}% Match
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1A1A] leading-snug pt-1">
              {scholarship.name}
            </h2>
            <p className="text-xs text-[#8C867E] flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#8C867E]" />
              <span>{scholarship.provider}</span>
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xs text-[#8C867E] hover:text-[#1A1A1A] hover:bg-[#F2EFE9] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - Scrollable */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1 text-[#2D2A26] text-sm">
          {/* Key Summary Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-xs bg-white border border-[#E5E1DA]">
            <div>
              <span className="text-[10px] font-bold text-[#8C867E] uppercase tracking-widest block mb-1">
                Grant Award
              </span>
              <span className="text-2xl font-serif font-bold text-[#1A1A1A] block">
                {scholarship.awardAmount}
              </span>
              {(scholarship.disbursalType || scholarship.disbursalMethod) && (
                <span className="text-[10px] text-[#5C5751] mt-0.5 block">
                  {[scholarship.disbursalType, scholarship.disbursalMethod].filter(Boolean).join(' • ')}
                </span>
              )}
            </div>

            <div>
              <span className="text-[10px] font-bold text-[#8C867E] uppercase tracking-widest block mb-1">
                Application Deadline
              </span>
              <span className="text-sm font-bold text-[#1A1A1A] flex items-center gap-1.5 mt-1">
                <Calendar className="w-4 h-4 text-[#8C867E]" />
                {formattedDeadline}
              </span>
              {formattedStartDate && (
                <span className="text-[10px] text-[#8C867E] mt-0.5 block">
                  Opens: {formattedStartDate}
                </span>
              )}
            </div>

            <div>
              <span className="text-[10px] font-bold text-[#8C867E] uppercase tracking-widest block mb-1">
                Beneficiary Slots
              </span>
              <span className="text-sm font-bold text-[#1A1A1A] flex items-center gap-1.5 mt-1">
                <Users className="w-4 h-4 text-[#8C867E]" />
                {scholarship.totalSlots || 'Merit / Quota Based'}
              </span>
              <span className="text-[10px] text-[#065F46] font-medium mt-0.5 block">
                Status: {scholarship.status || 'Active'}
              </span>
            </div>
          </div>

          {/* Student's Personalized Eligibility Explanation */}
          {result && (
            <div className="p-5 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA]">
              <h4 className="text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                Verified Eligibility Justification
              </h4>
              <ul className="space-y-1.5 text-xs text-[#5C5751]">
                {result.reasons.map((r, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-700 font-bold shrink-0">✓</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Missing Requirements if viewed in explore mode when not eligible */}
          {result && !result.eligible && result.missingRequirements.length > 0 && (
            <div className="p-5 rounded-xs bg-[#FEF2F2] border border-[#FECACA]">
              <h4 className="text-[10px] font-bold text-[#991B1B] uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-[#991B1B]" />
                Unmet Mandatory Criteria
              </h4>
              <ul className="space-y-1.5 text-xs text-[#991B1B]">
                {result.missingRequirements.map((m, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-bold shrink-0">✕</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Detailed Criteria Matrix */}
          <div className="bg-white rounded-xs border border-[#E5E1DA] p-5 space-y-4">
            <h4 className="text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest pb-2 border-b border-[#E5E1DA] flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#1A1A1A]" />
              Scheme Eligibility Specifications & Criteria
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block mb-1">
                  Target Education Levels
                </span>
                <div className="flex flex-wrap gap-1">
                  {scholarship.educationLevel.map((lvl, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA] font-semibold text-[#1A1A1A] text-[11px]">
                      {lvl}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block mb-1">
                  Eligible Academic Disciplines / Courses
                </span>
                <div className="flex flex-wrap gap-1">
                  {scholarship.eligibleCourses.map((crs, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA] font-semibold text-[#1A1A1A] text-[11px]">
                      {crs}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block mb-1">
                  Minimum Academic Score
                </span>
                <span className="font-bold text-[#1A1A1A] text-xs">
                  {scholarship.minimumPercentage}% aggregate in previous qualifying examination
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block mb-1">
                  Year of Study / Admission
                </span>
                <span className="font-bold text-[#1A1A1A] text-xs">
                  {scholarship.currentYearOfStudy || 'Any Year of Study'}
                  {scholarship.passingYearRestriction ? ` (${scholarship.passingYearRestriction})` : ''}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block mb-1">
                  Annual Family Income Ceiling
                </span>
                <span className="font-bold text-[#1A1A1A] text-xs">
                  {scholarship.maximumFamilyIncome !== null && scholarship.maximumFamilyIncome !== undefined && scholarship.maximumFamilyIncome > 0
                    ? `Up to ₹${scholarship.maximumFamilyIncome.toLocaleString()} / year`
                    : 'No Income Cap / Open Merit'}
                </span>
                {scholarship.incomeCertificateMandatory && (
                  <span className="text-[10px] text-[#B45309] block mt-0.5 font-medium">
                    • Competent Authority Income Certificate Mandatory
                  </span>
                )}
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block mb-1">
                  Gender Eligibility
                </span>
                <span className="font-bold text-[#1A1A1A] text-xs">
                  {scholarship.eligibleGender === 'All' ? 'Open to All Genders' : `${scholarship.eligibleGender} Candidates Only`}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block mb-1">
                  Eligible Social Categories
                </span>
                <div className="flex flex-wrap gap-1">
                  {scholarship.eligibleCategories.map((cat, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA] font-semibold text-[#1A1A1A] text-[11px]">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block mb-1">
                  Eligible States & Domicile
                </span>
                <div className="flex flex-wrap gap-1">
                  {scholarship.eligibleStates.map((st, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA] font-semibold text-[#1A1A1A] text-[11px]">
                      {st}
                    </span>
                  ))}
                </div>
              </div>

              {scholarship.institutionType && (
                <div className="sm:col-span-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block mb-1">
                    Eligible Institutions
                  </span>
                  <span className="font-bold text-[#1A1A1A] text-xs">
                    {scholarship.institutionType}
                  </span>
                </div>
              )}
            </div>

            {/* Affirmative Action & Priority Badges */}
            {(scholarship.requiresMinority || scholarship.requiresDisability || scholarship.requiresSingleParent || scholarship.requiresFirstGen) && (
              <div className="pt-3 border-t border-[#E5E1DA]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block mb-2">
                  Special Affirmative Action & Reserved Quotas:
                </span>
                <div className="flex flex-wrap gap-2">
                  {scholarship.requiresMinority && (
                    <span className="px-2.5 py-1 rounded-xs bg-[#F0FDF4] text-[#166534] border border-[#BBF7D0] text-[11px] font-bold flex items-center gap-1">
                      <Check className="w-3 h-3" /> Notified Religious Minorities
                    </span>
                  )}
                  {scholarship.requiresDisability && (
                    <span className="px-2.5 py-1 rounded-xs bg-[#EFF6FF] text-[#1E40AF] border border-[#BFDBFE] text-[11px] font-bold flex items-center gap-1">
                      <Check className="w-3 h-3" /> Differently Abled / PwD (40%+)
                    </span>
                  )}
                  {scholarship.requiresSingleParent && (
                    <span className="px-2.5 py-1 rounded-xs bg-[#FFF7ED] text-[#9A3412] border border-[#FFEDD5] text-[11px] font-bold flex items-center gap-1">
                      <Check className="w-3 h-3" /> Single Parent / Orphan Student
                    </span>
                  )}
                  {scholarship.requiresFirstGen && (
                    <span className="px-2.5 py-1 rounded-xs bg-[#FAF5FF] text-[#6B21A8] border border-[#F3E8FF] text-[11px] font-bold flex items-center gap-1">
                      <Check className="w-3 h-3" /> First-Generation Learner
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <h4 className="text-[10px] font-bold text-[#8C867E] uppercase tracking-widest mb-2">
              Program Overview
            </h4>
            <p className="text-xs leading-relaxed text-[#5C5751]">
              {scholarship.description}
            </p>
          </div>

          {/* Official Criteria */}
          {scholarship.eligibilityCriteria && scholarship.eligibilityCriteria.length > 0 && (
            <div>
              <h4 className="text-[10px] font-bold text-[#8C867E] uppercase tracking-widest mb-2.5">
                Official Regulatory Criteria
              </h4>
              <ul className="space-y-1.5 text-xs text-[#5C5751]">
                {scholarship.eligibilityCriteria.map((crit, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A] mt-1.5 shrink-0" />
                    <span>{crit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Selection Process */}
          {scholarship.selectionProcess && (
            <div>
              <h4 className="text-[10px] font-bold text-[#8C867E] uppercase tracking-widest mb-2">
                Selection & Evaluation Process
              </h4>
              <p className="text-xs text-[#5C5751] leading-relaxed bg-white p-4 rounded-xs border border-[#E5E1DA]">
                {scholarship.selectionProcess}
              </p>
            </div>
          )}

          {/* Renewal Conditions */}
          {scholarship.renewalConditions && (
            <div>
              <h4 className="text-[10px] font-bold text-[#8C867E] uppercase tracking-widest mb-2">
                Renewal & Retention Requirements
              </h4>
              <p className="text-xs text-[#5C5751] leading-relaxed bg-white p-4 rounded-xs border border-[#E5E1DA]">
                {scholarship.renewalConditions}
              </p>
            </div>
          )}

          {/* Terms & Conditions */}
          {scholarship.termsAndConditions && (
            <div>
              <h4 className="text-[10px] font-bold text-[#8C867E] uppercase tracking-widest mb-2">
                Terms, Conditions & Ineligibility Clauses
              </h4>
              <p className="text-xs text-[#5C5751] leading-relaxed bg-white p-4 rounded-xs border border-[#E5E1DA]">
                {scholarship.termsAndConditions}
              </p>
            </div>
          )}

          {/* Required Documents */}
          <div>
            <h4 className="text-[10px] font-bold text-[#8C867E] uppercase tracking-widest mb-2.5 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-[#1A1A1A]" />
              Mandatory Application Documentation Checklist
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {scholarship.requiredDocuments.map((doc, idx) => (
                <div key={idx} className="p-3 rounded-xs border border-[#E5E1DA] bg-white text-xs flex items-center gap-2">
                  <span className="text-[#1A1A1A] font-bold">•</span>
                  <span className="text-[#2D2A26] font-medium">{doc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Helpdesk & Support Contact */}
          {(scholarship.helpdeskEmail || scholarship.helpdeskPhone) && (
            <div className="p-4 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-[#5C5751]">
                <HelpCircle className="w-4 h-4 text-[#1A1A1A]" />
                <span className="font-bold text-[#1A1A1A]">Official Scheme Helpdesk:</span>
              </div>
              <div className="flex items-center gap-4 flex-wrap text-xs">
                {scholarship.helpdeskEmail && (
                  <a href={`mailto:${scholarship.helpdeskEmail}`} className="flex items-center gap-1 font-mono text-[#1A1A1A] hover:underline">
                    <Mail className="w-3.5 h-3.5 text-[#8C867E]" />
                    <span>{scholarship.helpdeskEmail}</span>
                  </a>
                )}
                {scholarship.helpdeskPhone && (
                  <a href={`tel:${scholarship.helpdeskPhone}`} className="flex items-center gap-1 font-mono text-[#1A1A1A] hover:underline">
                    <Phone className="w-3.5 h-3.5 text-[#8C867E]" />
                    <span>{scholarship.helpdeskPhone}</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-5 border-t border-[#E5E1DA] bg-white flex items-center justify-between gap-3">
          <button
            onClick={() => onToggleSave(scholarship.id)}
            className={`px-5 py-2.5 rounded-xs border text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors ${
              isSaved
                ? 'border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100'
                : 'border-[#1A1A1A] bg-transparent text-[#1A1A1A] hover:bg-[#F2EFE9]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-[#8C867E]'}`} />
            <span>{isSaved ? 'Saved to Profile' : 'Save Scholarship'}</span>
          </button>

          <button
            onClick={() => onApplyNow(scholarship)}
            className="px-6 py-2.5 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-xs transition-colors"
          >
            <span>Apply on Official Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

