import type {
  Scholarship,
  StudentProfile,
  UserActivityRecord
} from '../types';

export interface StoredUserAccount {
  id: string;
  name: string;
  email: string;
  phone?: string;
  password: string;
  role: 'student' | 'admin';
  profile?: StudentProfile;
  createdAt: string;
  resetOtp?: {
    code: string;
    expiresAt: number;
    phone: string;
  };
}

export interface SavedScholarshipRecord {
  id: string;
  studentId: string;
  scholarshipId: string;
  createdAt: string;
}

export interface SearchHistoryRecord {
  id: string;
  studentId?: string;
  searchParameters: Partial<StudentProfile>;
  resultCount: number;
  createdAt: string;
}

export interface ApplicationClickRecord {
  id: string;
  studentId?: string;
  scholarshipId: string;
  scholarshipName: string;
  createdAt: string;
}

export interface LocalDatabaseSchema {
  students: StoredUserAccount[];
  scholarships: Scholarship[];
  savedScholarships: SavedScholarshipRecord[];
  searchHistory: SearchHistoryRecord[];
  applicationClicks: ApplicationClickRecord[];
  activityLogs: UserActivityRecord[];
}

export const INITIAL_SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'sch_pm_merit_01',
    name: 'Central Sector Scheme of Scholarships for College and University Students',
    provider: 'Department of Higher Education, Ministry of Education (Govt. of India)',
    description: 'Provides financial assistance to meritorious students from low-income families to meet day-to-day expenses while pursuing higher studies in colleges and universities.',
    educationLevel: ['Undergraduate', 'Postgraduate'],
    eligibleStates: ['All'],
    eligibleCategories: ['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'],
    minimumPercentage: 80,
    maximumFamilyIncome: 450000,
    eligibleGender: 'All',
    eligibleCourses: ['All'],
    domicileRequirements: ['All'],
    awardAmount: '₹20,000 / year',
    awardAmountNumeric: 20000,
    type: 'Government',
    scope: 'National',
    applicationDeadline: '2026-11-30',
    applicationUrl: 'https://scholarships.gov.in',
    requiredDocuments: [
      'Aadhaar Card',
      'Income Certificate issued by competent authority',
      'Class 12th Marksheet',
      'Bank Account passbook linked to Aadhaar',
      'Current College Fee Receipt / Bonafide Certificate'
    ],
    selectionProcess: 'State-wise quota allocation based on population of 18-25 age group and merit in Class 12 board examinations.',
    eligibilityCriteria: [
      'Must have scored above 80th percentile in the relevant stream in Class 12',
      'Enrolled in a regular (full-time) degree course in a recognized college/university',
      'Annual family income must not exceed ₹4.5 Lakhs per annum',
      'Not receiving any other government scholarship'
    ],
    status: 'Active',
    badge: 'Government',
    viewsCount: 1420,
    applyClicksCount: 310,
    createdAt: '2026-01-15T00:00:00Z',
    updatedAt: '2026-01-15T00:00:00Z'
  },
  {
    id: 'sch_aicte_pragati_02',
    name: 'AICTE Pragati Scholarship Scheme for Girl Students',
    provider: 'All India Council for Technical Education (AICTE)',
    description: 'Empowers young women to pursue technical education by providing financial assistance for tuition and incidental expenses in approved degree and diploma engineering programs.',
    educationLevel: ['Undergraduate', 'Diploma'],
    eligibleStates: ['All'],
    eligibleCategories: ['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'],
    minimumPercentage: 60,
    maximumFamilyIncome: 800000,
    eligibleGender: 'Female',
    eligibleCourses: ['Engineering', 'Technology', 'Architecture', 'Pharmacy', 'Computer Science'],
    domicileRequirements: ['All'],
    awardAmount: '₹50,000 / year',
    awardAmountNumeric: 50000,
    type: 'Government',
    scope: 'National',
    applicationDeadline: '2026-12-15',
    applicationUrl: 'https://www.aicte-india.org/schemes/students-development-schemes/Pragati',
    requiredDocuments: [
      'Class 10 and 12 Marksheets',
      'Annual Family Income Certificate (< ₹8 Lakh)',
      'Admission allotment letter for 1st year degree/diploma',
      'Tuition fee receipt',
      'Bank Account passbook in student’s name'
    ],
    selectionProcess: 'Merit-based selection prepared on qualifying examination marks for admitted 1st year technical students (maximum 2 girls per family).',
    eligibilityCriteria: [
      'Must be a female student admitted to 1st year of technical degree/diploma program',
      'Institute must be AICTE approved',
      'Family income from all sources must be less than ₹8 Lakhs per annum',
      'Maximum 2 girl children per family eligible'
    ],
    status: 'Active',
    badge: 'Highly Matched',
    viewsCount: 2150,
    applyClicksCount: 580,
    createdAt: '2026-01-20T00:00:00Z',
    updatedAt: '2026-01-20T00:00:00Z'
  },
  {
    id: 'sch_reliance_found_03',
    name: 'Reliance Foundation Undergraduate Scholarships',
    provider: 'Reliance Foundation',
    description: 'Supports visionary undergraduate students across all streams of study with financial grants, mentorship programs, leadership development workshops, and strong alumni networking.',
    educationLevel: ['Undergraduate'],
    eligibleStates: ['All'],
    eligibleCategories: ['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'],
    minimumPercentage: 60,
    maximumFamilyIncome: 1500000,
    eligibleGender: 'All',
    eligibleCourses: ['All'],
    domicileRequirements: ['All'],
    awardAmount: 'Up to ₹2,00,000',
    awardAmountNumeric: 200000,
    type: 'Private',
    scope: 'National',
    applicationDeadline: '2026-10-31',
    applicationUrl: 'https://www.scholarships.reliancefoundation.org',
    requiredDocuments: [
      'Class 12 Marksheet',
      'Family Income Proof / ITR / Salary Slip',
      'Proof of enrollment in recognized full-time UG program',
      'Government Photo ID Proof'
    ],
    selectionProcess: 'Online aptitude assessment followed by academic performance review and socio-economic background evaluation.',
    eligibilityCriteria: [
      'Resident Indian citizen',
      'Passed Class 12 with minimum 60% marks',
      'Enrolled in 1st year of a regular undergraduate degree program',
      'Household income preference below ₹2.5 Lakhs (up to ₹15 Lakhs eligible)'
    ],
    status: 'Active',
    badge: 'Highest Award',
    viewsCount: 3890,
    applyClicksCount: 940,
    createdAt: '2026-02-01T00:00:00Z',
    updatedAt: '2026-02-01T00:00:00Z'
  },
  {
    id: 'sch_post_matric_scst_04',
    name: 'Post-Matric Scholarship Scheme for SC/ST Students',
    provider: 'Ministry of Social Justice and Empowerment (Govt. of India)',
    description: 'Centrally sponsored scholarship designed to significantly increase the gross enrollment ratio of SC/ST students in post-matriculation courses by subsidizing tuition and maintenance allowances.',
    educationLevel: ['Class 12', 'Diploma', 'Undergraduate', 'Postgraduate', 'PhD'],
    eligibleStates: ['All'],
    eligibleCategories: ['SC', 'ST'],
    minimumPercentage: 50,
    maximumFamilyIncome: 250000,
    eligibleGender: 'All',
    eligibleCourses: ['All'],
    domicileRequirements: ['All'],
    awardAmount: 'Full Tuition + ₹13,500/yr',
    awardAmountNumeric: 65000,
    type: 'Government',
    scope: 'National',
    applicationDeadline: '2026-11-15',
    applicationUrl: 'https://scholarships.gov.in',
    requiredDocuments: [
      'Caste Certificate issued by designated Revenue Authority',
      'Income Certificate (less than ₹2.5 Lakhs)',
      'Previous qualifying exam marksheet',
      'Bonafide student certificate and fee structure'
    ],
    selectionProcess: 'Entitlement-based direct benefit transfer to student Aadhaar-linked bank accounts for all qualified eligible applicants.',
    eligibilityCriteria: [
      'Belongs to Scheduled Caste (SC) or Scheduled Tribe (ST) category',
      'Studying at post-matriculation or post-secondary level in recognized institutions',
      'Annual parental income from all sources does not exceed ₹2,50,000'
    ],
    status: 'Active',
    badge: 'Government',
    viewsCount: 1800,
    applyClicksCount: 420,
    createdAt: '2026-01-10T00:00:00Z',
    updatedAt: '2026-01-10T00:00:00Z'
  },
  {
    id: 'sch_mahadbt_ebc_05',
    name: 'Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavrutti (EBC)',
    provider: 'Directorate of Higher Education, Govt. of Maharashtra',
    description: 'Reimbursement of 50% tuition and examination fee for students from Economically Backward Class (EBC) pursuing professional and non-professional higher education in Maharashtra.',
    educationLevel: ['Undergraduate', 'Postgraduate', 'Diploma'],
    eligibleStates: ['Maharashtra'],
    eligibleCategories: ['General', 'OBC', 'EWS', 'Other'],
    minimumPercentage: 50,
    maximumFamilyIncome: 800000,
    eligibleGender: 'All',
    eligibleCourses: ['Engineering', 'Medical', 'Management', 'Arts', 'Commerce', 'Science', 'Law', 'Polytechnic'],
    domicileRequirements: ['Maharashtra'],
    awardAmount: '50% Tuition Fee Waiver',
    awardAmountNumeric: 45000,
    type: 'Government',
    scope: 'State',
    applicationDeadline: '2026-10-15',
    applicationUrl: 'https://mahadbt.maharashtra.gov.in',
    requiredDocuments: [
      'Maharashtra Domicile Certificate',
      'Tahasildar certified Income Certificate (< ₹8 Lakh)',
      'Cap Allotment Letter (for professional courses)',
      'Ration Card and Attendance Certificate'
    ],
    selectionProcess: 'Verification through MahaDBT state portal and direct fund transfer to educational institute and student.',
    eligibilityCriteria: [
      'Must be a permanent resident / Domicile of Maharashtra state',
      'Family annual income must not exceed ₹8,00,000',
      'Admitted through Centralized Admission Process (CAP) for professional courses',
      'Maximum 2 beneficiaries per family'
    ],
    status: 'Active',
    badge: 'Government',
    viewsCount: 3100,
    applyClicksCount: 890,
    createdAt: '2026-01-12T00:00:00Z',
    updatedAt: '2026-01-12T00:00:00Z'
  },
  {
    id: 'sch_tata_trust_stem_06',
    name: 'Tata Trusts Means Grant and Merit Scholarship for Higher Education',
    provider: 'Tata Trusts',
    description: 'Prestigious philanthropic grant assisting needy and outstanding students pursuing Bachelor or Master degrees in Engineering, Applied Sciences, Medicine, and Research.',
    educationLevel: ['Undergraduate', 'Postgraduate', 'PhD'],
    eligibleStates: ['All'],
    eligibleCategories: ['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'],
    minimumPercentage: 70,
    maximumFamilyIncome: 600000,
    eligibleGender: 'All',
    eligibleCourses: ['Engineering', 'Computer Science', 'Medicine', 'Data Science', 'Biotechnology', 'Pure Sciences'],
    domicileRequirements: ['All'],
    awardAmount: '₹75,000 / year',
    awardAmountNumeric: 75000,
    type: 'Trust',
    scope: 'National',
    applicationDeadline: '2026-11-20',
    applicationUrl: 'https://www.tatatrusts.org/our-work/individual-grants-programme/education-grants',
    requiredDocuments: [
      'Previous semester / year marksheets with minimum 70% or 7.0 CGPA',
      'Official Fee statement from institute',
      'Income proof (Form 16 or Tahasildar certificate)',
      'Statement of Purpose (300 words)'
    ],
    selectionProcess: 'Scrutiny of financial hardship combined with academic consistency, followed by telephonic or video interview.',
    eligibilityCriteria: [
      'Pursuing full-time STEM, Medicine, or Research studies at accredited Indian university',
      'Minimum 70% marks in previous qualifying examinations',
      'Total annual family income must be under ₹6 Lakhs'
    ],
    status: 'Active',
    badge: 'Highly Matched',
    viewsCount: 2900,
    applyClicksCount: 710,
    createdAt: '2026-02-10T00:00:00Z',
    updatedAt: '2026-02-10T00:00:00Z'
  },
  {
    id: 'sch_disability_samarth_07',
    name: 'National Scholarship for Students with Disabilities (Divyangjan)',
    provider: 'Department of Empowerment of Persons with Disabilities, Govt. of India',
    description: 'Financial support to differently-abled students with 40% or more disability to pursue secondary, collegiate, and professional education without financial barrier.',
    educationLevel: ['Class 10', 'Class 12', 'Diploma', 'Undergraduate', 'Postgraduate', 'PhD'],
    eligibleStates: ['All'],
    eligibleCategories: ['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'],
    minimumPercentage: 45,
    maximumFamilyIncome: 300000,
    eligibleGender: 'All',
    eligibleCourses: ['All'],
    domicileRequirements: ['All'],
    awardAmount: '₹4,000/mo + ₹2,000 book grant',
    awardAmountNumeric: 50000,
    type: 'Government',
    scope: 'National',
    applicationDeadline: '2026-12-31',
    applicationUrl: 'https://scholarships.gov.in',
    requiredDocuments: [
      'Disability Certificate (minimum 40% disability certified by medical authority)',
      'UDID Card (Unique Disability ID)',
      'Income Certificate (< ₹3 Lakh)',
      'Academic marksheets'
    ],
    selectionProcess: 'Direct allotment through National Scholarship Portal based on disability certification and enrollment verification.',
    eligibilityCriteria: [
      'Must have valid disability certificate showing 40% or greater disability',
      'Annual family income should not exceed ₹3,00,000',
      'Enrolled in recognized school, college, or university'
    ],
    requiresDisability: true,
    status: 'Active',
    badge: 'Government',
    viewsCount: 950,
    applyClicksCount: 220,
    createdAt: '2026-01-25T00:00:00Z',
    updatedAt: '2026-01-25T00:00:00Z'
  },
  {
    id: 'sch_minority_moma_08',
    name: 'Post-Matric Scholarship for Minority Communities (MOMA)',
    provider: 'Ministry of Minority Affairs (Govt. of India)',
    description: 'Designed to encourage higher educational attainment among notified minority communities (Muslims, Christians, Sikhs, Buddhists, Jains, and Parsis).',
    educationLevel: ['Class 12', 'Diploma', 'Undergraduate', 'Postgraduate', 'PhD'],
    eligibleStates: ['All'],
    eligibleCategories: ['General', 'OBC', 'EWS', 'Other'],
    minimumPercentage: 50,
    maximumFamilyIncome: 200000,
    eligibleGender: 'All',
    eligibleCourses: ['All'],
    domicileRequirements: ['All'],
    awardAmount: '₹10,000 / year + Admission fee',
    awardAmountNumeric: 15000,
    type: 'Government',
    scope: 'National',
    applicationDeadline: '2026-11-25',
    applicationUrl: 'https://scholarships.gov.in',
    requiredDocuments: [
      'Self-declaration of Minority Community',
      'Income Certificate (< ₹2 Lakhs)',
      'Previous Class Marksheet with at least 50%',
      'Fee receipt of current academic session'
    ],
    selectionProcess: 'Merit-cum-means list generated within state-allocated community quotas on the National Scholarship Portal.',
    eligibilityCriteria: [
      'Belong to one of the notified minority communities',
      'Secured at least 50% marks in the previous final examination',
      'Annual family income from all sources must not exceed ₹2,00,000'
    ],
    requiresMinority: true,
    status: 'Active',
    badge: 'Government',
    viewsCount: 2100,
    applyClicksCount: 510,
    createdAt: '2026-01-18T00:00:00Z',
    updatedAt: '2026-01-18T00:00:00Z'
  },
  {
    id: 'sch_google_generation_09',
    name: 'Generation Google Scholarship (APAC) for Women in Computer Science',
    provider: 'Google Inc.',
    description: 'Established to help aspiring students pursuing computer science degrees excel in technology and become active leaders in the computing field.',
    educationLevel: ['Undergraduate', 'Postgraduate'],
    eligibleStates: ['All'],
    eligibleCategories: ['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'],
    minimumPercentage: 75,
    maximumFamilyIncome: null,
    eligibleGender: 'Female',
    eligibleCourses: ['Computer Science', 'Computer Engineering', 'Information Technology', 'Software Engineering', 'Data Science'],
    domicileRequirements: ['All'],
    awardAmount: '$2,500 USD (~₹2,10,000)',
    awardAmountNumeric: 210000,
    type: 'Private',
    scope: 'International',
    applicationDeadline: '2026-10-01',
    applicationUrl: 'https://buildyourfuture.withgoogle.com/scholarships/generation-google-scholarship-apac',
    requiredDocuments: [
      'Resume/CV highlighting technical projects and community involvement',
      'Official academic transcripts',
      'Two essay responses on diversity, inclusion, and passion for computing',
      '15-minute Meet Your Match online assessment'
    ],
    selectionProcess: 'Evaluation of academic strength, leadership qualities, passion for diversity and computer science, and written essay responses.',
    eligibilityCriteria: [
      'Must be currently enrolled as a full-time student in a Bachelors/Masters degree in computer science or closely related technical field',
      'Exemplify leadership and demonstrate a passion for improving representation of underrepresented groups in computer science',
      'Strong academic record with 75% or equivalent CGPA'
    ],
    status: 'Active',
    badge: 'Highest Award',
    viewsCount: 5400,
    applyClicksCount: 1620,
    createdAt: '2026-02-05T00:00:00Z',
    updatedAt: '2026-02-05T00:00:00Z'
  },
  {
    id: 'sch_karnataka_epass_10',
    name: 'Karnataka Post-Matric ePASS Scholarship (SSP Karnataka)',
    provider: 'Department of Backward Classes Welfare, Govt. of Karnataka',
    description: 'Comprehensive financial incentive for eligible backward classes, minorities, and economically weaker students residing in Karnataka.',
    educationLevel: ['Diploma', 'Undergraduate', 'Postgraduate'],
    eligibleStates: ['Karnataka'],
    eligibleCategories: ['OBC', 'SC', 'ST', 'EWS'],
    minimumPercentage: 50,
    maximumFamilyIncome: 250000,
    eligibleGender: 'All',
    eligibleCourses: ['All'],
    domicileRequirements: ['Karnataka'],
    awardAmount: '₹25,000 / year + Tuition Subsidy',
    awardAmountNumeric: 25000,
    type: 'Government',
    scope: 'State',
    applicationDeadline: '2026-11-10',
    applicationUrl: 'https://ssp.postmatric.karnataka.gov.in',
    requiredDocuments: [
      'Karnataka Domicile / SSP Student ID',
      'RD Number for Caste and Income certificates from Nadakacheri',
      'Marksheet of qualifying exam',
      'Hostel certificate if applicable'
    ],
    selectionProcess: 'Automated verification through Karnataka State Scholarship Portal linked with Nadakacheri database.',
    eligibilityCriteria: [
      'Permanent domicile of Karnataka state',
      'Parental annual income within prescribed limits (Category 1: up to ₹2.5 Lakhs; 2A, 3A, 3B: up to ₹1 Lakh)',
      'Admitted in recognized educational institution in Karnataka'
    ],
    status: 'Active',
    badge: 'Government',
    viewsCount: 2200,
    applyClicksCount: 540,
    createdAt: '2026-01-22T00:00:00Z',
    updatedAt: '2026-01-22T00:00:00Z'
  },
  {
    id: 'sch_aditya_birla_11',
    name: 'Aditya Birla Capital COVID-19 and Crisis Relief Scholarship',
    provider: 'Aditya Birla Capital Foundation',
    description: 'A dedicated initiative to provide continuous education support to school, college, and professional students who have lost one or both earning parents or faced extreme medical family hardship.',
    educationLevel: ['Class 10', 'Class 12', 'Undergraduate', 'Postgraduate'],
    eligibleStates: ['All'],
    eligibleCategories: ['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'],
    minimumPercentage: 55,
    maximumFamilyIncome: 600000,
    eligibleGender: 'All',
    eligibleCourses: ['All'],
    domicileRequirements: ['All'],
    awardAmount: 'Up to ₹60,000',
    awardAmountNumeric: 60000,
    type: 'Private',
    scope: 'National',
    applicationDeadline: '2026-10-25',
    applicationUrl: 'https://www.buddy4study.com/page/aditya-birla-capital-scholarship',
    requiredDocuments: [
      'Death Certificate of parent(s) or proof of single-parent household/crisis',
      'Family Income Proof (< ₹6 Lakhs)',
      'Current college admission proof & fee receipt',
      'Previous year marksheets'
    ],
    selectionProcess: 'Verification of family vulnerability and academic motivation followed by direct financial disbursement.',
    eligibilityCriteria: [
      'Students in Classes 9-12 or Undergraduate/Professional courses',
      'Orphaned or single-parent household, or families facing severe crisis/loss of primary earner',
      'Family annual income must not exceed ₹6 Lakhs'
    ],
    requiresSingleParent: true,
    status: 'Active',
    badge: 'Private',
    viewsCount: 1650,
    applyClicksCount: 390,
    createdAt: '2026-02-12T00:00:00Z',
    updatedAt: '2026-02-12T00:00:00Z'
  },
  {
    id: 'sch_phd_prime_minister_12',
    name: 'Prime Minister Research Fellowship (PMRF)',
    provider: 'Ministry of Education, Govt. of India',
    description: 'Flagship research fellowship to attract top talent into doctoral (Ph.D.) programs at IITs, IISc, IISERs, and central universities for cutting-edge scientific and technical innovation.',
    educationLevel: ['PhD'],
    eligibleStates: ['All'],
    eligibleCategories: ['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'],
    minimumPercentage: 80,
    maximumFamilyIncome: null,
    eligibleGender: 'All',
    eligibleCourses: ['Engineering', 'Technology', 'Science', 'Mathematics', 'Computer Science', 'Biomedical'],
    domicileRequirements: ['All'],
    awardAmount: '₹70,000 - ₹80,000 / month + ₹2 Lakh Research Grant',
    awardAmountNumeric: 960000,
    type: 'Government',
    scope: 'National',
    applicationDeadline: '2026-12-01',
    applicationUrl: 'https://www.pmrf.in',
    requiredDocuments: [
      'Ph.D. admission letter from PMRF granting institution',
      'Detailed research proposal and abstract',
      'GATE/NET scorecard or qualifying degree transcripts with min. 8.0 CGPA',
      'Letters of recommendation from department head and research guide'
    ],
    selectionProcess: 'Rigorous national discipline-specific expert committee evaluation of research rigor and candidate interview.',
    eligibilityCriteria: [
      'Enrolled or admitted in regular Ph.D. program in designated host institutes',
      'Minimum CGPA of 8.0/10 or equivalent (80%) in qualifying degree (B.Tech / M.Sc / M.Tech)',
      'Selected based on national merit and research novelty'
    ],
    status: 'Active',
    badge: 'Highest Award',
    viewsCount: 4120,
    applyClicksCount: 980,
    createdAt: '2026-01-05T00:00:00Z',
    updatedAt: '2026-01-05T00:00:00Z'
  }
];

