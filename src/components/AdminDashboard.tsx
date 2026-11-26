import React, { useState, useEffect, useCallback } from 'react';
import { UserSession, Scholarship, RegisteredStudentData, UserActivityRecord, UserActivityType, StudentSubmissionRecord } from '../types';
import { scholarStore } from '../lib/store';
import { ScholarshipFormModal } from './ScholarshipFormModal';
import {
  ShieldAlert,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  XCircle,
  Activity,
  Search,
  Eye,
  TrendingUp,
  Users,
  LogOut,
  Phone,
  Mail,
  GraduationCap,
  MapPin,
  Bookmark,
  ExternalLink,
  RefreshCw,
  FileText,
  Copy,
  Check,
  Clock,
  Database
} from 'lucide-react';

interface AdminDashboardProps {
  user: UserSession | null;
  onAdminLoginRequired: () => void;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  user,
  onAdminLoginRequired,
  onLogout
}) => {
  const [metrics, setMetrics] = useState<any>(null);
  const [submissions, setSubmissions] = useState<StudentSubmissionRecord[]>([]);
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [students, setStudents] = useState<RegisteredStudentData[]>([]);
  const [activities, setActivities] = useState<UserActivityRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'scholarships' | 'students' | 'submissions' | 'activity'>('overview');

  // Student filtering & dossier state
  const [studentSearch, setStudentSearch] = useState<string>('');
  const [studentFilter, setStudentFilter] = useState<'all' | 'saved' | 'applied'>('all');
  const [selectedStudent, setSelectedStudent] = useState<RegisteredStudentData | null>(null);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  // Live user activity spectating state
  const [activitySearch, setActivitySearch] = useState<string>('');
  const [activityFilter, setActivityFilter] = useState<'all' | UserActivityType>('all');
  const [autoRefreshActivity, setAutoRefreshActivity] = useState<boolean>(true);

  // Scholarship Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [editingScholarship, setEditingScholarship] = useState<Scholarship | null>(null);

  const handleOpenAddModal = () => {
    setEditingScholarship(null);
    setIsAddModalOpen(true);
  };

  const handleEdit = (sch: Scholarship) => {
    setEditingScholarship(sch);
    setIsAddModalOpen(true);
  };

  const handleSaveScholarship = async (payload: Partial<Scholarship>) => {
    if (editingScholarship) {
      scholarStore.updateScholarship(editingScholarship.id, payload);
    } else {
      scholarStore.createScholarship(payload);
    }
    setIsAddModalOpen(false);
    setEditingScholarship(null);
    loadData();
  };

  const loadData = useCallback((silent = false) => {
    try {
      if (!silent) setLoading(true);
      const mRes = scholarStore.getAdminMetrics();
      const loadedScholarships = scholarStore.getAllScholarshipsForAdmin();
      const loadedStudents = scholarStore.getRegisteredStudents();
      const loadedActivities = scholarStore.getAdminActivity({ limit: 150 });
      const loadedSubmissions = scholarStore.getAdminSubmissions();

      setMetrics(mRes);
      setSubmissions(loadedSubmissions);
      setScholarships(loadedScholarships);
      setStudents(loadedStudents);
      setActivities(loadedActivities);

      setSelectedStudent(prev =>
        prev ? loadedStudents.find(s => s.id === prev.id) || prev : null
      );
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user && user.role === 'admin') {
      loadData();
    }
  }, [user, loadData]);

  // Live polling for user activity spectating when on activity or students tab
  useEffect(() => {
    if (!user || user.role !== 'admin' || !autoRefreshActivity) return;
    if (activeTab !== 'activity' && activeTab !== 'students' && !selectedStudent) return;

    const timer = setInterval(() => {
      loadData(true);
    }, 5000);
    return () => clearInterval(timer);
  }, [user, activeTab, autoRefreshActivity, selectedStudent, loadData]);

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="w-14 h-14 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA] text-[#1A1A1A] flex items-center justify-center mx-auto mb-4">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h2 className="text-3xl font-serif font-bold text-[#1A1A1A]">Administrator Access Required</h2>
        <p className="text-xs text-[#8C867E] mt-2 mb-6 font-serif">
          You must authenticate with designated administrative credentials to access database management and analytics.
        </p>
        <button
          onClick={onAdminLoginRequired}
          className="px-6 py-3 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white text-xs font-bold uppercase tracking-widest transition-colors shadow-xs"
        >
          Sign In as Administrator
        </button>
      </div>
    );
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this scholarship?')) {
      scholarStore.deleteScholarship(id);
      loadData();
    }
  };

  const handleToggleStatus = (sch: Scholarship) => {
    const newStatus = sch.status === 'Active' ? 'Inactive' : 'Active';
    scholarStore.updateScholarship(sch.id, { status: newStatus });
    loadData();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E1DA] mb-8">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl sm:text-4xl font-serif font-light text-[#2D2A26] tracking-tight">Admin Console</h1>
            <span className="px-2.5 py-0.5 rounded-xs text-[10px] font-bold bg-[#F8F5F0] text-[#5C5751] border border-[#E5E1DA] uppercase tracking-wider">
              Role: System Administrator
            </span>
          </div>
          <p className="text-xs text-[#8C867E] mt-1 font-serif">
            Manage scholarship repositories, review search statistics, and inspect student activity.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleOpenAddModal}
            className="px-4 py-2.5 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Scholarship</span>
          </button>

          <button
            onClick={onLogout}
            className="px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] hover:bg-[#F2EFE9] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-8 flex-wrap">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 rounded-xs text-xs font-bold uppercase tracking-wider transition-all ${
            activeTab === 'overview'
              ? 'bg-[#1A1A1A] text-white shadow-xs'
              : 'bg-white text-[#5C5751] border border-[#E5E1DA] hover:bg-[#F2EFE9]'
          }`}
        >
          Analytics & System Health
        </button>
        <button
          onClick={() => setActiveTab('scholarships')}
          className={`px-4 py-2.5 rounded-xs text-xs font-bold uppercase tracking-wider transition-all ${
            activeTab === 'scholarships'
              ? 'bg-[#1A1A1A] text-white shadow-xs'
              : 'bg-white text-[#5C5751] border border-[#E5E1DA] hover:bg-[#F2EFE9]'
          }`}
        >
          Manage Scholarships ({scholarships.length})
        </button>
        <button
          onClick={() => setActiveTab('students')}
          className={`px-4 py-2.5 rounded-xs text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
            activeTab === 'students'
              ? 'bg-[#1A1A1A] text-white shadow-xs'
              : 'bg-white text-[#5C5751] border border-[#E5E1DA] hover:bg-[#F2EFE9]'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Registered Students ({students.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('submissions')}
          className={`px-4 py-2.5 rounded-xs text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
            activeTab === 'submissions'
              ? 'bg-[#1A1A1A] text-white shadow-xs'
              : 'bg-white text-[#5C5751] border border-[#E5E1DA] hover:bg-[#F2EFE9]'
          }`}
        >
          <Database className="w-3.5 h-3.5" />
          <span>Form Submissions ({submissions.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('activity')}
          className={`px-4 py-2.5 rounded-xs text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
            activeTab === 'activity'
              ? 'bg-[#1A1A1A] text-white shadow-xs'
              : 'bg-white text-[#5C5751] border border-[#E5E1DA] hover:bg-[#F2EFE9]'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>User Activity ({activities.length})</span>
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && metrics && (
        <div className="space-y-8">
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-6 rounded-xs bg-white border border-[#E5E1DA] shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C867E] block">
                Total Scholarships
              </span>
              <div className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] mt-2">
                {metrics.totalScholarships}
              </div>
              <span className="text-xs text-[#2D2A26] font-medium mt-1 block">
                {metrics.activeScholarships} Active Programs
              </span>
            </div>

            <div className="p-6 rounded-xs bg-white border border-[#E5E1DA] shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C867E] block">
                Searches Executed
              </span>
              <div className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] mt-2">
                {metrics.totalSearches}
              </div>
              <span className="text-xs text-[#8C867E] mt-1 block">Eligibility evaluations</span>
            </div>

            <div className="p-6 rounded-xs bg-white border border-[#E5E1DA] shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C867E] block">
                Official Portal Dispatches
              </span>
              <div className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] mt-2">
                {metrics.totalApplyClicks}
              </div>
              <span className="text-xs text-[#8C867E] mt-1 block">Outbound applications</span>
            </div>

            <div
              onClick={() => setActiveTab('students')}
              className="p-6 rounded-xs bg-white border border-[#E5E1DA] shadow-xs cursor-pointer hover:border-[#1A1A1A] transition-colors group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C867E] block">
                  Registered Scholars
                </span>
                <span className="text-[10px] font-bold uppercase text-[#1A1A1A] opacity-0 group-hover:opacity-100 transition-opacity">
                  View &rarr;
                </span>
              </div>
              <div className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] mt-2">
                {students.length || metrics.totalStudents}
              </div>
              <span className="text-xs text-[#8C867E] mt-1 block">Active user accounts & profiles</span>
            </div>
          </div>

          {/* Popular Scholarships & Recent Searches */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Popular Scholarships */}
            <div className="bg-white rounded-xs border border-[#E5E1DA] p-6 shadow-xs">
              <h3 className="text-xl font-serif font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#1A1A1A]" />
                Most Consulted Scholarships
              </h3>
              <div className="space-y-2.5">
                {metrics.popularScholarships?.map((sch: Scholarship, idx: number) => (
                  <div key={sch.id} className="flex items-center justify-between p-3 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA] text-xs">
                    <div className="truncate mr-3">
                      <span className="font-bold text-[#1A1A1A] font-serif block truncate">{idx + 1}. {sch.name}</span>
                      <span className="text-[11px] text-[#8C867E]">{sch.provider}</span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-bold text-[#1A1A1A]">{sch.applyClicksCount || 0} dispatches</span>
                      <span className="text-[10px] text-[#8C867E] block">{sch.viewsCount || 0} inquiries</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Searches */}
            <div className="bg-white rounded-xs border border-[#E5E1DA] p-6 shadow-xs">
              <h3 className="text-xl font-serif font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
                <Search className="w-5 h-5 text-[#1A1A1A]" />
                Recent Search Inquiries
              </h3>
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {metrics.recentSearches?.map((s: any) => (
                  <div key={s.id} className="p-3 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA] text-xs flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-[#1A1A1A] font-serif">
                          {s.studentName || s.searchParameters?.fullName || 'Guest Visitor'}
                        </span>
                        <span className="text-[10px] text-[#8C867E]">•</span>
                        <span className="text-[11px] text-[#5C5751]">
                          {s.searchParameters?.educationLevel || 'Undergraduate'} • {s.searchParameters?.course || 'All'}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#8C867E] block mt-0.5">
                        State: {s.searchParameters?.state || 'All'} • Annual: ₹{(s.searchParameters?.familyIncome || 0).toLocaleString()} • {new Date(s.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-xs bg-white border border-[#E5E1DA] text-[#1A1A1A] font-bold text-[10px] uppercase tracking-wider shrink-0">
                      {s.resultCount} Matches
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Scholarships Management Tab */}
      {activeTab === 'scholarships' && (
        <div className="bg-white rounded-xs border border-[#E5E1DA] overflow-hidden shadow-xs">
          <div className="p-5 border-b border-[#E5E1DA] flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A]">
              Scholarship Registry Records ({scholarships.length})
            </h3>
            <button
              onClick={handleOpenAddModal}
              className="px-3 py-1.5 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Scholarship</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#5C5751]">
              <thead className="bg-[#F8F5F0] text-[#8C867E] uppercase font-bold text-[10px] tracking-widest border-b border-[#E5E1DA]">
                <tr>
                  <th className="p-4">Name / Organization</th>
                  <th className="p-4">Award Amount</th>
                  <th className="p-4">Min. %</th>
                  <th className="p-4">Deadline</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E1DA] font-medium">
                {scholarships.map((sch) => (
                  <tr key={sch.id} className="hover:bg-[#FCFAF7] transition-colors">
                    <td className="p-4 max-w-xs">
                      <p className="font-serif font-bold text-sm text-[#1A1A1A] truncate">{sch.name}</p>
                      <p className="text-[11px] text-[#8C867E] truncate">{sch.provider}</p>
                    </td>
                    <td className="p-4 font-serif font-bold text-sm text-[#1A1A1A]">{sch.awardAmount}</td>
                    <td className="p-4">{sch.minimumPercentage}%</td>
                    <td className="p-4 font-mono text-[11px]">{sch.applicationDeadline}</td>
                    <td className="p-4">
                      <button
                        onClick={() => handleToggleStatus(sch)}
                        className={`px-2 py-0.5 rounded-xs font-bold text-[10px] uppercase tracking-wider flex items-center gap-1 border ${
                          sch.status === 'Active'
                            ? 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]'
                            : 'bg-[#F2EFE9] text-[#8C867E] border-[#E5E1DA]'
                        }`}
                      >
                        {sch.status === 'Active' ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        <span>{sch.status}</span>
                      </button>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleEdit(sch)}
                        className="p-1.5 text-[#8C867E] hover:text-[#1A1A1A] hover:bg-[#F2EFE9] rounded-xs transition-colors"
                        title="Edit Details"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(sch.id)}
                        className="p-1.5 text-[#8C867E] hover:text-[#991B1B] hover:bg-[#FEF2F2] rounded-xs transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Registered Students Tab */}
      {activeTab === 'students' && (
        <div className="space-y-6">
          {/* Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-5 rounded-xs bg-white border border-[#E5E1DA] shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C867E] block">
                Total Registered Students
              </span>
              <div className="text-3xl font-serif font-bold text-[#1A1A1A] mt-1.5">
                {students.length}
              </div>
              <span className="text-[11px] text-[#5C5751] mt-0.5 block">Student portal user accounts</span>
            </div>

            <div className="p-5 rounded-xs bg-white border border-[#E5E1DA] shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C867E] block">
                Phone Numbers on File
              </span>
              <div className="text-3xl font-serif font-bold text-[#1A1A1A] mt-1.5">
                {students.filter(s => s.phone && s.phone.trim() !== '' && s.phone !== 'Not provided').length}
              </div>
              <span className="text-[11px] text-[#065F46] font-medium mt-0.5 block">Password recovery enabled</span>
            </div>

            <div className="p-5 rounded-xs bg-white border border-[#E5E1DA] shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C867E] block">
                Scholarships Bookmarked
              </span>
              <div className="text-3xl font-serif font-bold text-[#1A1A1A] mt-1.5">
                {students.reduce((acc, s) => acc + (s.savedScholarshipsCount || 0), 0)}
              </div>
              <span className="text-[11px] text-[#5C5751] mt-0.5 block">Saved across all students</span>
            </div>

            <div className="p-5 rounded-xs bg-white border border-[#E5E1DA] shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C867E] block">
                Portal Dispatches
              </span>
              <div className="text-3xl font-serif font-bold text-[#1A1A1A] mt-1.5">
                {students.reduce((acc, s) => acc + (s.applicationsCount || 0), 0)}
              </div>
              <span className="text-[11px] text-[#5C5751] mt-0.5 block">Outbound applications</span>
            </div>
          </div>

          {/* Controls Bar: Search & Filter */}
          <div className="bg-white rounded-xs border border-[#E5E1DA] p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#8C867E] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={studentSearch}
                onChange={e => setStudentSearch(e.target.value)}
                placeholder="Search students by name, email, phone, course, college, or state..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xs border border-[#E5E1DA] bg-[#FCFAF7] text-xs focus:outline-none focus:border-[#1A1A1A] focus:bg-white transition-all"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center bg-[#F8F5F0] p-1 rounded-xs border border-[#E5E1DA] text-[11px]">
                <button
                  onClick={() => setStudentFilter('all')}
                  className={`px-3 py-1 rounded-xs font-bold transition-all ${
                    studentFilter === 'all'
                      ? 'bg-white text-[#1A1A1A] shadow-xs'
                      : 'text-[#5C5751] hover:text-[#1A1A1A]'
                  }`}
                >
                  All ({students.length})
                </button>
                <button
                  onClick={() => setStudentFilter('saved')}
                  className={`px-3 py-1 rounded-xs font-bold transition-all ${
                    studentFilter === 'saved'
                      ? 'bg-white text-[#1A1A1A] shadow-xs'
                      : 'text-[#5C5751] hover:text-[#1A1A1A]'
                  }`}
                >
                  Has Saved ({students.filter(s => (s.savedScholarshipsCount || 0) > 0).length})
                </button>
                <button
                  onClick={() => setStudentFilter('applied')}
                  className={`px-3 py-1 rounded-xs font-bold transition-all ${
                    studentFilter === 'applied'
                      ? 'bg-white text-[#1A1A1A] shadow-xs'
                      : 'text-[#5C5751] hover:text-[#1A1A1A]'
                  }`}
                >
                  Has Applied ({students.filter(s => (s.applicationsCount || 0) > 0).length})
                </button>
              </div>

              <button
                onClick={() => loadData()}
                className="px-3 py-2 rounded-xs border border-[#E5E1DA] hover:bg-[#F2EFE9] text-[#1A1A1A] text-xs font-bold flex items-center gap-1.5 transition-colors"
                title="Refresh student roster"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span>Sync</span>
              </button>
            </div>
          </div>

          {/* Students Table */}
          {(() => {
            const filtered = students.filter(s => {
              const q = studentSearch.toLowerCase().trim();
              const matchesSearch =
                !q ||
                s.name.toLowerCase().includes(q) ||
                s.email.toLowerCase().includes(q) ||
                (s.phone && s.phone.toLowerCase().includes(q)) ||
                (s.profile?.course && s.profile.course.toLowerCase().includes(q)) ||
                (s.profile?.college && s.profile.college.toLowerCase().includes(q)) ||
                (s.profile?.state && s.profile.state.toLowerCase().includes(q)) ||
                (s.profile?.socialCategory && s.profile.socialCategory.toLowerCase().includes(q));

              if (!matchesSearch) return false;

              if (studentFilter === 'saved') return (s.savedScholarshipsCount || 0) > 0;
              if (studentFilter === 'applied') return (s.applicationsCount || 0) > 0;
              return true;
            });

            if (filtered.length === 0) {
              return (
                <div className="bg-white rounded-xs border border-[#E5E1DA] p-12 text-center shadow-xs">
                  <Users className="w-10 h-10 text-[#8C867E] mx-auto mb-3 opacity-50" />
                  <h3 className="text-lg font-serif font-bold text-[#1A1A1A]">No Registered Students Found</h3>
                  <p className="text-xs text-[#8C867E] mt-1 max-w-sm mx-auto font-serif">
                    {studentSearch
                      ? `No student records match "${studentSearch}". Try clearing your search query.`
                      : 'No students have registered yet. Test user registrations will appear here automatically.'}
                  </p>
                  {studentSearch && (
                    <button
                      onClick={() => setStudentSearch('')}
                      className="mt-4 px-3.5 py-1.5 rounded-xs bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-wider"
                    >
                      Clear Search
                    </button>
                  )}
                </div>
              );
            }

            return (
              <div className="bg-white rounded-xs border border-[#E5E1DA] overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-[#E5E1DA] bg-[#FCFAF7] text-[#5C5751] uppercase font-bold tracking-wider text-[10px]">
                        <th className="py-3 px-4">Student Profile</th>
                        <th className="py-3 px-4">Phone / Contact</th>
                        <th className="py-3 px-4">Academic Background</th>
                        <th className="py-3 px-4">Category & Income</th>
                        <th className="py-3 px-4">Activity</th>
                        <th className="py-3 px-4 text-right">Spectate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E1DA]">
                      {filtered.map(student => {
                        const prof = student.profile;
                        const hasPhone = student.phone && student.phone.trim() !== '' && student.phone !== 'Not provided';

                        return (
                          <tr key={student.id} className="hover:bg-[#FCFAF7] transition-colors">
                            {/* Student Profile Info */}
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center font-bold text-xs font-serif shrink-0">
                                  {student.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                  <div className="font-bold text-[#1A1A1A] flex items-center gap-1.5">
                                    <span>{student.name}</span>
                                    <span className="px-1.5 py-0.2 rounded-xs text-[9px] font-mono uppercase bg-[#F8F5F0] text-[#5C5751] border border-[#E5E1DA]">
                                      {student.id.slice(0, 8)}
                                    </span>
                                  </div>
                                  <div className="text-[11px] text-[#5C5751] flex items-center gap-1 mt-0.5">
                                    <Mail className="w-3 h-3 text-[#8C867E]" />
                                    <span>{student.email}</span>
                                  </div>
                                </div>
                              </div>
                            </td>

                            {/* Phone & Recovery status */}
                            <td className="py-3.5 px-4">
                              {hasPhone ? (
                                <div className="space-y-1">
                                  <div className="flex items-center gap-1.5">
                                    <a
                                      href={`tel:${student.phone}`}
                                      className="font-mono text-xs font-bold text-[#1A1A1A] hover:underline flex items-center gap-1"
                                      title="Click to call"
                                    >
                                      <Phone className="w-3 h-3 text-[#065F46]" />
                                      <span>{student.phone}</span>
                                    </a>
                                    <button
                                      onClick={() => {
                                        if (student.phone) {
                                          navigator.clipboard.writeText(student.phone);
                                          setCopiedPhone(student.id);
                                          setTimeout(() => setCopiedPhone(null), 2000);
                                        }
                                      }}
                                      className="p-1 hover:bg-[#F2EFE9] rounded-xs text-[#8C867E] hover:text-[#1A1A1A] transition-colors"
                                      title="Copy phone number"
                                    >
                                      {copiedPhone === student.id ? (
                                        <Check className="w-3 h-3 text-[#065F46]" />
                                      ) : (
                                        <Copy className="w-3 h-3" />
                                      )}
                                    </button>
                                  </div>
                                  <span className="inline-block px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-wider bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] rounded-xs">
                                    Recovery Ready
                                  </span>
                                </div>
                              ) : (
                                <span className="text-[11px] text-[#8C867E] italic">
                                  Not provided
                                </span>
                              )}
                            </td>

                            {/* Academic Background */}
                            <td className="py-3.5 px-4">
                              {prof ? (
                                <div>
                                  <div className="font-bold text-[#1A1A1A]">
                                    {prof.course || 'Student'} {prof.specialization ? `(${prof.specialization})` : ''}
                                  </div>
                                  <div className="text-[11px] text-[#5C5751] truncate max-w-[200px]" title={prof.college}>
                                    {prof.college || prof.educationLevel || 'Institution not specified'}
                                  </div>
                                  {prof.percentage ? (
                                    <div className="mt-0.5">
                                      <span
                                        className={`px-1.5 py-0.2 rounded-xs text-[10px] font-bold ${
                                          prof.percentage >= 75
                                            ? 'bg-[#ECFDF5] text-[#065F46]'
                                            : prof.percentage >= 60
                                            ? 'bg-[#FFFBEB] text-[#92400E]'
                                            : 'bg-[#F8F5F0] text-[#5C5751]'
                                        }`}
                                      >
                                        {prof.percentage}% Score
                                      </span>
                                    </div>
                                  ) : null}
                                </div>
                              ) : (
                                <span className="text-[11px] text-[#8C867E] italic">Profile incomplete</span>
                              )}
                            </td>

                            {/* Socio-Economic & Category */}
                            <td className="py-3.5 px-4">
                              {prof ? (
                                <div className="space-y-1">
                                  <div className="flex items-center gap-1.5">
                                    <span className="px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase bg-[#F8F5F0] border border-[#E5E1DA] text-[#1A1A1A]">
                                      {prof.socialCategory || 'General'}
                                    </span>
                                    {prof.state && (
                                      <span className="text-[11px] text-[#5C5751] flex items-center gap-0.5">
                                        <MapPin className="w-3 h-3 text-[#8C867E]" />
                                        {prof.state}
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-[11px] text-[#5C5751]">
                                    Income:{' '}
                                    <span className="font-serif font-bold text-[#1A1A1A]">
                                      ₹{(prof.familyIncome || 0).toLocaleString()}
                                    </span>
                                  </div>
                                </div>
                              ) : (
                                <span className="text-[11px] text-[#8C867E] italic">—</span>
                              )}
                            </td>

                            {/* Activity */}
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-3">
                                <div title="Eligibility searches run">
                                  <span className="text-[10px] uppercase font-bold text-[#8C867E] block">Searches</span>
                                  <span className="font-serif font-bold text-sm text-[#1A1A1A]">
                                    {student.searchesCount || 0}
                                  </span>
                                </div>
                                <div title="Saved scholarships">
                                  <span className="text-[10px] uppercase font-bold text-[#8C867E] block">Saved</span>
                                  <span className="font-serif font-bold text-sm text-[#1A1A1A]">
                                    {student.savedScholarshipsCount || 0}
                                  </span>
                                </div>
                                <div title="Official portal applications clicked">
                                  <span className="text-[10px] uppercase font-bold text-[#8C867E] block">Applied</span>
                                  <span className="font-serif font-bold text-sm text-[#1A1A1A]">
                                    {student.applicationsCount || 0}
                                  </span>
                                </div>
                              </div>
                              {student.lastActive && (
                                <div className="text-[10px] text-[#8C867E] font-mono mt-1">
                                  Active: {new Date(student.lastActive).toLocaleDateString()}
                                </div>
                              )}
                            </td>

                            {/* Action to open dossier */}
                            <td className="py-3.5 px-4 text-right">
                              <button
                                onClick={() => setSelectedStudent(student)}
                                className="px-3 py-1.5 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white font-bold text-[10px] uppercase tracking-wider transition-colors shadow-xs"
                              >
                                Spectate Dossier
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Student Form Submissions Tab */}
      {activeTab === 'submissions' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xs border border-[#E5E1DA] p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-serif font-bold text-[#1A1A1A] flex items-center gap-2">
                <Database className="w-4 h-4 text-[#1A1A1A]" />
                Student Eligibility Form Submissions ({submissions.length})
              </h3>
              <p className="text-xs text-[#5C5751] mt-1 font-serif">
                Showing captured student eligibility form submissions from the application database.
              </p>
            </div>

            <button
              type="button"
              onClick={() => loadData()}
              className="px-3 py-2 rounded-xs border border-[#E5E1DA] hover:bg-[#F2EFE9] text-[#1A1A1A] text-xs font-bold flex items-center gap-1.5 transition-colors self-start sm:self-auto"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Sync Submissions</span>
            </button>
          </div>

          {submissions.length === 0 ? (
            <div className="bg-white rounded-xs border border-[#E5E1DA] p-12 text-center shadow-xs">
              <FileText className="w-10 h-10 text-[#8C867E] mx-auto mb-3 opacity-50" />
              <h3 className="text-lg font-serif font-bold text-[#1A1A1A]">No Form Submissions Yet</h3>
              <p className="text-xs text-[#8C867E] mt-1 max-w-sm mx-auto font-serif">
                When students fill out and submit the Eligibility Finder form, their complete details appear here.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-xs border border-[#E5E1DA] overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#E5E1DA] bg-[#FCFAF7] text-[#5C5751] uppercase font-bold tracking-wider text-[10px]">
                      <th className="py-3 px-4">Submitted</th>
                      <th className="py-3 px-4">Student & Contact</th>
                      <th className="py-3 px-4">Academic Details</th>
                      <th className="py-3 px-4">Income & Category</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4 text-right">Matches</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E1DA]">
                    {submissions.map(sub => (
                      <tr key={sub.id} className="hover:bg-[#FCFAF7] transition-colors">
                        <td className="py-3.5 px-4 whitespace-nowrap font-mono text-[11px] text-[#5C5751]">
                          <div>{new Date(sub.created_at).toLocaleDateString()}</div>
                          <div className="text-[10px] text-[#8C867E]">{new Date(sub.created_at).toLocaleTimeString()}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-[#1A1A1A]">{sub.full_name}</div>
                          <div className="text-[11px] text-[#5C5751]">{sub.email}</div>
                          {sub.phone_number && (
                            <div className="text-[10px] font-mono text-[#8C867E]">{sub.phone_number}</div>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-[#1A1A1A]">
                            {sub.education_level} • {sub.course || 'General'}
                          </div>
                          <div className="text-[11px] text-[#5C5751] truncate max-w-[200px]">
                            {sub.college || '—'}
                          </div>
                          {sub.percentage !== null && sub.percentage !== undefined && (
                            <span className="inline-block mt-0.5 px-1.5 py-0.2 rounded-xs text-[10px] font-bold bg-[#ECFDF5] text-[#065F46]">
                              {sub.percentage}%
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-[#1A1A1A]">
                            {sub.social_category || 'General'}
                          </div>
                          <div className="text-[11px] text-[#5C5751]">
                            ₹{(sub.family_income || 0).toLocaleString()}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="text-[#1A1A1A] font-medium">{sub.state || '—'}</div>
                          <div className="text-[11px] text-[#8C867E]">{sub.district || '—'}</div>
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase bg-[#EFF6FF] text-[#1E40AF] border border-[#BFDBFE]">
                            {sub.eligible_count ?? 0} Matches
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Live User Activity Spectating Tab */}
      {activeTab === 'activity' && (
        <div className="space-y-6">
          {/* Activity Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-5 rounded-xs bg-white border border-[#E5E1DA] shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C867E] block">
                Recorded Events
              </span>
              <div className="text-3xl font-serif font-bold text-[#1A1A1A] mt-1.5">
                {activities.length}
              </div>
              <span className="text-[11px] text-[#5C5751] mt-0.5 block">Chronological user telemetry</span>
            </div>

            <div className="p-5 rounded-xs bg-white border border-[#E5E1DA] shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C867E] block">
                Eligibility Searches
              </span>
              <div className="text-3xl font-serif font-bold text-[#1A1A1A] mt-1.5">
                {activities.filter(a => a.action === 'eligibility_search').length}
              </div>
              <span className="text-[11px] text-[#5C5751] mt-0.5 block">Criteria checks run</span>
            </div>

            <div className="p-5 rounded-xs bg-white border border-[#E5E1DA] shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C867E] block">
                Scholarship Views & Saves
              </span>
              <div className="text-3xl font-serif font-bold text-[#1A1A1A] mt-1.5">
                {activities.filter(a => a.action === 'scholarship_view' || a.action === 'scholarship_save').length}
              </div>
              <span className="text-[11px] text-[#5C5751] mt-0.5 block">Detail opens & bookmarks</span>
            </div>

            <div className="p-5 rounded-xs bg-white border border-[#E5E1DA] shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C867E] block">
                Portal Applications
              </span>
              <div className="text-3xl font-serif font-bold text-[#1A1A1A] mt-1.5">
                {activities.filter(a => a.action === 'application_click').length}
              </div>
              <span className="text-[11px] text-[#065F46] font-medium mt-0.5 block">Apply Now dispatches</span>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="bg-white rounded-xs border border-[#E5E1DA] p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#8C867E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={activitySearch}
                  onChange={e => setActivitySearch(e.target.value)}
                  placeholder="Spectate by student name, email, scholarship, or details..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xs border border-[#E5E1DA] bg-[#FCFAF7] text-xs focus:outline-none focus:border-[#1A1A1A] focus:bg-white transition-all"
                />
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => setAutoRefreshActivity(v => !v)}
                  className={`px-3 py-2 rounded-xs border text-xs font-bold flex items-center gap-1.5 transition-colors ${
                    autoRefreshActivity
                      ? 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]'
                      : 'bg-white text-[#5C5751] border-[#E5E1DA] hover:bg-[#F2EFE9]'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${autoRefreshActivity ? 'bg-[#059669] animate-pulse' : 'bg-[#8C867E]'}`} />
                  <span>{autoRefreshActivity ? 'Live Auto-Sync (5s)' : 'Auto-Sync Paused'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => loadData()}
                  className="px-3 py-2 rounded-xs border border-[#E5E1DA] hover:bg-[#F2EFE9] text-[#1A1A1A] text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span>Refresh Now</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              {(
                [
                  { id: 'all', label: 'All Events' },
                  { id: 'eligibility_search', label: 'Searches' },
                  { id: 'scholarship_view', label: 'Views' },
                  { id: 'scholarship_save', label: 'Saved' },
                  { id: 'application_click', label: 'Applications' },
                  { id: 'login', label: 'Sign Ins' },
                  { id: 'register', label: 'Registrations' },
                  { id: 'profile_update', label: 'Profile Updates' }
                ] as const
              ).map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActivityFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-xs text-[11px] font-bold transition-all ${
                    activityFilter === tab.id
                      ? 'bg-[#1A1A1A] text-white shadow-xs'
                      : 'bg-[#F8F5F0] text-[#5C5751] border border-[#E5E1DA] hover:text-[#1A1A1A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Activity Stream Table */}
          {(() => {
            const filteredActivities = activities.filter(act => {
              if (activityFilter !== 'all' && act.action !== activityFilter) return false;
              const q = activitySearch.toLowerCase().trim();
              if (!q) return true;
              return (
                act.studentName.toLowerCase().includes(q) ||
                (act.studentEmail && act.studentEmail.toLowerCase().includes(q)) ||
                act.title.toLowerCase().includes(q) ||
                act.details.toLowerCase().includes(q) ||
                (act.scholarshipName && act.scholarshipName.toLowerCase().includes(q))
              );
            });

            if (filteredActivities.length === 0) {
              return (
                <div className="bg-white rounded-xs border border-[#E5E1DA] p-12 text-center shadow-xs">
                  <Activity className="w-10 h-10 text-[#8C867E] mx-auto mb-3 opacity-50" />
                  <h3 className="text-lg font-serif font-bold text-[#1A1A1A]">No Matching Activity Recorded</h3>
                  <p className="text-xs text-[#8C867E] mt-1 max-w-sm mx-auto font-serif">
                    As students search for scholarships, inspect details, bookmark schemes, or click official portals, every action appears here immediately.
                  </p>
                </div>
              );
            }

            const getActionBadgeStyle = (action: UserActivityType) => {
              switch (action) {
                case 'application_click':
                  return 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]';
                case 'scholarship_save':
                  return 'bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]';
                case 'eligibility_search':
                  return 'bg-[#EFF6FF] text-[#1E40AF] border-[#BFDBFE]';
                case 'scholarship_view':
                  return 'bg-[#F8F5F0] text-[#1A1A1A] border-[#D6D1C7]';
                case 'register':
                  return 'bg-[#F5F3FF] text-[#5B21B6] border-[#DDD6FE]';
                default:
                  return 'bg-[#F2EFE9] text-[#5C5751] border-[#E5E1DA]';
              }
            };

            return (
              <div className="bg-white rounded-xs border border-[#E5E1DA] overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-[#E5E1DA] bg-[#FCFAF7] text-[#5C5751] uppercase font-bold tracking-wider text-[10px]">
                        <th className="py-3 px-4">Timestamp</th>
                        <th className="py-3 px-4">User</th>
                        <th className="py-3 px-4">Action</th>
                        <th className="py-3 px-4">Activity Details</th>
                        <th className="py-3 px-4 text-right">Dossier</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E1DA]">
                      {filteredActivities.map(act => {
                        const matchedStudent = act.studentId
                          ? students.find(s => s.id === act.studentId)
                          : undefined;

                        return (
                          <tr key={act.id} className="hover:bg-[#FCFAF7] transition-colors">
                            <td className="py-3 px-4 whitespace-nowrap font-mono text-[11px] text-[#5C5751]">
                              <div>{new Date(act.createdAt).toLocaleDateString()}</div>
                              <div className="text-[10px] text-[#8C867E]">{new Date(act.createdAt).toLocaleTimeString()}</div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-bold text-[#1A1A1A]">{act.studentName}</div>
                              <div className="text-[11px] text-[#8C867E]">
                                {act.studentEmail || (act.studentId ? act.studentId : 'Unauthenticated Visitor')}
                              </div>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <span className={`px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase tracking-wider border ${getActionBadgeStyle(act.action)}`}>
                                {act.title}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-[#2D2A26] max-w-md">
                              <span className="font-medium leading-relaxed">{act.details}</span>
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              {matchedStudent ? (
                                <button
                                  type="button"
                                  onClick={() => setSelectedStudent(matchedStudent)}
                                  className="px-2.5 py-1.5 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white font-bold text-[10px] uppercase tracking-wider transition-colors shadow-xs"
                                >
                                  Spectate User
                                </button>
                              ) : (
                                <span className="text-[10px] text-[#8C867E] italic">Guest</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Selected Student Full Dossier Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 bg-[#1A1A1A]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FCFAF7] rounded-xs max-w-3xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E5E1DA]">
            {/* Dossier Header */}
            <div className="flex items-start justify-between pb-4 border-b border-[#E5E1DA] mb-6">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center text-xl font-bold font-serif shadow-xs">
                  {selectedStudent.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-2xl font-serif font-bold text-[#1A1A1A]">
                      {selectedStudent.name}
                    </h3>
                    <span className="px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]">
                      Registered Student
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#5C5751] mt-1 flex-wrap">
                    <span className="flex items-center gap-1 font-mono">
                      <Mail className="w-3.5 h-3.5 text-[#8C867E]" />
                      {selectedStudent.email}
                    </span>
                    {selectedStudent.phone && selectedStudent.phone !== 'Not provided' && (
                      <span className="flex items-center gap-1 font-mono font-bold text-[#1A1A1A]">
                        <Phone className="w-3.5 h-3.5 text-[#065F46]" />
                        {selectedStudent.phone}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                className="p-1.5 rounded-xs text-[#8C867E] hover:text-[#1A1A1A] hover:bg-[#F2EFE9] transition-colors"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Contact & Action Buttons */}
            <div className="flex items-center gap-2 mb-6 p-3 bg-white rounded-xs border border-[#E5E1DA] flex-wrap">
              {selectedStudent.phone && selectedStudent.phone !== 'Not provided' ? (
                <a
                  href={`tel:${selectedStudent.phone}`}
                  className="px-3 py-1.5 rounded-xs bg-[#1A1A1A] text-white text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-[#2D2A26] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {selectedStudent.phone}</span>
                </a>
              ) : null}
              <a
                href={`mailto:${selectedStudent.email}`}
                className="px-3 py-1.5 rounded-xs border border-[#E5E1DA] text-[#1A1A1A] text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-[#F2EFE9] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Email</span>
              </a>
              <div className="text-[11px] text-[#8C867E] font-mono ml-auto flex items-center gap-3 flex-wrap">
                <span>Joined: {new Date(selectedStudent.createdAt).toLocaleDateString()}</span>
                {selectedStudent.lastActive && (
                  <span>Last Active: {new Date(selectedStudent.lastActive).toLocaleString()}</span>
                )}
              </div>
            </div>

            <div className="space-y-6 text-xs">
              {/* Academic Background */}
              <div className="bg-white p-5 rounded-xs border border-[#E5E1DA]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-3 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-[#1A1A1A]" />
                  Academic Profile & Credentials
                </h4>
                {selectedStudent.profile ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block">Degree / Level</span>
                      <span className="font-medium text-[#1A1A1A]">{selectedStudent.profile.educationLevel || '—'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block">Course of Study</span>
                      <span className="font-medium text-[#1A1A1A]">{selectedStudent.profile.course || '—'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block">Specialization</span>
                      <span className="font-medium text-[#1A1A1A]">{selectedStudent.profile.specialization || 'General'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block">Institution / College</span>
                      <span className="font-medium text-[#1A1A1A]">{selectedStudent.profile.college || '—'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block">Academic Score</span>
                      <span className="font-bold text-[#1A1A1A] text-sm">
                        {selectedStudent.profile.percentage ? `${selectedStudent.profile.percentage}%` : '—'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block">Passing Year</span>
                      <span className="font-mono text-[#1A1A1A]">{selectedStudent.profile.passingYear || '—'}</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-[#8C867E] italic">Student has not filled their academic profile form yet.</p>
                )}
              </div>

              {/* Socio-Economic Profile */}
              <div className="bg-white p-5 rounded-xs border border-[#E5E1DA]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-3 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#1A1A1A]" />
                  Socio-Economic & Domicile Eligibility Data
                </h4>
                {selectedStudent.profile ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block">Social Category</span>
                      <span className="font-bold text-[#1A1A1A]">{selectedStudent.profile.socialCategory || 'General'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block">Annual Family Income</span>
                      <span className="font-serif font-bold text-sm text-[#1A1A1A]">
                        ₹{(selectedStudent.profile.familyIncome || 0).toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block">Income Certificate</span>
                      <span className="font-medium text-[#1A1A1A]">
                        {selectedStudent.profile.incomeCertificateAvailable ? 'Available / Yes' : 'Not Uploaded'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block">Domicile State</span>
                      <span className="font-medium text-[#1A1A1A]">{selectedStudent.profile.domicileState || selectedStudent.profile.state || '—'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block">District</span>
                      <span className="font-medium text-[#1A1A1A]">{selectedStudent.profile.district || '—'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E] block">Special Criteria</span>
                      <div className="space-y-0.5 mt-0.5 text-[11px] text-[#5C5751]">
                        {selectedStudent.profile.firstGenerationStudent && <div>• First-Gen Learner</div>}
                        {selectedStudent.profile.singleParentHousehold && <div>• Single-Parent Household</div>}
                        {selectedStudent.profile.minorityStatus && <div>• Minority Community</div>}
                        {selectedStudent.profile.disabilityStatus && <div>• Person with Disability</div>}
                        {!selectedStudent.profile.firstGenerationStudent &&
                          !selectedStudent.profile.singleParentHousehold &&
                          !selectedStudent.profile.minorityStatus &&
                          !selectedStudent.profile.disabilityStatus && <div>Standard</div>}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-[#8C867E] italic">No socio-economic data submitted.</p>
                )}
              </div>

              {/* Eligibility Searches Section */}
              <div className="bg-white p-5 rounded-xs border border-[#E5E1DA]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-3 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Search className="w-4 h-4 text-[#1A1A1A]" />
                    Eligibility Searches ({(selectedStudent.recentSearches || []).length})
                  </span>
                </h4>
                {(selectedStudent.recentSearches || []).length > 0 ? (
                  <div className="space-y-2">
                    {(selectedStudent.recentSearches || []).map(srch => (
                      <div
                        key={srch.id}
                        className="p-3 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA] flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold text-[#1A1A1A] text-xs">
                            {srch.searchParameters.educationLevel || 'Any Level'} • {srch.searchParameters.course || 'All Courses'}
                          </div>
                          <div className="text-[11px] text-[#5C5751] mt-0.5">
                            State: {srch.searchParameters.state || 'All'} • Category: {srch.searchParameters.socialCategory || 'General'} • Income: ₹{(srch.searchParameters.familyIncome || 0).toLocaleString()} • Score: {srch.searchParameters.percentage || '—'}%
                          </div>
                          <div className="text-[10px] font-mono text-[#8C867E] mt-0.5">
                            {new Date(srch.createdAt).toLocaleString()}
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase bg-[#EFF6FF] text-[#1E40AF] border border-[#BFDBFE] shrink-0">
                          {srch.resultCount} Matches
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#8C867E] italic">No eligibility searches recorded for this student yet.</p>
                )}
              </div>

              {/* Saved Scholarships Section */}
              <div className="bg-white p-5 rounded-xs border border-[#E5E1DA]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-3 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Bookmark className="w-4 h-4 text-[#1A1A1A]" />
                    Bookmarked Scholarships ({(selectedStudent.savedScholarships || []).length})
                  </span>
                </h4>
                {(selectedStudent.savedScholarships || []).length > 0 ? (
                  <div className="space-y-2">
                    {(selectedStudent.savedScholarships || []).map(sch => (
                      <div
                        key={sch.id}
                        className="p-3 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA] flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold text-[#1A1A1A] text-xs">{sch.name}</div>
                          <div className="text-[11px] text-[#5C5751] mt-0.5">
                            {sch.provider || 'Official Provider'} • Scope: {sch.scope || 'National'}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-serif font-bold text-xs text-[#1A1A1A]">{sch.awardAmount}</div>
                          {sch.applicationUrl && (
                            <a
                              href={sch.applicationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] text-[#1A1A1A] hover:underline flex items-center gap-0.5 justify-end mt-0.5 font-bold"
                            >
                              <span>Official Portal</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#8C867E] italic">This student has not bookmarked any scholarships yet.</p>
                )}
              </div>

              {/* Outbound Applications Section */}
              <div className="bg-white p-5 rounded-xs border border-[#E5E1DA]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-3 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <ExternalLink className="w-4 h-4 text-[#1A1A1A]" />
                    Outbound Portal Applications Clicked ({(selectedStudent.appliedScholarships || []).length})
                  </span>
                </h4>
                {(selectedStudent.appliedScholarships || []).length > 0 ? (
                  <div className="space-y-2">
                    {(selectedStudent.appliedScholarships || []).map((app, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA] flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold text-[#1A1A1A] text-xs">
                            {app.scholarshipName || `Scholarship ID: ${app.scholarshipId}`}
                          </div>
                          <div className="text-[10px] font-mono text-[#8C867E] mt-0.5">
                            Clicked: {new Date(app.createdAt).toLocaleString()}
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]">
                          Dispatched
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#8C867E] italic">No outbound portal applications initiated yet.</p>
                )}
              </div>

              {/* Chronological Activity Timeline */}
              <div className="bg-white p-5 rounded-xs border border-[#E5E1DA]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-3 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#1A1A1A]" />
                    Chronological Activity Log ({(selectedStudent.activityTimeline || []).length})
                  </span>
                </h4>
                {(selectedStudent.activityTimeline || []).length > 0 ? (
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {(selectedStudent.activityTimeline || []).map(act => (
                      <div
                        key={act.id}
                        className="p-2.5 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA] flex items-start justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold text-[#1A1A1A] text-xs">{act.title}</div>
                          <div className="text-[11px] text-[#5C5751] mt-0.5">{act.details}</div>
                        </div>
                        <span className="text-[10px] font-mono text-[#8C867E] shrink-0">
                          {new Date(act.createdAt).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#8C867E] italic">No chronological events recorded yet.</p>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-6 pt-4 border-t border-[#E5E1DA] flex justify-end">
              <button
                onClick={() => setSelectedStudent(null)}
                className="px-5 py-2 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Comprehensive Add / Edit Scholarship Modal */}
      <ScholarshipFormModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingScholarship(null);
        }}
        onSave={handleSaveScholarship}
        editingScholarship={editingScholarship}
      />
    </div>
  );
};
