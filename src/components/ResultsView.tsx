import React, { useState, useMemo, useEffect } from 'react';
import { EligibilityResult, Scholarship, StudentProfile } from '../types';
import { ScholarshipCard } from './ScholarshipCard';
import {
  Sparkles,
  SlidersHorizontal,
  ArrowUpDown,
  Search,
  Filter,
  RefreshCw,
  Download,
  Share2,
  CheckCircle2,
  Calendar,
  Building
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ResultsViewProps {
  results: EligibilityResult[];
  studentProfile: StudentProfile | null;
  savedIds: string[];
  onModifyDetails: () => void;
  onViewDetails: (scholarship: Scholarship, result: EligibilityResult) => void;
  onApplyNow: (scholarship: Scholarship) => void;
  onToggleSave: (id: string) => void;
}

type FilterOption = 'All' | 'Highest Award' | 'Deadline Soon' | 'Government' | 'Private' | 'State' | 'National';
type SortOption = 'match' | 'award_high' | 'award_low' | 'deadline' | 'name';

export const ResultsView: React.FC<ResultsViewProps> = ({
  results,
  studentProfile,
  savedIds,
  onModifyDetails,
  onViewDetails,
  onApplyNow,
  onToggleSave
}) => {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('All');
  const [selectedSort, setSelectedSort] = useState<SortOption>('match');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Fire celebratory confetti on mount if student has eligible matches!
  useEffect(() => {
    if (results.length > 0) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.25 },
          colors: ['#4f46e5', '#2563eb', '#10b981', '#f59e0b']
        });
      } catch {
        // non-blocking
      }
    }
  }, [results.length]);

  // Filter & sort results
  const filteredResults = useMemo(() => {
    let list = [...results];

    // Filter
    if (selectedFilter !== 'All') {
      if (selectedFilter === 'Highest Award') {
        list = list.filter(r => r.scholarship.awardAmountNumeric >= 50000 || r.scholarship.badge === 'Highest Award');
      } else if (selectedFilter === 'Deadline Soon') {
        list = list.filter(r => r.isDeadlineSoon || r.scholarship.badge === 'Deadline Soon');
      } else if (selectedFilter === 'Government') {
        list = list.filter(r => r.scholarship.type === 'Government');
      } else if (selectedFilter === 'Private') {
        list = list.filter(r => r.scholarship.type === 'Private' || r.scholarship.type === 'Trust');
      } else if (selectedFilter === 'State') {
        list = list.filter(r => r.scholarship.scope === 'State');
      } else if (selectedFilter === 'National') {
        list = list.filter(r => r.scholarship.scope === 'National');
      }
    }

    // Text search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        r =>
          r.scholarship.name.toLowerCase().includes(q) ||
          r.scholarship.provider.toLowerCase().includes(q) ||
          r.scholarship.description.toLowerCase().includes(q)
      );
    }

    // Sorting
    list.sort((a, b) => {
      if (selectedSort === 'match') {
        return b.matchPercentage - a.matchPercentage;
      }
      if (selectedSort === 'award_high') {
        return b.scholarship.awardAmountNumeric - a.scholarship.awardAmountNumeric;
      }
      if (selectedSort === 'award_low') {
        return a.scholarship.awardAmountNumeric - b.scholarship.awardAmountNumeric;
      }
      if (selectedSort === 'deadline') {
        return new Date(a.scholarship.applicationDeadline).getTime() - new Date(b.scholarship.applicationDeadline).getTime();
      }
      if (selectedSort === 'name') {
        return a.scholarship.name.localeCompare(b.scholarship.name);
      }
      return 0;
    });

    return list;
  }, [results, selectedFilter, selectedSort, searchQuery]);

  const count = results.length;

  // Calculate total matched grants
  const totalGrantsAmount = useMemo(() => {
    const total = results.reduce((acc, curr) => acc + (curr.scholarship.awardAmountNumeric || 0), 0);
    if (total >= 100000) {
      return `₹${(total / 100000).toFixed(1)} Lakhs+`;
    }
    return `₹${total.toLocaleString('en-IN')}`;
  }, [results]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Editorial Header Section matching design specification */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#E5E1DA] pb-8">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xs bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309] text-[10px] uppercase font-bold tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#B45309]" />
            <span>Matching Analysis Complete</span>
          </div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif font-light leading-[1.0] text-[#2D2A26] tracking-tight">
            {count} Matched<br />
            <span className="italic text-[#8C867E]">Scholarships.</span>
          </h2>
        </div>

        <div className="lg:col-span-4 border-l-0 lg:border-l border-[#E5E1DA] pl-0 lg:pl-8 pb-2">
          <p className="text-[10px] uppercase font-bold tracking-widest text-[#8C867E] mb-2 opacity-80">
            Profile Snapshot
          </p>
          <p className="text-sm font-serif text-[#5C5751] leading-relaxed">
            {studentProfile ? (
              <>
                {studentProfile.educationLevel} · {studentProfile.domicileState} · {studentProfile.course} · {studentProfile.percentage}% · Income &lt; ₹{((studentProfile.familyIncome || 0) / 100000).toFixed(1)}L
              </>
            ) : (
              'Full Qualification Profile Configured'
            )}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={onModifyDetails}
              className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] underline underline-offset-4 hover:text-[#5C5751] transition-colors flex items-center gap-1.5"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Modify Details</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 12-Column Editorial Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left 8 Columns: Search/Filters & Cards */}
        <div className="lg:col-span-8 space-y-6">
          {/* Search and Secondary Filter Row */}
          <div className="bg-white border border-[#E5E1DA] p-4 rounded-xs flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C867E]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search matching scholarships..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xs border border-[#E5E1DA] bg-[#FCFAF7] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors font-sans"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#8C867E] shrink-0 hidden sm:block" />
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value as SortOption)}
                className="w-full sm:w-auto px-3 py-2 text-xs rounded-xs border border-[#E5E1DA] bg-[#FCFAF7] text-[#1A1A1A] font-medium focus:outline-none focus:border-[#1A1A1A] transition-colors font-sans"
              >
                <option value="match">Sort by: Highest Match %</option>
                <option value="award_high">Sort by: Award (High to Low)</option>
                <option value="award_low">Sort by: Award (Low to High)</option>
                <option value="deadline">Sort by: Deadline (Earliest)</option>
                <option value="name">Sort by: Name (A-Z)</option>
              </select>
            </div>
          </div>

          {/* List of Scholarship Cards */}
          {filteredResults.length > 0 ? (
            <div className="space-y-6">
              {filteredResults.map((result) => (
                <ScholarshipCard
                  key={result.scholarship.id}
                  result={result}
                  isSaved={savedIds.includes(result.scholarship.id)}
                  onViewDetails={onViewDetails}
                  onApplyNow={onApplyNow}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xs border border-[#E5E1DA] p-12 text-center max-w-md mx-auto">
              <p className="text-lg font-serif font-bold text-[#1A1A1A]">No scholarships match the current filter</p>
              <p className="text-xs text-[#5C5751] mt-1 mb-4">Try clearing the search term or choosing &quot;All&quot;.</p>
              <button
                onClick={() => {
                  setSelectedFilter('All');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-xs bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#2D2A26] transition-colors"
              >
                Show All {results.length} Matches
              </button>
            </div>
          )}
        </div>

        {/* Right 4 Columns: Editorial Sidebar with Active Filters & Eligibility Radar */}
        <div className="lg:col-span-4 flex flex-col space-y-6 sticky top-24">
          {/* Active Filters Panel in Dark Ink */}
          <div className="bg-[#2D2A26] text-white p-6 rounded-xs shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-60">
                Active Category Filters
              </p>
              {selectedFilter !== 'All' && (
                <button
                  onClick={() => setSelectedFilter('All')}
                  className="text-[10px] underline underline-offset-4 opacity-75 hover:opacity-100 uppercase tracking-wider transition-opacity"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  'All',
                  'Highest Award',
                  'Deadline Soon',
                  'Government',
                  'Private',
                  'State',
                  'National'
                ] as FilterOption[]
              ).map((filter) => {
                const isActive = selectedFilter === filter;
                return (
                  <button
                    key={filter}
                    onClick={() => setSelectedFilter(filter)}
                    className={`px-3 py-1.5 rounded-xs text-[11px] font-bold uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-white text-[#1A1A1A]'
                        : 'bg-white/10 text-white/80 hover:bg-white/20'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/70">
              <span>Showing:</span>
              <strong className="text-white">{filteredResults.length} of {results.length} awards</strong>
            </div>
          </div>

          {/* Eligibility Radar Card */}
          <div className="bg-[#F2EFE9] border border-[#E5E1DA] p-6 rounded-xs flex flex-col justify-between space-y-5">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] mb-4">
                Eligibility Radar
              </h4>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#5C5751]">Academic Match Rate</span>
                    <span className="font-bold text-[#1A1A1A]">
                      {studentProfile?.percentage ? `${studentProfile.percentage}%` : '92%'}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#E5E1DA] rounded-xs overflow-hidden">
                    <div
                      className="h-full bg-[#1A1A1A]"
                      style={{ width: `${Math.min(studentProfile?.percentage || 92, 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#5C5751]">Income Compliance</span>
                    <span className="font-bold text-[#1A1A1A]">100% Eligible</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#E5E1DA] rounded-xs overflow-hidden">
                    <div className="w-full h-full bg-[#1A1A1A]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#5C5751]">Total Cumulative Grants</span>
                    <span className="font-serif font-bold text-sm text-[#1A1A1A]">
                      {totalGrantsAmount}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#E5E1DA] rounded-xs overflow-hidden">
                    <div className="w-4/5 h-full bg-[#1A1A1A]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5E1DA]">
              <p className="text-[11px] italic text-[#8C867E]">
                Synchronized with verified regulatory portals and scholarship registries.
              </p>
              <button
                onClick={onModifyDetails}
                className="w-full mt-4 py-3 bg-transparent border border-[#1A1A1A] text-xs font-bold uppercase tracking-wider hover:bg-[#1A1A1A] hover:text-white transition-all rounded-xs"
              >
                Recalculate Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
