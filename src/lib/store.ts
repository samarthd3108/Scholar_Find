import {
  StudentProfile,
  Scholarship,
  EligibilityResult,
  UserSession,
  SearchHistoryItem,
  RegisteredStudentData,
  UserActivityRecord,
  StudentSubmissionRecord
} from '../types';
import { eligibilityEngine } from './eligibilityEngine';
import {
  INITIAL_SCHOLARSHIPS,
  INITIAL_STUDENTS,
  INITIAL_SAVED,
  INITIAL_CLICKS,
  INITIAL_SEARCHES,
  LocalDatabaseSchema,
  StoredUserAccount
} from './seedData';

const STORAGE_KEY = 'scholarfind_db_v1';
const SESSION_KEY = 'scholarfind_user_id';

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().slice(0, 10)}`;
  }
  return `${prefix}_${Math.random().toString(36).slice(2, 12)}`;
}

class LocalStore {
  private data: LocalDatabaseSchema;

  constructor() {
    this.data = this.load();
  }

  private buildInitialActivityLogs(seed: Omit<LocalDatabaseSchema, 'activityLogs'>): UserActivityRecord[] {
    const logs: UserActivityRecord[] = [];
    const students = seed.students.filter(u => u.role === 'student');

    for (const s of students) {
      logs.push({
        id: `act_reg_${s.id}`,
        studentId: s.id,
        studentName: s.name,
        studentEmail: s.email,
        action: 'register',
        title: 'New Student Registered',
        details: `Created student account (${s.email})`,
        createdAt: s.createdAt
      });
    }

    for (const srch of seed.searchHistory) {
      const stu = srch.studentId ? seed.students.find(u => u.id === srch.studentId) : undefined;
      const p = srch.searchParameters;
      logs.push({
        id: `act_${srch.id}`,
        studentId: srch.studentId,
        studentName: stu?.name || p.fullName || 'Guest Visitor',
        studentEmail: stu?.email || p.email,
        action: 'eligibility_search',
        title: 'Ran Eligibility Search',
        details: `${p.educationLevel || 'Any Level'} • ${p.course || 'All Courses'} • ${p.state || 'All States'} → ${srch.resultCount} matches`,
        createdAt: srch.createdAt
      });
    }

    for (const sv of seed.savedScholarships) {
      const stu = seed.students.find(u => u.id === sv.studentId);
      const sch = seed.scholarships.find(sc => sc.id === sv.scholarshipId);
      logs.push({
        id: `act_${sv.id}`,
        studentId: sv.studentId,
        studentName: stu?.name || 'Student',
        studentEmail: stu?.email,
        action: 'scholarship_save',
        title: 'Bookmarked Scholarship',
        details: sch ? `${sch.name} (${sch.awardAmount})` : `Scholarship ID: ${sv.scholarshipId}`,
        scholarshipId: sv.scholarshipId,
        scholarshipName: sch?.name,
        createdAt: sv.createdAt
      });
    }

    for (const app of seed.applicationClicks) {
      const stu = app.studentId ? seed.students.find(u => u.id === app.studentId) : undefined;
      logs.push({
        id: `act_${app.id}`,
        studentId: app.studentId,
        studentName: stu?.name || 'Guest Visitor',
        studentEmail: stu?.email,
        action: 'application_click',
        title: 'Dispatched Official Application',
        details: app.scholarshipName || `Scholarship ID: ${app.scholarshipId}`,
        scholarshipId: app.scholarshipId,
        scholarshipName: app.scholarshipName,
        createdAt: app.createdAt
      });
    }

    return logs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  private createSeedState(): LocalDatabaseSchema {
    const base = {
      students: structuredClone(INITIAL_STUDENTS),
      scholarships: structuredClone(INITIAL_SCHOLARSHIPS),
      savedScholarships: structuredClone(INITIAL_SAVED),
      searchHistory: structuredClone(INITIAL_SEARCHES),
      applicationClicks: structuredClone(INITIAL_CLICKS)
    };
    return {
      ...base,
      activityLogs: this.buildInitialActivityLogs(base)
    };
  }

  private load(): LocalDatabaseSchema {
    try {
      if (typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<LocalDatabaseSchema>;
          if (Array.isArray(parsed.scholarships) && Array.isArray(parsed.students)) {
            return {
              students: parsed.students,
              scholarships: parsed.scholarships.length > 0 ? parsed.scholarships : structuredClone(INITIAL_SCHOLARSHIPS),
              savedScholarships: parsed.savedScholarships || [],
              searchHistory: parsed.searchHistory || [],
              applicationClicks: parsed.applicationClicks || [],
              activityLogs: parsed.activityLogs || []
            };
          }
        }
      }
    } catch {
      // Fall back to fresh seed state
    }

    const seeded = this.createSeedState();
    this.save(seeded);
    return seeded;
  }

  private save(nextData: LocalDatabaseSchema = this.data): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
      }
    } catch {
      // Ignore storage quota errors
    }
  }

  private getCurrentUserId(): string | null {
    try {
      return typeof localStorage !== 'undefined' ? localStorage.getItem(SESSION_KEY) : null;
    } catch {
      return null;
    }
  }

  private setCurrentUserId(userId: string | null): void {
    try {
      if (typeof localStorage !== 'undefined') {
        if (userId) {
          localStorage.setItem(SESSION_KEY, userId);
        } else {
          localStorage.removeItem(SESSION_KEY);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  private toSession(user: StoredUserAccount): UserSession {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || user.profile?.phoneNumber,
      role: user.role,
      profile: user.profile
    };
  }

  private findUserById(id: string): StoredUserAccount | undefined {
    return this.data.students.find(u => u.id === id);
  }

  private findUserByEmail(email: string): StoredUserAccount | undefined {
    return this.data.students.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
  }

  private findUserByIdentifier(identifier: string, role?: 'student' | 'admin'): StoredUserAccount | undefined {
    const trimmed = identifier.trim();
    if (!trimmed) return undefined;

    if (trimmed.includes('@')) {
      const exact = this.data.students.find(
        u => u.email.toLowerCase() === trimmed.toLowerCase() && (!role || u.role === role)
      );
      if (exact) return exact;
      return this.data.students.find(u => u.email.toLowerCase() === trimmed.toLowerCase());
    }

    const cleanDigits = trimmed.replace(/\D/g, '');
    if (cleanDigits.length >= 7) {
      const last10 = cleanDigits.slice(-10);
      const matchPhone = (u: StoredUserAccount) => {
        const uPhone = u.phone || u.profile?.phoneNumber;
        if (!uPhone) return false;
        const uDigits = uPhone.replace(/\D/g, '');
        return uDigits.endsWith(last10) || last10.endsWith(uDigits.slice(-10));
      };
      return (
        this.data.students.find(u => matchPhone(u) && (!role || u.role === role)) ||
        this.data.students.find(matchPhone)
      );
    }

    return undefined;
  }

  private recordActivity(entry: Omit<UserActivityRecord, 'id' | 'createdAt'>): void {
    const newRecord: UserActivityRecord = {
      ...entry,
      id: generateId('act'),
      createdAt: new Date().toISOString()
    };
    this.data.activityLogs.unshift(newRecord);
    if (this.data.activityLogs.length > 500) {
      this.data.activityLogs = this.data.activityLogs.slice(0, 500);
    }
    this.save();
  }

  // --- Scholarships ---
  public getScholarships(filters?: Record<string, string>): { count: number; scholarships: Scholarship[] } {
    let list = this.data.scholarships.filter(s => s.status === 'Active');

    if (filters?.educationLevel) {
      list = list.filter(s =>
        s.educationLevel.some(lvl => lvl.toLowerCase() === filters.educationLevel.toLowerCase())
      );
    }
    if (filters?.type && filters.type !== 'All') {
      list = list.filter(s => s.type.toLowerCase() === filters.type.toLowerCase());
    }
    if (filters?.scope && filters.scope !== 'All') {
      list = list.filter(s => s.scope.toLowerCase() === filters.scope.toLowerCase());
    }
    if (filters?.q) {
      const q = filters.q.toLowerCase();
      list = list.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.provider.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    }

    return { count: list.length, scholarships: [...list] };
  }

  public getAllScholarshipsForAdmin(): Scholarship[] {
    return [...this.data.scholarships];
  }

  public recordScholarshipView(id: string): void {
    const sch = this.data.scholarships.find(s => s.id === id);
    if (!sch) return;

    sch.viewsCount = (sch.viewsCount || 0) + 1;
    const currentUserId = this.getCurrentUserId();
    const stu = currentUserId ? this.findUserById(currentUserId) : undefined;

    this.recordActivity({
      studentId: stu?.id,
      studentName: stu?.name || 'Guest Visitor',
      studentEmail: stu?.email,
      action: 'scholarship_view',
      title: 'Viewed Scholarship Details',
      details: `${sch.name} (${sch.awardAmount})`,
      scholarshipId: sch.id,
      scholarshipName: sch.name
    });
  }

  // --- Eligibility ---
  public checkEligibility(profile: StudentProfile): {
    totalEvaluated: number;
    eligibleCount: number;
    eligibleScholarships: EligibilityResult[];
    nearMissScholarships: EligibilityResult[];
  } {
    const activeScholarships = this.data.scholarships.filter(s => s.status === 'Active');
    const evaluation = eligibilityEngine.evaluateAll(profile, activeScholarships);

    const currentUserId = this.getCurrentUserId();
    const user = currentUserId ? this.findUserById(currentUserId) : undefined;

    this.data.searchHistory.unshift({
      id: generateId('srch'),
      studentId: user?.id,
      searchParameters: profile,
      resultCount: evaluation.eligibleCount,
      createdAt: new Date().toISOString()
    });
    if (this.data.searchHistory.length > 100) {
      this.data.searchHistory = this.data.searchHistory.slice(0, 100);
    }

    if (user && user.role === 'student') {
      user.profile = { ...profile, id: user.id };
      user.name = profile.fullName || user.name;
      if (profile.phoneNumber && !user.phone) {
        user.phone = profile.phoneNumber;
      }
    }

    this.recordActivity({
      studentId: user?.id,
      studentName: user?.name || profile.fullName || 'Guest Visitor',
      studentEmail: user?.email || profile.email,
      action: 'eligibility_search',
      title: 'Ran Eligibility Search',
      details: `${profile.educationLevel || 'Any Level'} • ${profile.course || 'All Courses'} • ${profile.state || 'All States'} → ${evaluation.eligibleCount} matches`,
      metadata: { resultCount: evaluation.eligibleCount, searchParameters: profile }
    });

    return {
      totalEvaluated: activeScholarships.length,
      eligibleCount: evaluation.eligibleCount,
      eligibleScholarships: evaluation.eligibleResults,
      nearMissScholarships: evaluation.ineligibleResults.slice(0, 5)
    };
  }

  // --- Student Actions ---
  public trackApply(scholarshipId: string): void {
    const sch = this.data.scholarships.find(s => s.id === scholarshipId);
    if (sch) {
      sch.applyClicksCount = (sch.applyClicksCount || 0) + 1;
    }

    const currentUserId = this.getCurrentUserId();
    const stu = currentUserId ? this.findUserById(currentUserId) : undefined;

    this.data.applicationClicks.push({
      id: generateId('app'),
      studentId: stu?.id,
      scholarshipId,
      scholarshipName: sch ? sch.name : 'Unknown',
      createdAt: new Date().toISOString()
    });

    this.recordActivity({
      studentId: stu?.id,
      studentName: stu?.name || 'Guest Visitor',
      studentEmail: stu?.email,
      action: 'application_click',
      title: 'Dispatched Official Application',
      details: sch ? `${sch.name} (${sch.provider})` : `Scholarship ID: ${scholarshipId}`,
      scholarshipId,
      scholarshipName: sch?.name || 'Unknown'
    });
  }

  public toggleSave(scholarshipId: string): { saved: boolean } {
    const currentUserId = this.getCurrentUserId();
    if (!currentUserId) {
      throw new Error('Please sign in to save scholarships.');
    }

    const index = this.data.savedScholarships.findIndex(
      s => s.studentId === currentUserId && s.scholarshipId === scholarshipId
    );
    const stu = this.findUserById(currentUserId);
    const sch = this.data.scholarships.find(s => s.id === scholarshipId);

    if (index > -1) {
      this.data.savedScholarships.splice(index, 1);
      this.recordActivity({
        studentId: currentUserId,
        studentName: stu?.name || 'Student',
        studentEmail: stu?.email,
        action: 'scholarship_unsave',
        title: 'Removed Bookmark',
        details: sch ? sch.name : `Scholarship ${scholarshipId}`,
        scholarshipId,
        scholarshipName: sch?.name
      });
      return { saved: false };
    } else {
      this.data.savedScholarships.push({
        id: generateId('save'),
        studentId: currentUserId,
        scholarshipId,
        createdAt: new Date().toISOString()
      });
      this.recordActivity({
        studentId: currentUserId,
        studentName: stu?.name || 'Student',
        studentEmail: stu?.email,
        action: 'scholarship_save',
        title: 'Bookmarked Scholarship',
        details: sch ? `${sch.name} (${sch.awardAmount})` : `Scholarship ${scholarshipId}`,
        scholarshipId,
        scholarshipName: sch?.name
      });
      return { saved: true };
    }
  }

  public getSaved(): { saved: Scholarship[] } {
    const currentUserId = this.getCurrentUserId();
    if (!currentUserId) return { saved: [] };
    const savedIds = this.data.savedScholarships
      .filter(s => s.studentId === currentUserId)
      .map(s => s.scholarshipId);
    return {
      saved: this.data.scholarships.filter(s => savedIds.includes(s.id))
    };
  }

  public getSearches(): { searches: SearchHistoryItem[] } {
    const currentUserId = this.getCurrentUserId();
    if (currentUserId) {
      return {
        searches: this.data.searchHistory.filter(h => h.studentId === currentUserId).slice(0, 10)
      };
    }
    return { searches: this.data.searchHistory.slice(0, 20) };
  }

  public getApplied(): { applied: Scholarship[] } {
    const currentUserId = this.getCurrentUserId();
    if (!currentUserId) return { applied: [] };
    const clickedIds = this.data.applicationClicks
      .filter(a => a.studentId === currentUserId)
      .map(a => a.scholarshipId);
    return {
      applied: this.data.scholarships.filter(s => clickedIds.includes(s.id))
    };
  }

  // --- Auth ---
  public register(params: { name: string; email: string; password: string; phone?: string }): { user: UserSession } {
    const { name, email, password, phone } = params;
    if (!name.trim() || !email.trim() || !password) {
      throw new Error('Name, email, and password are required.');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters long.');
    }
    if (this.findUserByEmail(email)) {
      throw new Error('An account with this email address already exists.');
    }

    const newUser: StoredUserAccount = {
      id: generateId('usr'),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : undefined,
      password,
      role: 'student',
      createdAt: new Date().toISOString()
    };

    this.data.students.push(newUser);
    this.setCurrentUserId(newUser.id);

    this.recordActivity({
      studentId: newUser.id,
      studentName: newUser.name,
      studentEmail: newUser.email,
      action: 'register',
      title: 'New Student Registered',
      details: `Created student account (${newUser.email}${newUser.phone ? ` • ${newUser.phone}` : ''})`
    });

    return { user: this.toSession(newUser) };
  }

  public login(params: { email: string; password: string }): { user: UserSession } {
    const user = this.findUserByEmail(params.email);
    if (!user || user.password !== params.password) {
      throw new Error('Invalid email address or password.');
    }

    this.setCurrentUserId(user.id);

    if (user.role === 'student') {
      this.recordActivity({
        studentId: user.id,
        studentName: user.name,
        studentEmail: user.email,
        action: 'login',
        title: 'Signed In',
        details: `Authenticated into student account (${user.email})`
      });
    }

    return { user: this.toSession(user) };
  }

  public adminLogin(params: { email: string; password: string }): { user: UserSession } {
    const user = this.findUserByEmail(params.email);
    if (!user || user.role !== 'admin' || user.password !== params.password) {
      throw new Error('Invalid administrative credentials.');
    }

    this.setCurrentUserId(user.id);
    return { user: this.toSession(user) };
  }

  public requestPasswordReset(identifier: string, role?: 'student' | 'admin'): {
    success: boolean;
    message: string;
    maskedPhone: string;
    maskedEmail: string;
    code: string;
  } {
    const user = this.findUserByIdentifier(identifier, role);
    if (!user) {
      throw new Error('No account found matching this mobile phone number or email address.');
    }

    const targetPhone = user.phone || user.profile?.phoneNumber;
    if (!targetPhone) {
      throw new Error('This account does not have a registered mobile phone number. Please contact your system administrator.');
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetOtp = {
      code,
      expiresAt: Date.now() + 15 * 60 * 1000,
      phone: targetPhone
    };
    this.save();

    const digits = targetPhone.replace(/\D/g, '');
    let maskedPhone = targetPhone;
    if (digits.length >= 4) {
      const last4 = digits.slice(-4);
      const prefix = digits.length > 10 ? '+' + digits.slice(0, digits.length - 10) : '+91';
      maskedPhone = `${prefix} ******${last4}`;
    }

    const [localPart, domain] = user.email.split('@');
    const maskedEmail = localPart.length > 2
      ? `${localPart[0]}***${localPart[localPart.length - 1]}@${domain}`
      : user.email;

    return {
      success: true,
      message: `A 6-digit verification code has been dispatched to ${maskedPhone}.`,
      maskedPhone,
      maskedEmail,
      code
    };
  }

  public resetPasswordWithOtp(identifier: string, code: string, newPassword: string): {
    success: boolean;
    message: string;
    user: UserSession;
  } {
    const user = this.findUserByIdentifier(identifier);
    if (!user) {
      throw new Error('No account found matching this mobile phone number or email.');
    }
    if (!user.resetOtp) {
      throw new Error('No password recovery request was initiated for this account. Please request a new code.');
    }
    if (Date.now() > user.resetOtp.expiresAt) {
      delete user.resetOtp;
      this.save();
      throw new Error('The verification code has expired. Please request a new recovery code.');
    }
    if (user.resetOtp.code !== code.trim()) {
      throw new Error('Invalid 6-digit verification code.');
    }
    if (!newPassword || newPassword.length < 6) {
      throw new Error('New password must be at least 6 characters long.');
    }

    user.password = newPassword;
    delete user.resetOtp;
    this.setCurrentUserId(user.id);
    this.save();

    return {
      success: true,
      message: 'Password successfully reset. You are now logged in.',
      user: this.toSession(user)
    };
  }

  public resetAdminPassword(email: string, newPassword: string): {
    success: boolean;
    message: string;
    user: UserSession;
  } {
    const user = this.findUserByEmail(email);
    if (!user || user.role !== 'admin') {
      throw new Error('No administrator account found matching this email address.');
    }
    if (!newPassword || newPassword.length < 6) {
      throw new Error('New password must be at least 6 characters long.');
    }

    user.password = newPassword;
    delete user.resetOtp;
    this.setCurrentUserId(user.id);
    this.save();

    return {
      success: true,
      message: 'Admin password updated successfully. You are now logged in.',
      user: this.toSession(user)
    };
  }

  public getMe(): { user: UserSession } | null {
    const currentUserId = this.getCurrentUserId();
    if (!currentUserId) return null;
    const user = this.findUserById(currentUserId);
    if (!user) {
      this.setCurrentUserId(null);
      return null;
    }
    return { user: this.toSession(user) };
  }

  public logout(): void {
    this.setCurrentUserId(null);
  }

  // --- Admin ---
  public getAdminMetrics() {
    const totalScholarships = this.data.scholarships.length;
    const activeScholarships = this.data.scholarships.filter(s => s.status === 'Active').length;
    const totalSearches = this.data.searchHistory.length;
    const totalApplyClicks = this.data.applicationClicks.length;
    const totalStudents = this.data.students.filter(s => s.role === 'student').length;

    const popularScholarships = [...this.data.scholarships]
      .sort((a, b) => ((b.applyClicksCount || 0) + (b.viewsCount || 0)) - ((a.applyClicksCount || 0) + (a.viewsCount || 0)))
      .slice(0, 5);

    const recentSearches = this.data.searchHistory.slice(0, 12).map(srch => {
      const stu = srch.studentId ? this.findUserById(srch.studentId) : undefined;
      return {
        ...srch,
        studentName: stu?.name || srch.searchParameters.fullName || 'Guest Visitor',
        studentEmail: stu?.email || srch.searchParameters.email
      };
    });

    return {
      totalScholarships,
      activeScholarships,
      totalSearches,
      totalApplyClicks,
      totalStudents,
      popularScholarships,
      recentSearches
    };
  }

  public getAdminSubmissions(): StudentSubmissionRecord[] {
    return this.data.searchHistory.map(h => {
      const stu = h.studentId ? this.findUserById(h.studentId) : undefined;
      const p = h.searchParameters;
      return {
        id: h.id,
        student_id: h.studentId || null,
        full_name: p.fullName || stu?.name || 'Student Applicant',
        date_of_birth: p.dateOfBirth || null,
        gender: p.gender || null,
        email: p.email || stu?.email || 'Not provided',
        phone_number: p.phoneNumber || stu?.phone || null,
        education_level: p.educationLevel || 'Undergraduate',
        course: p.course || null,
        specialization: p.specialization || null,
        percentage: p.percentage ?? null,
        passing_year: p.passingYear ?? null,
        college: p.college || null,
        current_year_of_study: p.currentYearOfStudy || null,
        family_income: p.familyIncome ?? null,
        income_certificate_available: p.incomeCertificateAvailable ?? false,
        state: p.state || null,
        district: p.district || null,
        domicile_state: p.domicileState || null,
        social_category: p.socialCategory || null,
        minority_status: p.minorityStatus ?? false,
        disability_status: p.disabilityStatus ?? false,
        first_generation_student: p.firstGenerationStudent ?? false,
        orphan_status: p.orphanStatus ?? false,
        single_parent_household: p.singleParentHousehold ?? false,
        eligible_count: h.resultCount,
        matched_scholarship_ids: [],
        created_at: h.createdAt
      };
    });
  }

  public getRegisteredStudents(): RegisteredStudentData[] {
    const students = this.data.students.filter(u => u.role === 'student');

    return students
      .map(student => {
        const saved = this.data.savedScholarships.filter(s => s.studentId === student.id);
        const savedDetails = saved.map(s => {
          const sch = this.data.scholarships.find(sc => sc.id === s.scholarshipId);
          return {
            id: s.scholarshipId,
            name: sch ? sch.name : 'Unknown Scholarship',
            provider: sch?.provider || 'Scholarship Provider',
            scope: sch?.scope || 'National',
            awardAmount: sch ? sch.awardAmount : 'N/A',
            applicationUrl: sch?.applicationUrl || 'https://scholarships.gov.in',
            createdAt: s.createdAt
          };
        });

        const studentSearches = this.data.searchHistory
          .filter(h => h.studentId === student.id)
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        const studentApps = this.data.applicationClicks
          .filter(a => a.studentId === student.id)
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        const activityTimeline = this.getAdminActivity({ studentId: student.id, limit: 30 });

        const timestamps = [
          student.createdAt,
          ...saved.map(s => s.createdAt),
          ...studentSearches.map(s => s.createdAt),
          ...studentApps.map(a => a.createdAt),
          ...activityTimeline.map(a => a.createdAt)
        ].filter(Boolean);

        timestamps.sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
        const lastActive = timestamps[0] || student.createdAt;

        return {
          id: student.id,
          name: student.name,
          email: student.email,
          phone: student.phone || student.profile?.phoneNumber || 'Not provided',
          role: 'student' as const,
          createdAt: student.createdAt,
          profile: student.profile,
          savedScholarshipsCount: saved.length,
          savedScholarships: savedDetails,
          searchesCount: studentSearches.length,
          recentSearches: studentSearches.slice(0, 10),
          applicationsCount: studentApps.length,
          appliedScholarships: studentApps.map(a => ({
            scholarshipId: a.scholarshipId,
            scholarshipName: a.scholarshipName,
            createdAt: a.createdAt
          })),
          activityTimeline,
          lastActive
        };
      })
      .sort((a, b) => new Date(b.lastActive || b.createdAt).getTime() - new Date(a.lastActive || a.createdAt).getTime());
  }

  public getAdminActivity(filters?: { studentId?: string; action?: string; limit?: number }): UserActivityRecord[] {
    let logs = [...this.data.activityLogs];
    if (filters?.studentId) {
      logs = logs.filter(l => l.studentId === filters.studentId);
    }
    if (filters?.action && filters.action !== 'all') {
      logs = logs.filter(l => l.action === filters.action);
    }
    logs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return logs.slice(0, filters?.limit || 100);
  }

  public createScholarship(scholarshipData: Partial<Scholarship>): Scholarship {
    const newScholarship: Scholarship = {
      ...(scholarshipData as Scholarship),
      id: generateId('sch'),
      viewsCount: 0,
      applyClicksCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.data.scholarships.push(newScholarship);
    this.save();
    return newScholarship;
  }

  public updateScholarship(id: string, updates: Partial<Scholarship>): Scholarship {
    const index = this.data.scholarships.findIndex(s => s.id === id);
    if (index === -1) throw new Error('Scholarship not found');
    this.data.scholarships[index] = {
      ...this.data.scholarships[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.data.scholarships[index];
  }

  public deleteScholarship(id: string): boolean {
    const initialLen = this.data.scholarships.length;
    this.data.scholarships = this.data.scholarships.filter(s => s.id !== id);
    const changed = this.data.scholarships.length !== initialLen;
    if (changed) this.save();
    return changed;
  }
}

export const scholarStore = new LocalStore();