export const INITIAL_STUDENTS: StoredUserAccount[] = [
  {
    id: 'admin_root',
    name: 'System Administrator',
    email: 'thopateatharva401@gmail.com',
    phone: '+91 98765 43210',
    password: 'Atharva@1234',
    role: 'admin',
    createdAt: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'usr_priya_demo',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98111 22334',
    password: 'Password@123',
    role: 'student',
    createdAt: '2026-08-15T10:30:00.000Z',
    profile: {
      id: 'usr_priya_demo',
      fullName: 'Priya Sharma',
      dateOfBirth: '2004-05-18',
      gender: 'Female',
      email: 'priya.sharma@example.com',
      phoneNumber: '+91 98111 22334',
      educationLevel: 'Undergraduate',
      course: 'B.Tech / B.E.',
      specialization: 'Computer Science and Engineering',
      percentage: 86.5,
      passingYear: 2026,
      college: 'College of Engineering Pune (COEP)',
      currentYearOfStudy: '3rd Year',
      familyIncome: 320000,
      incomeCertificateAvailable: true,
      state: 'Maharashtra',
      district: 'Pune',
      domicileState: 'Maharashtra',
      socialCategory: 'General',
      minorityStatus: false,
      disabilityStatus: false,
      firstGenerationStudent: true,
      orphanStatus: false,
      singleParentHousehold: false
    }
  },
  {
    id: 'usr_rahul_demo',
    name: 'Rahul Verma',
    email: 'rahul.verma@example.com',
    phone: '+91 98222 33445',
    password: 'Password@123',
    role: 'student',
    createdAt: '2026-08-28T08:45:00.000Z',
    profile: {
      id: 'usr_rahul_demo',
      fullName: 'Rahul Verma',
      dateOfBirth: '2003-11-12',
      gender: 'Male',
      email: 'rahul.verma@example.com',
      phoneNumber: '+91 98222 33445',
      educationLevel: 'Postgraduate',
      course: 'M.Tech / M.E.',
      specialization: 'Structural Engineering',
      percentage: 78.2,
      passingYear: 2026,
      college: 'Indian Institute of Technology (BHU)',
      currentYearOfStudy: '2nd Year',
      familyIncome: 240000,
      incomeCertificateAvailable: true,
      state: 'Uttar Pradesh',
      district: 'Varanasi',
      domicileState: 'Uttar Pradesh',
      socialCategory: 'OBC',
      minorityStatus: false,
      disabilityStatus: false,
      firstGenerationStudent: false,
      orphanStatus: false,
      singleParentHousehold: false
    }
  },
  {
    id: 'usr_ananya_demo',
    name: 'Ananya Das',
    email: 'ananya.das@example.com',
    phone: '+91 98333 44556',
    password: 'Password@123',
    role: 'student',
    createdAt: '2026-09-02T16:15:00.000Z',
    profile: {
      id: 'usr_ananya_demo',
      fullName: 'Ananya Das',
      dateOfBirth: '2005-02-24',
      gender: 'Female',
      email: 'ananya.das@example.com',
      phoneNumber: '+91 98333 44556',
      educationLevel: 'Undergraduate',
      course: 'B.Sc / M.Sc Integrated',
      specialization: 'Biotechnology & Genetics',
      percentage: 92.4,
      passingYear: 2027,
      college: 'Presidency University, Kolkata',
      currentYearOfStudy: '2nd Year',
      familyIncome: 180000,
      incomeCertificateAvailable: true,
      state: 'West Bengal',
      district: 'Kolkata',
      domicileState: 'West Bengal',
      socialCategory: 'SC',
      minorityStatus: false,
      disabilityStatus: false,
      firstGenerationStudent: true,
      orphanStatus: false,
      singleParentHousehold: true
    }
  }
];

