export type EducationLevel =
  | 'Class 10'
  | 'Class 12'
  | 'Diploma'
  | 'Undergraduate'
  | 'Postgraduate'
  | 'PhD';

export type SocialCategory = 'General' | 'OBC' | 'SC' | 'ST' | 'EWS' | 'Other';

export type Gender = 'Male' | 'Female' | 'Other' | 'Prefer not to say';

export interface StudentProfile {
  id?: string;
  fullName: string;
  dateOfBirth: string;
  gender: Gender;
  email: string;
  phoneNumber: string;

  // Academic Information
  educationLevel: EducationLevel;
  course: string;
  specialization?: string;
  percentage: number;
  passingYear: number;
  college: string;
  currentYearOfStudy: string;

  // Financial Information
  familyIncome: number;
  incomeCertificateAvailable: boolean;

  // Category and Location
  state: string;
  district: string;
  domicileState: string;
  socialCategory: SocialCategory;
  minorityStatus: boolean;

  // Additional Information
  disabilityStatus: boolean;
  firstGenerationStudent: boolean;
  orphanStatus: boolean;
  singleParentHousehold: boolean;
}

export interface Scholarship {
  id: string;
  name: string;
  provider: string;
  description: string;
  schemeCode?: string;
  educationLevel: EducationLevel[];
  eligibleStates: string[];
  eligibleCategories: SocialCategory[];
  minimumPercentage: number;
  maximumFamilyIncome: number | null;
  incomeCertificateMandatory?: boolean;
  eligibleGender: 'All' | 'Female' | 'Male' | 'Other';
  eligibleCourses: string[];
  currentYearOfStudy?: string;
  passingYearRestriction?: string;
  institutionType?: string;
  domicileRequirements: string[];
  awardAmount: string;
  awardAmountNumeric: number;
  disbursalType?: 'Annual Grant' | 'Monthly Stipend' | 'One-Time Payment' | 'Per-Semester' | 'Full Tuition Waiver';
  disbursalMethod?: 'Direct Benefit Transfer (DBT)' | 'Direct Bank Credit' | 'College Fee Adjustment' | 'Cheque / DD';
  totalSlots?: string;
  type: 'Government' | 'Private' | 'Trust' | 'Institutional';
  scope: 'National' | 'State' | 'International';
  applicationStartDate?: string;
  applicationDeadline: string;
  academicSession?: string;
  applicationUrl: string;
  requiredDocuments: string[];
  selectionProcess?: string;
  renewalConditions?: string;
  termsAndConditions?: string;
  helpdeskEmail?: string;
  helpdeskPhone?: string;
  eligibilityCriteria: string[];
  requiresMinority?: boolean;
  requiresDisability?: boolean;
  requiresSingleParent?: boolean;
  requiresFirstGen?: boolean;
  status: 'Active' | 'Inactive' | 'Draft';
  badge?: 'Highly Matched' | 'Deadline Soon' | 'Government' | 'Private' | 'New' | 'Highest Award';
  viewsCount?: number;
  applyClicksCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface EligibilityResult {
  scholarship: Scholarship;
  eligible: boolean;
  matchPercentage: number;
  reasons: string[];
  missingRequirements: string[];
  isDeadlineSoon?: boolean;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  phone?: string;
  profile?: StudentProfile;
}

export type UserActivityType =
  | 'register'
  | 'login'
  | 'profile_update'
  | 'eligibility_search'
  | 'scholarship_view'
  | 'scholarship_save'
  | 'scholarship_unsave'
  | 'application_click';

export interface UserActivityRecord {
  id: string;
  studentId?: string;
  studentName: string;
  studentEmail?: string;
  action: UserActivityType;
  title: string;
  details: string;
  scholarshipId?: string;
  scholarshipName?: string;
  metadata?: Record<string, any>;
  createdAt: string;
}

export interface RegisteredStudentData {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'student';
  createdAt: string;
  profile?: StudentProfile;
  savedScholarshipsCount: number;
  savedScholarships: Array<{
    id: string;
    name: string;
    provider?: string;
    scope?: string;
    awardAmount: string;
    applicationUrl?: string;
    createdAt?: string;
  }>;
  searchesCount: number;
  recentSearches?: SearchHistoryItem[];
  applicationsCount: number;
  appliedScholarships: Array<{ scholarshipId: string; scholarshipName: string; createdAt: string }>;
  activityTimeline?: UserActivityRecord[];
  lastActive?: string;
}

export interface SearchHistoryItem {
  id: string;
  studentId?: string;
  studentName?: string;
  studentEmail?: string;
  searchParameters: Partial<StudentProfile>;
  resultCount: number;
  createdAt: string;
}

export interface StudentSubmissionRecord {
  id: string;
  student_id?: string | null;
  full_name: string;
  date_of_birth?: string | null;
  gender?: string | null;
  email: string;
  phone_number?: string | null;
  education_level: string;
  course?: string | null;
  specialization?: string | null;
  percentage?: number | null;
  passing_year?: number | null;
  college?: string | null;
  current_year_of_study?: string | null;
  family_income?: number | null;
  income_certificate_available?: boolean;
  state?: string | null;
  district?: string | null;
  domicile_state?: string | null;
  social_category?: string | null;
  minority_status?: boolean;
  disability_status?: boolean;
  first_generation_student?: boolean;
  orphan_status?: boolean;
  single_parent_household?: boolean;
  eligible_count?: number;
  matched_scholarship_ids?: string[];
  created_at: string;
}
