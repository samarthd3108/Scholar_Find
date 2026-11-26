import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MultiStepForm } from './components/MultiStepForm';
import { LoadingExperience } from './components/LoadingExperience';
import { ResultsView } from './components/ResultsView';
import { NoMatchView } from './components/NoMatchView';
import { ExploreView } from './components/ExploreView';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { ScholarshipDetailsModal } from './components/ScholarshipDetailsModal';
import { scholarStore } from './lib/store';
import {
  StudentProfile,
  EligibilityResult,
  Scholarship,
  UserSession
} from './types';
import { ShieldCheck } from 'lucide-react';

type ActiveView = 'home' | 'form' | 'loading' | 'results' | 'no-match' | 'explore' | 'admin';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [user, setUser] = useState<UserSession | null>(null);

  // Scholarship & matching state
  const [allScholarships, setAllScholarships] = useState<Scholarship[]>([]);
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(null);
  const [eligibleResults, setEligibleResults] = useState<EligibilityResult[]>([]);
  const [nearMisses, setNearMisses] = useState<EligibilityResult[]>([]);
  const [savedScholarships, setSavedScholarships] = useState<Scholarship[]>([]);

  // Pending search payload to run after loading animation
  const [pendingMatchPayload, setPendingMatchPayload] = useState<StudentProfile | null>(null);

  // Modals & status
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | 'admin'>('login');
  const [selectedScholarshipForModal, setSelectedScholarshipForModal] = useState<Scholarship | null>(null);
  const [selectedResultForModal, setSelectedResultForModal] = useState<EligibilityResult | null>(null);

  // Initial user session & scholarship data bootstrap
  useEffect(() => {
    const authData = scholarStore.getMe();
    if (authData?.user) {
      setUser(authData.user);
    }

    const schData = scholarStore.getScholarships();
    setAllScholarships(schData.scholarships);

    const savedData = scholarStore.getSaved();
    setSavedScholarships(savedData.saved);
  }, []);

  // Update saved scholarships when user changes
  useEffect(() => {
    if (user) {
      const res = scholarStore.getSaved();
      setSavedScholarships(res.saved);
    }
  }, [user]);

  // Handle Form Submission -> Trigger Loading Step
  const handleFormSubmit = (profile: StudentProfile) => {
    setStudentProfile(profile);
    setPendingMatchPayload(profile);
    setActiveView('loading');
  };

  // When loading animation finishes, execute local eligibility matching
  const handleLoadingComplete = useCallback(() => {
    if (!pendingMatchPayload) return;

    try {
      const response = scholarStore.checkEligibility(pendingMatchPayload);
      const eligible = response.eligibleScholarships || [];
      const closeMatches = response.nearMissScholarships || [];

      setEligibleResults(eligible);
      setNearMisses(closeMatches);

      if (eligible.length > 0) {
        setActiveView('results');
      } else {
        setActiveView('no-match');
      }
    } catch (err) {
      console.error('Error calculating eligibility:', err);
      setActiveView('form');
    } finally {
      setPendingMatchPayload(null);
    }
  }, [pendingMatchPayload]);

  // Quick pre-fills for instant demo testing
  const handleQuickPrefill = (scenario: 'merit' | 'need' | 'girlInTech') => {
    let prefill: StudentProfile;

    if (scenario === 'merit') {
      prefill = {
        fullName: 'Rahul Verma',
        dateOfBirth: '2004-03-12',
        gender: 'Male',
        email: 'rahul.verma@example.com',
        phoneNumber: '9876543211',
        educationLevel: 'Undergraduate',
        course: 'Computer Science',
        specialization: 'Artificial Intelligence',
        percentage: 86.5,
        passingYear: 2026,
        college: 'Indian Institute of Information Technology',
        currentYearOfStudy: '3rd Year',
        familyIncome: 380000,
        incomeCertificateAvailable: true,
        state: 'Maharashtra',
        district: 'Pune',
        domicileState: 'Maharashtra',
        socialCategory: 'General',
        minorityStatus: false,
        disabilityStatus: false,
        firstGenerationStudent: false,
        orphanStatus: false,
        singleParentHousehold: false
      };
    } else if (scenario === 'girlInTech') {
      prefill = {
        fullName: 'Ananya Sharma',
        dateOfBirth: '2005-07-21',
        gender: 'Female',
        email: 'ananya.sharma@example.com',
        phoneNumber: '9876543222',
        educationLevel: 'Undergraduate',
        course: 'Information Technology',
        specialization: 'Data Science',
        percentage: 84.0,
        passingYear: 2027,
        college: 'College of Engineering, Pune',
        currentYearOfStudy: '2nd Year',
        familyIncome: 450000,
        incomeCertificateAvailable: true,
        state: 'Maharashtra',
        district: 'Mumbai',
        domicileState: 'Maharashtra',
        socialCategory: 'OBC',
        minorityStatus: false,
        disabilityStatus: false,
        firstGenerationStudent: true,
        orphanStatus: false,
        singleParentHousehold: false
      };
    } else {
      // Need-based
      prefill = {
        fullName: 'Suresh Kumar',
        dateOfBirth: '2003-11-05',
        gender: 'Male',
        email: 'suresh.kumar@example.com',
        phoneNumber: '9876543233',
        educationLevel: 'Undergraduate',
        course: 'Mechanical Engineering',
        percentage: 78.0,
        passingYear: 2025,
        college: 'Government Engineering College',
        currentYearOfStudy: '4th Year',
        familyIncome: 180000,
        incomeCertificateAvailable: true,
        state: 'Karnataka',
        district: 'Bengaluru',
        domicileState: 'Karnataka',
        socialCategory: 'EWS',
        minorityStatus: false,
        disabilityStatus: false,
        firstGenerationStudent: true,
        orphanStatus: false,
        singleParentHousehold: true
      };
    }

    setStudentProfile(prefill);
    setPendingMatchPayload(prefill);
    setActiveView('loading');
  };

  // Toggle saving a scholarship
  const handleToggleSave = (id: string) => {
    if (!user) {
      setAuthModalMode('login');
      setIsAuthModalOpen(true);
      return;
    }

    try {
      const result = scholarStore.toggleSave(id);
      if (!result.saved) {
        setSavedScholarships(prev => prev.filter(s => s.id !== id));
      } else {
        const sch = allScholarships.find(s => s.id === id);
        if (sch) {
          setSavedScholarships(prev => [...prev, sch]);
        }
      }
    } catch (err) {
      console.error('Error toggling save status:', err);
    }
  };

  // Track official application redirect
  const handleApplyNow = (scholarship: Scholarship) => {
    scholarStore.trackApply(scholarship.id);

    if (scholarship.applicationUrl) {
      window.open(scholarship.applicationUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // View scholarship details
  const handleViewDetails = (scholarship: Scholarship, result?: EligibilityResult) => {
    setSelectedScholarshipForModal(scholarship);
    setSelectedResultForModal(result || null);
    scholarStore.recordScholarshipView(scholarship.id);
  };

  // User session logout
  const handleLogout = () => {
    scholarStore.logout();
    setUser(null);
    setSavedScholarships([]);
    if (activeView === 'admin') {
      setActiveView('home');
    }
  };

  const savedIds = savedScholarships.map(s => s.id);

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFAF7] text-[#1A1A1A] font-sans antialiased selection:bg-[#1A1A1A] selection:text-white">
      {/* Top Header Navigation */}
      <Header
        currentView={activeView}
        user={user}
        savedCount={savedScholarships.length}
        onNavigate={(view) => setActiveView(view as ActiveView)}
        setCurrentView={(view) => setActiveView(view as ActiveView)}
        onOpenAuth={(mode) => {
          setAuthModalMode(mode);
          setIsAuthModalOpen(true);
        }}
        onOpenLogin={() => {
          setAuthModalMode('login');
          setIsAuthModalOpen(true);
        }}
        onOpenRegister={() => {
          setAuthModalMode('register');
          setIsAuthModalOpen(true);
        }}
        onOpenAdmin={() => {
          if (user && user.role === 'admin') {
            setActiveView('admin');
          } else {
            setAuthModalMode('admin');
            setIsAuthModalOpen(true);
          }
        }}
        onLogout={handleLogout}
      />

      {/* Main Screen Body Router */}
      <main className="flex-1">
        {activeView === 'home' && (
          <div>
            <Hero
              onStartMatching={() => setActiveView('form')}
              onQuickPrefill={handleQuickPrefill}
            />

            {/* Quick Feature Spotlights */}
            <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#E5E1DA]">
              <div className="text-center mb-14">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C867E] block mb-2">
                  System Architecture
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#2D2A26] tracking-tight">
                  How Students Benefit From <span className="italic">ScholarFind</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#5C5751] mt-3 max-w-lg mx-auto font-serif leading-relaxed">
                  Every year, substantial educational grant capital remains unallocated due to fragmented portals and opaque statutory guidelines.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-8 rounded-xs bg-white border border-[#E5E1DA] shadow-xs hover:border-[#1A1A1A] transition-colors">
                  <div className="w-9 h-9 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA] text-[#1A1A1A] flex items-center justify-center font-serif font-bold text-sm mb-5">
                    1
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#1A1A1A]">Unified Profile Registry</h3>
                  <p className="text-xs text-[#5C5751] mt-2 font-serif leading-relaxed">
                    Provide verified marks, household income, category, and domicile once through our guided statutory intake form.
                  </p>
                </div>

                <div className="p-8 rounded-xs bg-white border border-[#E5E1DA] shadow-xs hover:border-[#1A1A1A] transition-colors">
                  <div className="w-9 h-9 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA] text-[#1A1A1A] flex items-center justify-center font-serif font-bold text-sm mb-5">
                    2
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#1A1A1A]">Live Mandate Evaluation</h3>
                  <p className="text-xs text-[#5C5751] mt-2 font-serif leading-relaxed">
                    Our gatekeeper matching engine queries current statutory criteria guidelines, flagging exact compliance and near-misses.
                  </p>
                </div>

                <div className="p-8 rounded-xs bg-white border border-[#E5E1DA] shadow-xs hover:border-[#1A1A1A] transition-colors">
                  <div className="w-9 h-9 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA] text-[#1A1A1A] flex items-center justify-center font-serif font-bold text-sm mb-5">
                    3
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#1A1A1A]">Direct Official Portals</h3>
                  <p className="text-xs text-[#5C5751] mt-2 font-serif leading-relaxed">
                    Dispatch applications directly to authenticated government and trust registries (NSP, AICTE, CSR trusts) without intermediaries.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeView === 'form' && (
          <MultiStepForm
            initialData={studentProfile || undefined}
            onSubmit={handleFormSubmit}
            onCancel={() => setActiveView('home')}
          />
        )}

        {activeView === 'loading' && (
          <LoadingExperience onComplete={handleLoadingComplete} />
        )}

        {activeView === 'results' && (
          <ResultsView
            results={eligibleResults}
            studentProfile={studentProfile}
            savedIds={savedIds}
            onModifyDetails={() => setActiveView('form')}
            onViewDetails={handleViewDetails}
            onApplyNow={handleApplyNow}
            onToggleSave={handleToggleSave}
          />
        )}

        {activeView === 'no-match' && (
          <NoMatchView
            nearMisses={nearMisses}
            onModifySearch={() => setActiveView('form')}
            onExploreAll={() => setActiveView('explore')}
            onViewDetails={handleViewDetails}
          />
        )}

        {activeView === 'explore' && (
          <ExploreView
            scholarships={allScholarships}
            savedIds={savedIds}
            studentProfile={studentProfile}
            onViewDetails={handleViewDetails}
            onApplyNow={handleApplyNow}
            onToggleSave={handleToggleSave}
            onStartEligibilityCheck={() => setActiveView('form')}
          />
        )}

        {activeView === 'admin' && (
          <AdminDashboard
            user={user}
            onAdminLoginRequired={() => {
              setAuthModalMode('admin');
              setIsAuthModalOpen(true);
            }}
            onLogout={handleLogout}
          />
        )}
      </main>

      {/* Global Footer */}
      <footer className="border-t border-[#E5E1DA] bg-[#F8F5F0] py-14 text-[#5C5751] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xs bg-[#1A1A1A] flex items-center justify-center text-white shadow-xs font-serif font-bold text-base">
                S
              </div>
              <div>
                <span className="font-serif font-bold text-[#1A1A1A] text-base tracking-tight">ScholarFind</span>
                <p className="text-[10px] uppercase font-bold tracking-widest text-[#8C867E]">Statutory Grant Registry & Verification</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 font-bold uppercase tracking-wider text-[11px] text-[#5C5751]">
              <button onClick={() => setActiveView('home')} className="hover:text-[#1A1A1A] transition-colors">
                Home
              </button>
              <button onClick={() => setActiveView('form')} className="hover:text-[#1A1A1A] transition-colors">
                Find Scholarships
              </button>
              <button onClick={() => setActiveView('explore')} className="hover:text-[#1A1A1A] transition-colors">
                All Scholarships
              </button>
              <button
                onClick={() => {
                  if (user?.role === 'admin') {
                    setActiveView('admin');
                  } else {
                    setAuthModalMode('admin');
                    setIsAuthModalOpen(true);
                  }
                }}
                className="hover:text-[#1A1A1A] transition-colors"
              >
                Admin Portal
              </button>
            </div>

            <div className="flex items-center gap-2 text-[#8C867E] text-[10px] uppercase tracking-wider font-bold">
              <ShieldCheck className="w-4 h-4 text-[#1A1A1A]" />
              <span>Verified Portals & Real-Time Feeds</span>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#E5E1DA] flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] uppercase font-bold tracking-wider text-[#8C867E]">
            <p>© {new Date().getFullYear()} ScholarFind Platform. Official Criteria Synchronized With Central & State Ministries.</p>
            <p>Statutory Compliance • Privacy Preserving</p>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        initialMode={authModalMode}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={(session) => {
          setUser(session);
          if (session.role === 'admin') {
            setActiveView('admin');
          } else if (activeView === 'admin') {
            setActiveView('home');
          }
        }}
      />

      {/* Scholarship Details Modal */}
      <ScholarshipDetailsModal
        scholarship={selectedScholarshipForModal}
        result={selectedResultForModal}
        isSaved={selectedScholarshipForModal ? savedIds.includes(selectedScholarshipForModal.id) : false}
        onClose={() => {
          setSelectedScholarshipForModal(null);
          setSelectedResultForModal(null);
        }}
        onToggleSave={handleToggleSave}
        onApplyNow={handleApplyNow}
      />
    </div>
  );
}
