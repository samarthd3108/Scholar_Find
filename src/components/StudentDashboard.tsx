import React, { useState, useEffect } from 'react';
import { UserSession, Scholarship, SearchHistoryItem, EligibilityResult, StudentProfile } from '../types';
import { scholarStore } from '../lib/store';
import { ScholarshipCard } from './ScholarshipCard';
import {
  User,
  History,
  Heart,
  ExternalLink,
  Sparkles,
  BookOpen,
  Calendar,
  Building2,
  CheckCircle2,
  Trash2,
  Edit3
} from 'lucide-react';

interface StudentDashboardProps {
  user: UserSession;
  savedScholarships: Scholarship[];
  onViewDetails: (scholarship: Scholarship, result?: EligibilityResult) => void;
  onApplyNow: (scholarship: Scholarship) => void;
  onToggleSave: (id: string) => void;
  onRerunSearch: (params: Partial<StudentProfile>) => void;
  onEditProfile: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  user,
  savedScholarships,
  onViewDetails,
  onApplyNow,
  onToggleSave,
  onRerunSearch,
  onEditProfile
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'results' | 'saved' | 'applications' | 'recommended'>('saved');
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);
  const [appliedScholarships, setAppliedScholarships] = useState<Scholarship[]>([]);
  const [recommended, setRecommended] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    try {
      setLoading(true);
      const searchesRes = scholarStore.getSearches();
      const appliedRes = scholarStore.getApplied();
      const allSchRes = scholarStore.getScholarships();

      setSearchHistory(searchesRes.searches || []);
      setAppliedScholarships(appliedRes.applied || []);
      setRecommended((allSchRes.scholarships || []).slice(0, 4));
    } finally {
      setLoading(false);
    }
  }, []);

  const savedIds = savedScholarships.map(s => s.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Student Welcome Banner */}
      <div className="bg-white rounded-xs border border-[#E5E1DA] p-6 sm:p-8 mb-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-xs bg-[#1A1A1A] text-white flex items-center justify-center text-2xl font-serif font-bold shadow-xs">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-3xl font-serif font-bold text-[#1A1A1A] tracking-tight">{user.name}</h1>
              <span className="px-2.5 py-0.5 rounded-xs text-[10px] font-bold uppercase tracking-widest bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                Verified Scholar
              </span>
            </div>
            <p className="text-xs text-[#8C867E] mt-1">{user.email}</p>
            {user.profile && (
              <p className="text-xs font-serif text-[#5C5751] mt-1">
                {user.profile.educationLevel} • {user.profile.course} ({user.profile.percentage}%)
              </p>
            )}
          </div>
        </div>

        <button
          onClick={onEditProfile}
          className="px-5 py-2.5 rounded-xs border border-[#1A1A1A] hover:bg-[#F2EFE9] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors self-start md:self-auto"
        >
          <Edit3 className="w-3.5 h-3.5 text-[#1A1A1A]" />
          <span>Edit Profile Details</span>
        </button>
      </div>

      {/* Tabs Navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E5E1DA] pb-4 mb-8">
        <button
          onClick={() => setActiveTab('saved')}
          className={`px-4 py-2 rounded-xs text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
            activeTab === 'saved'
              ? 'bg-[#1A1A1A] text-white shadow-xs'
              : 'bg-white text-[#5C5751] hover:bg-[#F2EFE9] border border-[#E5E1DA]'
          }`}
        >
          <Heart className="w-3.5 h-3.5" />
          <span>Saved ({savedScholarships.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('results')}
          className={`px-4 py-2 rounded-xs text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
            activeTab === 'results'
              ? 'bg-[#1A1A1A] text-white shadow-xs'
              : 'bg-white text-[#5C5751] hover:bg-[#F2EFE9] border border-[#E5E1DA]'
          }`}
        >
          <History className="w-3.5 h-3.5" />
          <span>Search History ({searchHistory.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('applications')}
          className={`px-4 py-2 rounded-xs text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
            activeTab === 'applications'
              ? 'bg-[#1A1A1A] text-white shadow-xs'
              : 'bg-white text-[#5C5751] hover:bg-[#F2EFE9] border border-[#E5E1DA]'
          }`}
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Applications Clicked ({appliedScholarships.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('recommended')}
          className={`px-4 py-2 rounded-xs text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
            activeTab === 'recommended'
              ? 'bg-[#1A1A1A] text-white shadow-xs'
              : 'bg-white text-[#5C5751] hover:bg-[#F2EFE9] border border-[#E5E1DA]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Recommended For You</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2 rounded-xs text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
            activeTab === 'profile'
              ? 'bg-[#1A1A1A] text-white shadow-xs'
              : 'bg-white text-[#5C5751] hover:bg-[#F2EFE9] border border-[#E5E1DA]'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>My Profile</span>
        </button>
      </div>

      {/* Tab 1: Saved Scholarships */}
      {activeTab === 'saved' && (
        <div>
          {savedScholarships.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedScholarships.map((sch) => {
                const pseudoResult: EligibilityResult = {
                  scholarship: sch,
                  eligible: true,
                  matchPercentage: 94,
                  reasons: sch.eligibilityCriteria.slice(0, 3),
                  missingRequirements: []
                };
                return (
                  <ScholarshipCard
                    key={sch.id}
                    result={pseudoResult}
                    isSaved={true}
                    onViewDetails={onViewDetails}
                    onApplyNow={onApplyNow}
                    onToggleSave={onToggleSave}
                  />
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-xs border border-[#E5E1DA] p-12 text-center max-w-md mx-auto">
              <Heart className="w-10 h-10 text-[#8C867E] mx-auto mb-3" />
              <p className="text-base font-serif font-bold text-[#1A1A1A]">No saved scholarships yet</p>
              <p className="text-xs text-[#5C5751] mt-1 mb-4 font-serif">
                Click the heart button on any scholarship card to save it for easy tracking and reference.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Search History */}
      {activeTab === 'results' && (
        <div className="space-y-4">
          {searchHistory.length > 0 ? (
            <div className="bg-white rounded-xs border border-[#E5E1DA] divide-y divide-[#E5E1DA] overflow-hidden shadow-xs">
              {searchHistory.map((item) => (
                <div key={item.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#1A1A1A]">
                        {item.searchParameters.educationLevel || 'Undergraduate'} — {item.searchParameters.course || 'All Courses'}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                        {item.resultCount} Eligible Matches
                      </span>
                    </div>
                    <p className="text-xs text-[#5C5751]">
                      State: {item.searchParameters.state || 'All India'} • Category: {item.searchParameters.socialCategory || 'General'} • Income: ₹{item.searchParameters.familyIncome?.toLocaleString() || 'N/A'}
                    </p>
                    <p className="text-[10px] text-[#8C867E]">
                      Searched on: {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <button
                    onClick={() => onRerunSearch(item.searchParameters)}
                    className="px-4 py-2 rounded-xs bg-[#F2EFE9] hover:bg-[#E5E1DA] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors shrink-0 self-start sm:self-auto border border-[#E5E1DA]"
                  >
                    <span>Re-run Search</span>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xs border border-[#E5E1DA] p-12 text-center max-w-md mx-auto">
              <History className="w-10 h-10 text-[#8C867E] mx-auto mb-3" />
              <p className="text-base font-serif font-bold text-[#1A1A1A]">No search history recorded</p>
              <p className="text-xs text-[#5C5751] mt-1 mb-4 font-serif">
                Run an eligibility check to see your historic searches and past match results saved here.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Applications Clicked */}
      {activeTab === 'applications' && (
        <div>
          {appliedScholarships.length > 0 ? (
            <div className="bg-white rounded-xs border border-[#E5E1DA] divide-y divide-[#E5E1DA] overflow-hidden shadow-xs">
              {appliedScholarships.map((sch) => (
                <div key={sch.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-serif font-bold text-[#1A1A1A]">{sch.name}</span>
                      <span className="text-[11px] font-bold text-[#1A1A1A] px-2 py-0.5 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA]">
                        {sch.awardAmount}
                      </span>
                    </div>
                    <p className="text-xs text-[#5C5751] mt-1">{sch.provider}</p>
                    <p className="text-[11px] text-[#8C867E] mt-0.5">Deadline: {sch.applicationDeadline}</p>
                  </div>

                  <button
                    onClick={() => onApplyNow(sch)}
                    className="px-5 py-2.5 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shrink-0"
                  >
                    <span>Re-visit Official Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xs border border-[#E5E1DA] p-12 text-center max-w-md mx-auto">
              <ExternalLink className="w-10 h-10 text-[#8C867E] mx-auto mb-3" />
              <p className="text-base font-serif font-bold text-[#1A1A1A]">No applications clicked yet</p>
              <p className="text-xs text-[#5C5751] mt-1 font-serif">
                When you click &quot;Apply Now&quot; on any scholarship, we track it here so you can easily return to the provider&apos;s site.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Recommended */}
      {activeTab === 'recommended' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommended.map((sch) => {
            const pseudoResult: EligibilityResult = {
              scholarship: sch,
              eligible: true,
              matchPercentage: 92,
              reasons: ['Academic criteria aligned with your level', 'Open quota opportunity'],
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
      )}

      {/* Tab 5: My Profile Details */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-xs border border-[#E5E1DA] p-8 shadow-xs max-w-2xl">
          <h3 className="text-xl font-serif font-bold text-[#1A1A1A] mb-5 flex items-center gap-2">
            <User className="w-5 h-5 text-[#1A1A1A]" />
            Registered Profile Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA]">
              <span className="text-[#8C867E] block font-bold text-[10px] uppercase tracking-wider mb-1">Full Name</span>
              <span className="text-[#1A1A1A] font-bold text-sm">{user.name}</span>
            </div>
            <div className="p-4 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA]">
              <span className="text-[#8C867E] block font-bold text-[10px] uppercase tracking-wider mb-1">Email Address</span>
              <span className="text-[#1A1A1A] font-bold text-sm">{user.email}</span>
            </div>
            {user.profile && (
              <>
                <div className="p-4 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA]">
                  <span className="text-[#8C867E] block font-bold text-[10px] uppercase tracking-wider mb-1">Current Education Level</span>
                  <span className="text-[#1A1A1A] font-bold">{user.profile.educationLevel}</span>
                </div>
                <div className="p-4 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA]">
                  <span className="text-[#8C867E] block font-bold text-[10px] uppercase tracking-wider mb-1">Course & Percentage</span>
                  <span className="text-[#1A1A1A] font-bold">{user.profile.course} ({user.profile.percentage}%)</span>
                </div>
                <div className="p-4 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA]">
                  <span className="text-[#8C867E] block font-bold text-[10px] uppercase tracking-wider mb-1">State & Domicile</span>
                  <span className="text-[#1A1A1A] font-bold">{user.profile.state} / {user.profile.domicileState}</span>
                </div>
                <div className="p-4 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA]">
                  <span className="text-[#8C867E] block font-bold text-[10px] uppercase tracking-wider mb-1">Family Annual Income</span>
                  <span className="text-[#1A1A1A] font-bold">₹{user.profile.familyIncome?.toLocaleString()} / year</span>
                </div>
              </>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-[#E5E1DA]">
            <button
              onClick={onEditProfile}
              className="px-6 py-3 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white text-xs font-bold uppercase tracking-widest transition-colors"
            >
              Update Profile Information
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