export const INITIAL_SAVED: SavedScholarshipRecord[] = [
  { id: 'save_demo_1', studentId: 'usr_priya_demo', scholarshipId: 'sch_pm_merit_01', createdAt: '2026-08-16T14:20:00.000Z' },
  { id: 'save_demo_2', studentId: 'usr_priya_demo', scholarshipId: 'sch_reliance_found_03', createdAt: '2026-08-20T09:15:00.000Z' },
  { id: 'save_demo_3', studentId: 'usr_rahul_demo', scholarshipId: 'sch_mahadbt_ebc_05', createdAt: '2026-08-29T10:00:00.000Z' },
  { id: 'save_demo_4', studentId: 'usr_ananya_demo', scholarshipId: 'sch_post_matric_scst_04', createdAt: '2026-09-02T17:00:00.000Z' },
  { id: 'save_demo_5', studentId: 'usr_ananya_demo', scholarshipId: 'sch_aicte_pragati_02', createdAt: '2026-09-03T11:20:00.000Z' }
];

export const INITIAL_CLICKS: ApplicationClickRecord[] = [
  { id: 'app_demo_1', studentId: 'usr_priya_demo', scholarshipId: 'sch_pm_merit_01', scholarshipName: 'Central Sector Scheme of Scholarships for College and University Students', createdAt: '2026-08-21T11:00:00.000Z' },
  { id: 'app_demo_2', studentId: 'usr_ananya_demo', scholarshipId: 'sch_aicte_pragati_02', scholarshipName: 'AICTE Pragati Scholarship Scheme for Girl Students', createdAt: '2026-09-03T11:25:00.000Z' }
];

export const INITIAL_SEARCHES: SearchHistoryRecord[] = [
  {
    id: 'srch_demo_1',
    studentId: 'usr_priya_demo',
    searchParameters: { educationLevel: 'Undergraduate', state: 'Maharashtra', socialCategory: 'General', familyIncome: 320000, percentage: 86.5 },
    resultCount: 7,
    createdAt: '2026-08-15T11:00:00.000Z'
  },
  {
    id: 'srch_demo_2',
    studentId: 'usr_rahul_demo',
    searchParameters: { educationLevel: 'Postgraduate', state: 'Uttar Pradesh', socialCategory: 'OBC', familyIncome: 240000, percentage: 78.2 },
    resultCount: 5,
    createdAt: '2026-08-28T09:00:00.000Z'
  },
  {
    id: 'srch_demo_3',
    studentId: 'usr_ananya_demo',
    searchParameters: { educationLevel: 'Undergraduate', state: 'West Bengal', socialCategory: 'SC', familyIncome: 180000, percentage: 92.4 },
    resultCount: 8,
    createdAt: '2026-09-02T16:30:00.000Z'
  }
];
