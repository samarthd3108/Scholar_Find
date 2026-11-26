import React, { useState, useMemo } from 'react';
import { Scholarship, EligibilityResult, StudentProfile } from '../types';
import { ScholarshipCard } from './ScholarshipCard';
import { Search, Filter, BookOpen, Sparkles, Building2, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';

interface ExploreViewProps {
  scholarships: Scholarship[];
  savedIds: string[];
  studentProfile: StudentProfile | null;
  onViewDetails: (scholarship: Scholarship, result?: EligibilityResult) => void;
  onApplyNow: (scholarship: Scholarship) => void;
  onToggleSave: (id: string) => void;
  onStartEligibilityCheck: () => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  scholarships,
  savedIds,
  studentProfile,
  onViewDetails,
  onApplyNow,
  onToggleSave,
  onStartEligibilityCheck
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedScope, setSelectedScope] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const filteredScholarships = useMemo(() => {
    return scholarships.filter((s) => {
      const matchesSearch =
        !searchTerm ||
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = selectedType === 'All' || s.type === selectedType;
      const matchesScope = selectedScope === 'All' || s.scope === selectedScope;
      const matchesLevel =
        selectedLevel === 'All' ||
        s.educationLevel.some((lvl) => lvl.toLowerCase() === selectedLevel.toLowerCase() || lvl === 'All' as any);

      return matchesSearch && matchesType && matchesScope && matchesLevel;
    });
  }, [scholarships, searchTerm, selectedType, selectedScope, selectedLevel]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-[#E5E1DA] pb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xs bg-[#FFFBEB] text-[#B45309] text-[10px] uppercase font-bold tracking-widest mb-3 border border-[#FDE68A]">
            <BookOpen className="w-3.5 h-3.5 text-[#B45309]" />
            <span>Complete Scholarship Repository</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-light text-[#2D2A26] tracking-tight">
            Explore All <span className="italic text-[#8C867E]">Scholarships.</span>
          </h1>
          <p className="text-sm text-[#5C5751] mt-2 max-w-2xl font-serif">
            Browse active national, state, and corporate scholarships available across various disciplines.
          </p>
        </div>

        <button
          onClick={onStartEligibilityCheck}
          className="px-6 py-3 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-xs transition-all self-start md:self-auto shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#FDE68A]" />
          <span>Check My Eligibility</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xs border border-[#E5E1DA] p-5 mb-8 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C867E]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by keyword, sponsor..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xs border border-[#E5E1DA] bg-[#FCFAF7] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
            />
          </div>

          {/* Education Level */}
          <div>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xs border border-[#E5E1DA] bg-[#FCFAF7] text-[#1A1A1A] font-medium focus:outline-none focus:border-[#1A1A1A]"
            >
              <option value="All">All Education Levels</option>
              <option value="Class 10">Class 10</option>
              <option value="Class 12">Class 12</option>
              <option value="Diploma">Diploma</option>
              <option value="Undergraduate">Undergraduate</option>
              <option value="Postgraduate">Postgraduate</option>
              <option value="PhD">PhD</option>
            </select>
          </div>

          {/* Type */}
          <div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xs border border-[#E5E1DA] bg-[#FCFAF7] text-[#1A1A1A] font-medium focus:outline-none focus:border-[#1A1A1A]"
            >
              <option value="All">All Types (Govt / Private / Trust)</option>
              <option value="Government">Government Schemes</option>
              <option value="Private">Private Foundations</option>
              <option value="Trust">Charitable Trusts</option>
            </select>
          </div>

          {/* Scope */}
          <div>
            <select
              value={selectedScope}
              onChange={(e) => setSelectedScope(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xs border border-[#E5E1DA] bg-[#FCFAF7] text-[#1A1A1A] font-medium focus:outline-none focus:border-[#1A1A1A]"
            >
              <option value="All">All Scopes (National / State)</option>
              <option value="National">National Level</option>
              <option value="State">State Level</option>
              <option value="International">International</option>
            </select>
          </div>
        </div>

        <div className="pt-3 border-t border-[#F2EFE9] flex items-center justify-between text-xs text-[#5C5751]">
          <span>
            Displaying <strong className="text-[#1A1A1A]">{filteredScholarships.length}</strong> scholarships
          </span>
          {(searchTerm || selectedType !== 'All' || selectedScope !== 'All' || selectedLevel !== 'All') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedType('All');
                setSelectedScope('All');
                setSelectedLevel('All');
              }}
              className="text-[#1A1A1A] underline underline-offset-4 hover:text-[#5C5751] font-bold text-xs uppercase tracking-wider"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Scholarships Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredScholarships.map((sch) => {
          // Convert to pseudo EligibilityResult for consistent card rendering
          const pseudoResult: EligibilityResult = {
            scholarship: sch,
            eligible: true,
            matchPercentage: 90,
            reasons: sch.eligibilityCriteria.slice(0, 3),
            missingRequirements: []
          };

          return (
            <ScholarshipCard
              key={sch.id}
              result={pseudoResult}
              isSaved={savedIds.includes(sch.id)}
              onViewDetails={onViewDetails}
              onApplyNow={onApplyNow}
              onToggleSave={onToggleSave}
            />
          );
        })}
      </div>
    </div>
  );
};
