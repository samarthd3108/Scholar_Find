import React, { useState, useEffect } from 'react';
import { Scholarship, EducationLevel, SocialCategory } from '../types';
import {
  X,
  Building2,
  Calendar,
  Check,
  Plus,
  Trash2,
  HelpCircle,
  Info,
  FileText,
  Layers,
  Sparkles,
  DollarSign,
  GraduationCap,
  Users,
  MapPin,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Award,
  BookOpen,
  Phone,
  Mail,
  AlertCircle
} from 'lucide-react';

interface ScholarshipFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (payload: Partial<Scholarship>) => Promise<void>;
  editingScholarship: Scholarship | null;
}

const ALL_EDUCATION_LEVELS: EducationLevel[] = [
  'Class 10',
  'Class 12',
  'Diploma',
  'Undergraduate',
  'Postgraduate',
  'PhD'
];

const ALL_SOCIAL_CATEGORIES: SocialCategory[] = [
  'General',
  'OBC',
  'SC',
  'ST',
  'EWS',
  'Other'
];

const ALL_INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu & Kashmir',
  'Ladakh', 'Chandigarh', 'Puducherry'
];

const COMMON_DISCIPLINES = [
  'Engineering & Technology (B.Tech / B.E / M.Tech)',
  'Medical, Dental & Healthcare (MBBS / BDS / Nursing)',
  'Pure & Applied Sciences (B.Sc / M.Sc / Mathematics)',
  'Commerce, Finance & Management (B.Com / BBA / MBA)',
  'Humanities, Arts & Social Sciences (BA / MA)',
  'Law & Judicial Studies (LLB / LLM)',
  'Agriculture, Horticulture & Allied Sciences',
  'Polytechnic & Vocational Trades'
];

const PRESET_DOCUMENTS = [
  'Previous Year Academic Marksheet / Grade Card',
  'Class 10 / 12 Board Examination Certificate',
  'Competent Authority Family Income Certificate (SDO/Tehsildar)',
  'Caste / Social Category Certificate (OBC/SC/ST/EWS)',
  'State Domicile Certificate / Residence Proof',
  'Bonafide Student Certificate from Head of Institution',
  'Current Academic Year College Fee Receipt / Admission Letter',
  'Bank Passbook Copy (Student Account seeded with Aadhaar)',
  'Aadhaar Card Copy (Front & Back)',
  'Recent Passport Size Photograph',
  'Notified Minority Self-Declaration Affidavit',
  'Disability / PwD Certificate (40%+ Benchmark)',
  'Single-Parent / Orphan Verification Certificate',
  'First-Generation College Learner Undertaking'
];

export const ScholarshipFormModal: React.FC<ScholarshipFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingScholarship
}) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [customCourse, setCustomCourse] = useState<string>('');
  const [customDoc, setCustomDoc] = useState<string>('');
  const [customCriterion, setCustomCriterion] = useState<string>('');
  const [stateSearch, setStateSearch] = useState<string>('');

  // Comprehensive Form State with all minor details
  const [formData, setFormData] = useState({
    // Step 1: Scheme & Provider
    name: '',
    provider: '',
    schemeCode: '',
    type: 'Government' as 'Government' | 'Private' | 'Trust' | 'Institutional',
    scope: 'National' as 'National' | 'State' | 'International',
    status: 'Active' as 'Active' | 'Inactive' | 'Draft',
    badge: '' as string,
    academicSession: '2026-2027',
    description: '',

    // Step 2: Benefits & Disbursal
    awardAmount: '₹50,000 / year',
    awardAmountNumeric: 50000,
    disbursalType: 'Annual Grant' as 'Annual Grant' | 'Monthly Stipend' | 'One-Time Payment' | 'Per-Semester' | 'Full Tuition Waiver',
    disbursalMethod: 'Direct Benefit Transfer (DBT)' as 'Direct Benefit Transfer (DBT)' | 'Direct Bank Credit' | 'College Fee Adjustment' | 'Cheque / DD',
    totalSlots: '',

    // Step 3: Academic Eligibility
    educationLevel: ['Undergraduate', 'Postgraduate'] as EducationLevel[],
    isAllCourses: true,
    eligibleCourses: ['All'] as string[],
    minimumPercentage: 60,
    currentYearOfStudy: 'Any Year',
    passingYearRestriction: '',
    institutionType: 'All Accredited Institutions',

    // Step 4: Socio-Economic & Demographics
    hasIncomeCap: true,
    maximumFamilyIncome: 500000,
    incomeCertificateMandatory: true,
    isAllCategories: true,
    eligibleCategories: ['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'] as SocialCategory[],
    isAllStates: true,
    eligibleStates: ['All'] as string[],
    domicileRequirements: ['All'] as string[],
    eligibleGender: 'All' as 'All' | 'Female' | 'Male' | 'Other',
    requiresMinority: false,
    requiresDisability: false,
    requiresSingleParent: false,
    requiresFirstGen: false,

    // Step 5: Timeline & Selection Process
    applicationStartDate: '2026-06-01',
    applicationDeadline: '2026-12-31',
    applicationUrl: 'https://scholarships.gov.in',
    selectionProcess: 'Merit-cum-means evaluation based on qualifying examination scores followed by institute nodal verification.',
    renewalConditions: 'Maintain minimum 60% aggregate marks and 75% attendance in subsequent academic sessions.',
    termsAndConditions: 'Students availing any other Central or State Government scholarship or fellowship are not eligible.',

    // Step 6: Documentation & Helpdesk
    requiredDocuments: [
      'Previous Year Academic Marksheet / Grade Card',
      'Competent Authority Family Income Certificate (SDO/Tehsildar)',
      'Bonafide Student Certificate from Head of Institution',
      'Bank Passbook Copy (Student Account seeded with Aadhaar)',
      'Aadhaar Card Copy (Front & Back)'
    ] as string[],
    eligibilityCriteria: [
      'Candidate must be a citizen of India enrolled in a recognized institution',
      'Minimum 60% aggregate marks in the qualifying board or degree examination',
      'Annual family income from all sources must not exceed ₹5,00,000 per annum'
    ] as string[],
    helpdeskEmail: 'helpdesk@scholarfind.gov.in',
    helpdeskPhone: '0120-6619540'
  });

  // Populate data whenever editingScholarship or isOpen changes
  useEffect(() => {
    if (editingScholarship) {
      const hasIncome = editingScholarship.maximumFamilyIncome !== null && editingScholarship.maximumFamilyIncome !== undefined;
      const isAllCats = !editingScholarship.eligibleCategories ||
        editingScholarship.eligibleCategories.includes('All' as any) ||
        editingScholarship.eligibleCategories.length === 0;
      const isAllSts = !editingScholarship.eligibleStates ||
        editingScholarship.eligibleStates.includes('All') ||
        editingScholarship.eligibleStates.length === 0;
      const isAllCrs = !editingScholarship.eligibleCourses ||
        editingScholarship.eligibleCourses.includes('All') ||
        editingScholarship.eligibleCourses.length === 0;

      setFormData({
        name: editingScholarship.name || '',
        provider: editingScholarship.provider || '',
        schemeCode: editingScholarship.schemeCode || '',
        type: editingScholarship.type || 'Government',
        scope: editingScholarship.scope || 'National',
        status: editingScholarship.status || 'Active',
        badge: editingScholarship.badge || '',
        academicSession: editingScholarship.academicSession || '2026-2027',
        description: editingScholarship.description || '',

        awardAmount: editingScholarship.awardAmount || '₹50,000 / year',
        awardAmountNumeric: editingScholarship.awardAmountNumeric || 50000,
        disbursalType: (editingScholarship.disbursalType as any) || 'Annual Grant',
        disbursalMethod: (editingScholarship.disbursalMethod as any) || 'Direct Benefit Transfer (DBT)',
        totalSlots: editingScholarship.totalSlots || '',

        educationLevel: editingScholarship.educationLevel && editingScholarship.educationLevel.length > 0
          ? editingScholarship.educationLevel
          : ['Undergraduate'],
        isAllCourses: isAllCrs,
        eligibleCourses: editingScholarship.eligibleCourses && editingScholarship.eligibleCourses.length > 0
          ? editingScholarship.eligibleCourses
          : ['All'],
        minimumPercentage: editingScholarship.minimumPercentage ?? 60,
        currentYearOfStudy: editingScholarship.currentYearOfStudy || 'Any Year',
        passingYearRestriction: editingScholarship.passingYearRestriction || '',
        institutionType: editingScholarship.institutionType || 'All Accredited Institutions',

        hasIncomeCap: hasIncome,
        maximumFamilyIncome: editingScholarship.maximumFamilyIncome ?? 500000,
        incomeCertificateMandatory: Boolean(editingScholarship.incomeCertificateMandatory),
        isAllCategories: isAllCats,
        eligibleCategories: editingScholarship.eligibleCategories && editingScholarship.eligibleCategories.length > 0
          ? editingScholarship.eligibleCategories
          : ['General', 'OBC', 'SC', 'ST', 'EWS'],
        isAllStates: isAllSts,
        eligibleStates: editingScholarship.eligibleStates && editingScholarship.eligibleStates.length > 0
          ? editingScholarship.eligibleStates
          : ['All'],
        domicileRequirements: editingScholarship.domicileRequirements && editingScholarship.domicileRequirements.length > 0
          ? editingScholarship.domicileRequirements
          : ['All'],
        eligibleGender: editingScholarship.eligibleGender || 'All',
        requiresMinority: Boolean(editingScholarship.requiresMinority),
        requiresDisability: Boolean(editingScholarship.requiresDisability),
        requiresSingleParent: Boolean(editingScholarship.requiresSingleParent),
        requiresFirstGen: Boolean(editingScholarship.requiresFirstGen),

        applicationStartDate: editingScholarship.applicationStartDate || '2026-06-01',
        applicationDeadline: editingScholarship.applicationDeadline || '2026-12-31',
        applicationUrl: editingScholarship.applicationUrl || 'https://scholarships.gov.in',
        selectionProcess: editingScholarship.selectionProcess || '',
        renewalConditions: editingScholarship.renewalConditions || '',
        termsAndConditions: editingScholarship.termsAndConditions || '',

        requiredDocuments: editingScholarship.requiredDocuments && editingScholarship.requiredDocuments.length > 0
          ? editingScholarship.requiredDocuments
          : ['Previous Year Academic Marksheet / Grade Card', 'Competent Authority Family Income Certificate (SDO/Tehsildar)', 'Aadhaar Card Copy (Front & Back)'],
        eligibilityCriteria: editingScholarship.eligibilityCriteria && editingScholarship.eligibilityCriteria.length > 0
          ? editingScholarship.eligibilityCriteria
          : [`Minimum ${editingScholarship.minimumPercentage || 60}% score in previous qualifying examinations`],
        helpdeskEmail: editingScholarship.helpdeskEmail || '',
        helpdeskPhone: editingScholarship.helpdeskPhone || ''
      });
    } else {
      // Reset to defaults
      setFormData({
        name: '',
        provider: '',
        schemeCode: '',
        type: 'Government',
        scope: 'National',
        status: 'Active',
        badge: '',
        academicSession: '2026-2027',
        description: '',

        awardAmount: '₹50,000 / year',
        awardAmountNumeric: 50000,
        disbursalType: 'Annual Grant',
        disbursalMethod: 'Direct Benefit Transfer (DBT)',
        totalSlots: '',

        educationLevel: ['Undergraduate', 'Postgraduate'],
        isAllCourses: true,
        eligibleCourses: ['All'],
        minimumPercentage: 60,
        currentYearOfStudy: 'Any Year',
        passingYearRestriction: '',
        institutionType: 'All Accredited Institutions',

        hasIncomeCap: true,
        maximumFamilyIncome: 500000,
        incomeCertificateMandatory: true,
        isAllCategories: true,
        eligibleCategories: ['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'],
        isAllStates: true,
        eligibleStates: ['All'],
        domicileRequirements: ['All'],
        eligibleGender: 'All',
        requiresMinority: false,
        requiresDisability: false,
        requiresSingleParent: false,
        requiresFirstGen: false,

        applicationStartDate: '2026-06-01',
        applicationDeadline: '2026-12-31',
        applicationUrl: 'https://scholarships.gov.in',
        selectionProcess: 'Merit-cum-means evaluation based on qualifying examination scores followed by institute nodal verification.',
        renewalConditions: 'Maintain minimum 60% aggregate marks and 75% attendance in subsequent academic sessions.',
        termsAndConditions: 'Students availing any other Central or State Government scholarship or fellowship are not eligible.',

        requiredDocuments: [
          'Previous Year Academic Marksheet / Grade Card',
          'Competent Authority Family Income Certificate (SDO/Tehsildar)',
          'Bonafide Student Certificate from Head of Institution',
          'Bank Passbook Copy (Student Account seeded with Aadhaar)',
          'Aadhaar Card Copy (Front & Back)'
        ],
        eligibilityCriteria: [
          'Candidate must be a citizen of India enrolled in a recognized institution',
          'Minimum 60% aggregate marks in the qualifying board or degree examination',
          'Annual family income from all sources must not exceed ₹5,00,000 per annum'
        ],
        helpdeskEmail: 'helpdesk@scholarfind.gov.in',
        helpdeskPhone: '0120-6619540'
      });
    }
    setStep(1);
  }, [editingScholarship, isOpen]);

  if (!isOpen) return null;

  // Level Toggle Handler
  const toggleEducationLevel = (lvl: EducationLevel) => {
    if (formData.educationLevel.includes(lvl)) {
      if (formData.educationLevel.length === 1) return; // keep at least one
      setFormData({
        ...formData,
        educationLevel: formData.educationLevel.filter(l => l !== lvl)
      });
    } else {
      setFormData({
        ...formData,
        educationLevel: [...formData.educationLevel, lvl]
      });
    }
  };

  // Category Toggle Handler
  const toggleCategory = (cat: SocialCategory) => {
    if (formData.eligibleCategories.includes(cat)) {
      if (formData.eligibleCategories.length === 1) return;
      setFormData({
        ...formData,
        eligibleCategories: formData.eligibleCategories.filter(c => c !== cat)
      });
    } else {
      setFormData({
        ...formData,
        eligibleCategories: [...formData.eligibleCategories, cat]
      });
    }
  };

  // State Toggle Handler
  const toggleState = (st: string) => {
    if (formData.eligibleStates.includes(st)) {
      if (formData.eligibleStates.length === 1) return;
      const updated = formData.eligibleStates.filter(s => s !== st);
      setFormData({
        ...formData,
        eligibleStates: updated,
        domicileRequirements: updated
      });
    } else {
      const updated = [...formData.eligibleStates.filter(s => s !== 'All'), st];
      setFormData({
        ...formData,
        eligibleStates: updated,
        domicileRequirements: updated
      });
    }
  };

  // Course Add/Remove Handlers
  const addCourse = (courseName: string) => {
    const trimmed = courseName.trim();
    if (!trimmed) return;
    if (!formData.eligibleCourses.includes(trimmed)) {
      const filtered = formData.eligibleCourses.filter(c => c !== 'All');
      setFormData({
        ...formData,
        isAllCourses: false,
        eligibleCourses: [...filtered, trimmed]
      });
    }
    setCustomCourse('');
  };

  const removeCourse = (courseName: string) => {
    const filtered = formData.eligibleCourses.filter(c => c !== courseName);
    setFormData({
      ...formData,
      isAllCourses: filtered.length === 0,
      eligibleCourses: filtered.length === 0 ? ['All'] : filtered
    });
  };

  // Document Add/Remove Handlers
  const addDocument = (docName: string) => {
    const trimmed = docName.trim();
    if (!trimmed) return;
    if (!formData.requiredDocuments.includes(trimmed)) {
      setFormData({
        ...formData,
        requiredDocuments: [...formData.requiredDocuments, trimmed]
      });
    }
    setCustomDoc('');
  };

  const removeDocument = (docName: string) => {
    setFormData({
      ...formData,
      requiredDocuments: formData.requiredDocuments.filter(d => d !== docName)
    });
  };

  // Criterion Add/Remove Handlers
  const addCriterion = (criterionText: string) => {
    const trimmed = criterionText.trim();
    if (!trimmed) return;
    if (!formData.eligibilityCriteria.includes(trimmed)) {
      setFormData({
        ...formData,
        eligibilityCriteria: [...formData.eligibilityCriteria, trimmed]
      });
    }
    setCustomCriterion('');
  };

  const removeCriterion = (criterionText: string) => {
    setFormData({
      ...formData,
      eligibilityCriteria: formData.eligibilityCriteria.filter(c => c !== criterionText)
    });
  };

  // Auto-generate standard criteria
  const handleAutoGenerateCriteria = () => {
    const autoList: string[] = [
      `Candidate must be an Indian citizen enrolled in a recognized ${formData.educationLevel.join('/')} program`,
      `Minimum academic cutoff of ${formData.minimumPercentage}% aggregate in the qualifying examination`
    ];

    if (formData.hasIncomeCap) {
      autoList.push(`Annual family income from all sources must be within ₹${Number(formData.maximumFamilyIncome).toLocaleString()}`);
      if (formData.incomeCertificateMandatory) {
        autoList.push('Valid family income certificate from competent revenue authority (SDO/Tehsildar) required');
      }
    } else {
      autoList.push('Open merit assistance scheme with no family income ceiling');
    }

    if (!formData.isAllCategories && formData.eligibleCategories.length > 0) {
      autoList.push(`Restricted to candidates belonging to: ${formData.eligibleCategories.join(', ')} categories`);
    }

    if (!formData.isAllStates && formData.eligibleStates.length > 0) {
      autoList.push(`Designated for domiciles / residents of: ${formData.eligibleStates.join(', ')}`);
    }

    if (formData.eligibleGender !== 'All') {
      autoList.push(`Exclusively reserved for ${formData.eligibleGender} applicants`);
    }

    if (formData.requiresMinority) {
      autoList.push('Candidate must belong to a notified religious minority community');
    }

    if (formData.requiresDisability) {
      autoList.push('Candidate must hold a valid benchmark disability certificate (40%+ PwD)');
    }

    if (formData.requiresSingleParent) {
      autoList.push('Special assistance quota for single-parent or orphan students');
    }

    if (formData.requiresFirstGen) {
      autoList.push('Priority quota for first-generation university / college students');
    }

    setFormData({
      ...formData,
      eligibilityCriteria: autoList
    });
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim()) {
      alert('Scholarship Title is mandatory.');
      setStep(1);
      return;
    }
    if (!formData.provider.trim()) {
      alert('Provider / Sponsoring Agency is mandatory.');
      setStep(1);
      return;
    }
    if (!formData.awardAmount.trim()) {
      alert('Award text (e.g. ₹50,000 / year) is mandatory.');
      setStep(2);
      return;
    }
    if (formData.educationLevel.length === 0) {
      alert('Please select at least one eligible education level.');
      setStep(3);
      return;
    }
    if (!formData.applicationDeadline.trim()) {
      alert('Application Deadline date is mandatory.');
      setStep(5);
      return;
    }
    if (!formData.applicationUrl.trim()) {
      alert('Official Application Portal URL is mandatory.');
      setStep(5);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: Partial<Scholarship> = {
        name: formData.name.trim(),
        provider: formData.provider.trim(),
        schemeCode: formData.schemeCode.trim() || undefined,
        description: formData.description.trim() || `Official scholarship program administered by ${formData.provider.trim()}.`,
        type: formData.type,
        scope: formData.scope,
        status: formData.status,
        badge: (formData.badge.trim() || undefined) as any,
        academicSession: formData.academicSession.trim() || undefined,

        // Financial & Disbursal
        awardAmount: formData.awardAmount.trim(),
        awardAmountNumeric: Number(formData.awardAmountNumeric) || 0,
        disbursalType: formData.disbursalType,
        disbursalMethod: formData.disbursalMethod,
        totalSlots: formData.totalSlots.trim() || undefined,

        // Academic Criteria
        educationLevel: formData.educationLevel,
        eligibleCourses: formData.isAllCourses || formData.eligibleCourses.length === 0 ? ['All'] : formData.eligibleCourses,
        minimumPercentage: Number(formData.minimumPercentage) || 0,
        currentYearOfStudy: formData.currentYearOfStudy || undefined,
        passingYearRestriction: formData.passingYearRestriction.trim() || undefined,
        institutionType: formData.institutionType || undefined,

        // Socio-Economic & Demographics
        maximumFamilyIncome: formData.hasIncomeCap ? Number(formData.maximumFamilyIncome) : null,
        incomeCertificateMandatory: Boolean(formData.incomeCertificateMandatory),
        eligibleCategories: formData.isAllCategories || formData.eligibleCategories.length === 0 ? (['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'] as any) : formData.eligibleCategories,
        eligibleStates: formData.isAllStates || formData.eligibleStates.length === 0 ? ['All'] : formData.eligibleStates,
        domicileRequirements: formData.isAllStates || formData.domicileRequirements.length === 0 ? ['All'] : formData.domicileRequirements,
        eligibleGender: formData.eligibleGender,

        // Priority Flags
        requiresMinority: Boolean(formData.requiresMinority),
        requiresDisability: Boolean(formData.requiresDisability),
        requiresSingleParent: Boolean(formData.requiresSingleParent),
        requiresFirstGen: Boolean(formData.requiresFirstGen),

        // Timeline & Selection Process
        applicationStartDate: formData.applicationStartDate || undefined,
        applicationDeadline: formData.applicationDeadline,
        applicationUrl: formData.applicationUrl.trim(),
        selectionProcess: formData.selectionProcess.trim() || undefined,
        renewalConditions: formData.renewalConditions.trim() || undefined,
        termsAndConditions: formData.termsAndConditions.trim() || undefined,

        // Documentation Checklist & Criteria
        requiredDocuments: formData.requiredDocuments.length > 0 ? formData.requiredDocuments : ['Previous Year Academic Marksheet', 'Income Certificate', 'Aadhaar Card'],
        eligibilityCriteria: formData.eligibilityCriteria.length > 0 ? formData.eligibilityCriteria : [
          `Eligible education levels: ${formData.educationLevel.join(', ')}`,
          `Minimum score required: ${formData.minimumPercentage}% aggregate`
        ],

        // Helpdesk
        helpdeskEmail: formData.helpdeskEmail.trim() || undefined,
        helpdeskPhone: formData.helpdeskPhone.trim() || undefined
      };

      await onSave(payload);
    } catch (err: any) {
      alert(`Error saving scholarship: ${err?.message || 'Check inputs and try again'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepsList = [
    { num: 1, label: 'Scheme & Scope', icon: Building2 },
    { num: 2, label: 'Benefits & Disbursal', icon: DollarSign },
    { num: 3, label: 'Academic Rules', icon: GraduationCap },
    { num: 4, label: 'Demographics & Income', icon: Users },
    { num: 5, label: 'Timeline & Process', icon: Calendar },
    { num: 6, label: 'Documents & Helpdesk', icon: FileText }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A1A1A]/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
      <div className="relative w-full max-w-4xl bg-[#FCFAF7] rounded-xs shadow-2xl border border-[#E5E1DA] overflow-hidden my-6 max-h-[94vh] flex flex-col animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-[#E5E1DA] bg-white flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-xs bg-[#1A1A1A] text-white">
                {editingScholarship ? 'Edit Scholarship' : 'New Scholarship Scheme'}
              </span>
              <span className="text-[10px] font-mono text-[#8C867E]">
                Step {step} of 6: {stepsList[step - 1].label}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1A1A1A]">
              {editingScholarship ? `Edit: ${formData.name || 'Scholarship Scheme'}` : 'Register New Scholarship Scheme (All Minor Details)'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xs text-[#8C867E] hover:text-[#1A1A1A] hover:bg-[#F2EFE9] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper Navigation Tabs */}
        <div className="bg-[#F8F5F0] border-b border-[#E5E1DA] px-4 py-2 overflow-x-auto">
          <div className="flex items-center gap-1 sm:gap-2 min-w-max">
            {stepsList.map(s => {
              const Icon = s.icon;
              const isActive = step === s.num;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setStep(s.num)}
                  className={`px-3 py-1.5 rounded-xs text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-[#1A1A1A] text-white shadow-xs'
                      : 'bg-white text-[#5C5751] border border-[#E5E1DA] hover:bg-[#F2EFE9]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{s.num}. {s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 p-6 sm:p-8 space-y-6 text-xs text-[#2D2A26]">
          {/* STEP 1: SCHEME & PROVIDER */}
          {step === 1 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="border-b border-[#E5E1DA] pb-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#1A1A1A]" />
                  Section 1: Scheme Identification & Administrative Scope
                </h4>
                <p className="text-[11px] text-[#8C867E] mt-0.5">
                  Enter official naming, providing body, reference identifier, classification, and session details.
                </p>
              </div>

              <div>
                <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                  Official Scholarship Title <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Central Sector Scheme of Scholarships for College and University Students"
                  className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-sm focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Sponsoring Agency / Provider <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.provider}
                    onChange={e => setFormData({ ...formData, provider: e.target.value })}
                    placeholder="e.g., Ministry of Education, Government of India / Reliance Foundation"
                    className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Official Scheme Ref Code / NSP ID
                  </label>
                  <input
                    type="text"
                    value={formData.schemeCode}
                    onChange={e => setFormData({ ...formData, schemeCode: e.target.value })}
                    placeholder="e.g., NSP-2026-CSSS, CSR-REL-09"
                    className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs font-mono focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Scheme Classification
                  </label>
                  <select
                    value={formData.type}
                    onChange={e => setFormData({ ...formData, type: e.target.value as any })}
                    className="w-full px-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A]"
                  >
                    <option value="Government">Government (Central/State)</option>
                    <option value="Private">Private Corporate / CSR</option>
                    <option value="Trust">Non-Profit Trust / Foundation</option>
                    <option value="Institutional">University / College Institutional</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Geographic Scope
                  </label>
                  <select
                    value={formData.scope}
                    onChange={e => setFormData({ ...formData, scope: e.target.value as any })}
                    className="w-full px-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A]"
                  >
                    <option value="National">National (All India)</option>
                    <option value="State">State Specific</option>
                    <option value="International">Study Abroad / Global</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Academic Session
                  </label>
                  <input
                    type="text"
                    value={formData.academicSession}
                    onChange={e => setFormData({ ...formData, academicSession: e.target.value })}
                    placeholder="e.g., 2026-2027"
                    className="w-full px-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Publication Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={e => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full px-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs font-bold focus:outline-none focus:border-[#1A1A1A]"
                  >
                    <option value="Active">Active (Visible to Students)</option>
                    <option value="Inactive">Inactive (Hidden)</option>
                    <option value="Draft">Draft (Internal Review)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                  Card Highlight Badge (Optional)
                </label>
                <div className="flex flex-wrap gap-2">
                  {['', 'Highly Matched', 'Deadline Soon', 'Government', 'Private', 'New', 'Highest Award'].map(b => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setFormData({ ...formData, badge: b })}
                      className={`px-3 py-1.5 rounded-xs border text-[11px] font-bold transition-all ${
                        formData.badge === b
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-white text-[#5C5751] border-[#E5E1DA] hover:bg-[#F2EFE9]'
                      }`}
                    >
                      {b === '' ? 'None' : b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                  Scheme Overview & Detailed Description <span className="text-rose-600">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Provide comprehensive background details, intent of the scheme, target beneficiaries, and overall guidelines..."
                  className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A] leading-relaxed"
                />
              </div>
            </div>
          )}

          {/* STEP 2: BENEFITS & DISBURSAL */}
          {step === 2 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="border-b border-[#E5E1DA] pb-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-[#1A1A1A]" />
                  Section 2: Financial Benefits, Disbursal Cadence & Quota
                </h4>
                <p className="text-[11px] text-[#8C867E] mt-0.5">
                  Specify exact grant amounts, numeric sorting valuation, payment mechanism (DBT), and available beneficiary slots.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Formatted Award Display Text <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.awardAmount}
                    onChange={e => setFormData({ ...formData, awardAmount: e.target.value })}
                    placeholder="e.g., ₹50,000 / year or ₹12,000 / month or Full Tuition Fee"
                    className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-sm font-serif font-bold focus:outline-none focus:border-[#1A1A1A]"
                  />
                  <span className="text-[10px] text-[#8C867E] block mt-1">This text is shown prominently on cards and details.</span>
                </div>

                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Numeric Value in INR (For Sorting & Matching) <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={formData.awardAmountNumeric}
                    onChange={e => setFormData({ ...formData, awardAmountNumeric: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-sm font-mono focus:outline-none focus:border-[#1A1A1A]"
                  />
                  <span className="text-[10px] text-[#8C867E] block mt-1">Used for sorting by highest grant and financial statistics.</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Disbursal Cadence / Frequency
                  </label>
                  <select
                    value={formData.disbursalType}
                    onChange={e => setFormData({ ...formData, disbursalType: e.target.value as any })}
                    className="w-full px-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A]"
                  >
                    <option value="Annual Grant">Annual Grant (Once per academic year)</option>
                    <option value="Monthly Stipend">Monthly Stipend (Paid monthly)</option>
                    <option value="Per-Semester">Per-Semester Installment</option>
                    <option value="One-Time Payment">One-Time Incentive Payment</option>
                    <option value="Full Tuition Waiver">Full Tuition & Hostel Fee Waiver</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Payment Route / Mode
                  </label>
                  <select
                    value={formData.disbursalMethod}
                    onChange={e => setFormData({ ...formData, disbursalMethod: e.target.value as any })}
                    className="w-full px-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A]"
                  >
                    <option value="Direct Benefit Transfer (DBT)">Direct Benefit Transfer (DBT) via Aadhaar-linked Bank A/C</option>
                    <option value="Direct Bank Credit">Direct Bank Credit (NEFT / RTGS)</option>
                    <option value="College Fee Adjustment">College / University Fee Adjustment Voucher</option>
                    <option value="Cheque / DD">Official Demand Draft / Cheque</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                  Beneficiary Quota / Total Slots
                </label>
                <input
                  type="text"
                  value={formData.totalSlots}
                  onChange={e => setFormData({ ...formData, totalSlots: e.target.value })}
                  placeholder="e.g., 82,000 awards across India (41,000 for boys, 41,000 for girls) or 5,000 state quota"
                  className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A]"
                />
                <span className="text-[10px] text-[#8C867E] block mt-1">Leave empty for merit-ranking based open quota.</span>
              </div>
            </div>
          )}

          {/* STEP 3: ACADEMIC RULES */}
          {step === 3 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="border-b border-[#E5E1DA] pb-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#1A1A1A]" />
                  Section 3: Academic Qualifications & Discipline Criteria
                </h4>
                <p className="text-[11px] text-[#8C867E] mt-0.5">
                  Define which education levels, disciplines/courses, cut-off percentages, and admission years qualify.
                </p>
              </div>

              {/* Education Levels */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A]">
                    Target Education Levels <span className="text-rose-600">*</span>
                  </label>
                  <div className="space-x-2 text-[10px]">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, educationLevel: [...ALL_EDUCATION_LEVELS] })}
                      className="text-[#1A1A1A] font-bold hover:underline"
                    >
                      Select All
                    </button>
                    <span className="text-[#8C867E]">•</span>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, educationLevel: ['Undergraduate', 'Postgraduate'] })}
                      className="text-[#1A1A1A] font-bold hover:underline"
                    >
                      Higher Ed Only (UG & PG)
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {ALL_EDUCATION_LEVELS.map(lvl => {
                    const isSelected = formData.educationLevel.includes(lvl);
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => toggleEducationLevel(lvl)}
                        className={`p-3 rounded-xs border text-left flex items-center justify-between transition-all ${
                          isSelected
                            ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] font-bold'
                            : 'bg-white text-[#5C5751] border-[#E5E1DA] hover:bg-[#F2EFE9]'
                        }`}
                      >
                        <span className="text-xs">{lvl}</span>
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Eligible Courses / Streams */}
              <div className="p-4 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A]">
                    Eligible Academic Streams / Disciplines
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, isAllCourses: true, eligibleCourses: ['All'] })}
                      className={`px-3 py-1 rounded-xs border text-[10px] font-bold transition-all ${
                        formData.isAllCourses
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-white text-[#5C5751] border-[#E5E1DA]'
                      }`}
                    >
                      All Disciplines (Open)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, isAllCourses: false, eligibleCourses: formData.eligibleCourses.filter(c => c !== 'All') })}
                      className={`px-3 py-1 rounded-xs border text-[10px] font-bold transition-all ${
                        !formData.isAllCourses
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-white text-[#5C5751] border-[#E5E1DA]'
                      }`}
                    >
                      Specific Streams Only
                    </button>
                  </div>
                </div>

                {!formData.isAllCourses && (
                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {COMMON_DISCIPLINES.map(stream => {
                        const isAdded = formData.eligibleCourses.includes(stream);
                        return (
                          <button
                            key={stream}
                            type="button"
                            onClick={() => isAdded ? removeCourse(stream) : addCourse(stream)}
                            className={`px-2.5 py-1 rounded-xs text-[11px] font-medium border transition-all ${
                              isAdded
                                ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                                : 'bg-white text-[#5C5751] border-[#E5E1DA] hover:bg-[#F2EFE9]'
                            }`}
                          >
                            {isAdded ? `✓ ${stream}` : `+ ${stream}`}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={customCourse}
                        onChange={e => setCustomCourse(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addCourse(customCourse); } }}
                        placeholder="Add custom stream / course (e.g. B.Tech Computer Science, B.Sc Nursing)..."
                        className="flex-1 px-3 py-2 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A]"
                      />
                      <button
                        type="button"
                        onClick={() => addCourse(customCourse)}
                        className="px-3.5 py-2 rounded-xs bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider"
                      >
                        Add
                      </button>
                    </div>

                    {formData.eligibleCourses.length > 0 && !formData.isAllCourses && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="text-[10px] font-bold text-[#8C867E] uppercase block w-full">Currently Selected:</span>
                        {formData.eligibleCourses.map(crs => (
                          <span key={crs} className="px-2.5 py-1 rounded-xs bg-white border border-[#E5E1DA] text-[11px] font-bold flex items-center gap-1.5">
                            <span>{crs}</span>
                            <button
                              type="button"
                              onClick={() => removeCourse(crs)}
                              className="text-[#8C867E] hover:text-[#991B1B]"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Minimum Percentage & Year of Study */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Minimum Academic Cutoff (%) <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    required
                    value={formData.minimumPercentage}
                    onChange={e => setFormData({ ...formData, minimumPercentage: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-sm font-bold focus:outline-none focus:border-[#1A1A1A]"
                  />
                  <span className="text-[10px] text-[#8C867E] block mt-1">Minimum aggregate in previous qualifying examination.</span>
                </div>

                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Year of Study Restriction
                  </label>
                  <select
                    value={formData.currentYearOfStudy}
                    onChange={e => setFormData({ ...formData, currentYearOfStudy: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A]"
                  >
                    <option value="Any Year">Any Year of Study</option>
                    <option value="1st Year / Fresh Admission Only">1st Year / Fresh Admission Only</option>
                    <option value="2nd Year">2nd Year Only</option>
                    <option value="3rd Year">3rd Year Only</option>
                    <option value="Final Year Only">Final Year Only</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Passing Year Criteria (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.passingYearRestriction}
                    onChange={e => setFormData({ ...formData, passingYearRestriction: e.target.value })}
                    placeholder="e.g., Passed Class 12 in 2025 or 2026"
                    className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
              </div>

              {/* Institution Type */}
              <div>
                <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                  Eligible Educational Institution Type
                </label>
                <select
                  value={formData.institutionType}
                  onChange={e => setFormData({ ...formData, institutionType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A]"
                >
                  <option value="All Accredited Institutions">All Accredited / Recognized Institutions (Govt, Aided, Private)</option>
                  <option value="Government & Government-Aided Colleges Only">Government & Government-Aided Colleges / Universities Only</option>
                  <option value="UGC / AICTE Approved Universities & Colleges">UGC / AICTE / National Board Approved Institutions</option>
                  <option value="Premier Institutions (IIT / NIT / IIM / AIIMS / Central Univ)">Premier Institutes (IIT, NIT, IIM, AIIMS, Central Universities)</option>
                  <option value="State Public Universities">State Public Universities & Affiliated Colleges</option>
                </select>
              </div>
            </div>
          )}

          {/* STEP 4: SOCIO-ECONOMIC & DEMOGRAPHICS */}
          {step === 4 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="border-b border-[#E5E1DA] pb-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#1A1A1A]" />
                  Section 4: Socio-Economic, Domicile & Affirmative Action Quotas
                </h4>
                <p className="text-[11px] text-[#8C867E] mt-0.5">
                  Configure income limits, mandatory certificates, reserved social categories, state/domicile, and minority/disability quotas.
                </p>
              </div>

              {/* Family Income & Certificate Requirement */}
              <div className="p-4 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A]">
                    Annual Family Income Limit
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, hasIncomeCap: false })}
                      className={`px-3 py-1 rounded-xs border text-[10px] font-bold transition-all ${
                        !formData.hasIncomeCap
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-white text-[#5C5751] border-[#E5E1DA]'
                      }`}
                    >
                      No Income Cap (Open Merit)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, hasIncomeCap: true })}
                      className={`px-3 py-1 rounded-xs border text-[10px] font-bold transition-all ${
                        formData.hasIncomeCap
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-white text-[#5C5751] border-[#E5E1DA]'
                      }`}
                    >
                      Income Ceiling Enforced
                    </button>
                  </div>
                </div>

                {formData.hasIncomeCap && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                        Maximum Family Income (₹ / annum) <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="number"
                        min={0}
                        step={10000}
                        value={formData.maximumFamilyIncome}
                        onChange={e => setFormData({ ...formData, maximumFamilyIncome: Number(e.target.value) })}
                        className="w-full px-3.5 py-2 rounded-xs border border-[#E5E1DA] bg-white text-sm font-serif font-bold focus:outline-none focus:border-[#1A1A1A]"
                      />
                      <span className="text-[10px] text-[#8C867E] block mt-1">
                        Current threshold: ₹{formData.maximumFamilyIncome.toLocaleString()} / year
                      </span>
                    </div>

                    <div className="flex items-center pt-5">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.incomeCertificateMandatory}
                          onChange={e => setFormData({ ...formData, incomeCertificateMandatory: e.target.checked })}
                          className="w-4 h-4 rounded-xs border-[#E5E1DA] accent-[#1A1A1A]"
                        />
                        <span className="text-xs font-bold text-[#1A1A1A]">
                          Competent Revenue Authority Income Certificate Mandatory
                        </span>
                      </label>
                    </div>
                  </div>
                )}
              </div>

              {/* Social Categories */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A]">
                    Eligible Social Reservation Categories
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, isAllCategories: true, eligibleCategories: [...ALL_SOCIAL_CATEGORIES] })}
                      className={`px-2.5 py-0.5 rounded-xs text-[10px] font-bold border transition-all ${
                        formData.isAllCategories
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-white text-[#5C5751] border-[#E5E1DA]'
                      }`}
                    >
                      All Categories
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, isAllCategories: false })}
                      className={`px-2.5 py-0.5 rounded-xs text-[10px] font-bold border transition-all ${
                        !formData.isAllCategories
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-white text-[#5C5751] border-[#E5E1DA]'
                      }`}
                    >
                      Designated Only
                    </button>
                  </div>
                </div>

                {!formData.isAllCategories && (
                  <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                    {ALL_SOCIAL_CATEGORIES.map(cat => {
                      const isSelected = formData.eligibleCategories.includes(cat);
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => toggleCategory(cat)}
                          className={`p-2.5 rounded-xs border text-center font-bold text-xs transition-all ${
                            isSelected
                              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                              : 'bg-white text-[#5C5751] border-[#E5E1DA] hover:bg-[#F2EFE9]'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Geographic Residency & Domicile */}
              <div className="p-4 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A]">
                    Geographic Residency & State Domicile
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, isAllStates: true, eligibleStates: ['All'], domicileRequirements: ['All'] })}
                      className={`px-3 py-1 rounded-xs border text-[10px] font-bold transition-all ${
                        formData.isAllStates
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-white text-[#5C5751] border-[#E5E1DA]'
                      }`}
                    >
                      All India (All States & UTs)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, isAllStates: false, eligibleStates: formData.eligibleStates.filter(s => s !== 'All') })}
                      className={`px-3 py-1 rounded-xs border text-[10px] font-bold transition-all ${
                        !formData.isAllStates
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-white text-[#5C5751] border-[#E5E1DA]'
                      }`}
                    >
                      Restricted to Specific States
                    </button>
                  </div>
                </div>

                {!formData.isAllStates && (
                  <div className="space-y-2 pt-2">
                    <input
                      type="text"
                      value={stateSearch}
                      onChange={e => setStateSearch(e.target.value)}
                      placeholder="Filter Indian states..."
                      className="w-full px-3 py-1.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A]"
                    />

                    <div className="max-h-36 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-1.5 p-2 bg-white rounded-xs border border-[#E5E1DA]">
                      {ALL_INDIAN_STATES.filter(st => st.toLowerCase().includes(stateSearch.toLowerCase())).map(st => {
                        const isSelected = formData.eligibleStates.includes(st);
                        return (
                          <button
                            key={st}
                            type="button"
                            onClick={() => toggleState(st)}
                            className={`p-1.5 text-left rounded-xs text-[11px] font-medium border flex items-center justify-between ${
                              isSelected
                                ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                                : 'bg-[#FCFAF7] text-[#2D2A26] border-[#E5E1DA] hover:bg-[#F2EFE9]'
                            }`}
                          >
                            <span className="truncate">{st}</span>
                            {isSelected && <Check className="w-3 h-3 shrink-0 ml-1" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Gender Eligibility */}
              <div>
                <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                  Gender Eligibility Requirement
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { val: 'All', label: 'Open to All Genders' },
                    { val: 'Female', label: 'Female Candidates Only' },
                    { val: 'Male', label: 'Male Candidates Only' },
                    { val: 'Other', label: 'Transgender / Other Only' }
                  ].map(g => (
                    <button
                      key={g.val}
                      type="button"
                      onClick={() => setFormData({ ...formData, eligibleGender: g.val as any })}
                      className={`p-2.5 rounded-xs border text-center font-bold text-xs transition-all ${
                        formData.eligibleGender === g.val
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-white text-[#5C5751] border-[#E5E1DA] hover:bg-[#F2EFE9]'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Special Affirmative Action & Quota Cards */}
              <div className="space-y-2 pt-2">
                <span className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block">
                  Affirmative Action, Priority Quotas & Circumstances
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="p-3 rounded-xs border border-[#E5E1DA] bg-white flex items-start gap-3 cursor-pointer hover:border-[#1A1A1A] transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.requiresMinority}
                      onChange={e => setFormData({ ...formData, requiresMinority: e.target.checked })}
                      className="w-4 h-4 mt-0.5 rounded-xs accent-[#1A1A1A]"
                    />
                    <div>
                      <span className="font-bold text-xs text-[#1A1A1A] block">Notified Religious Minorities</span>
                      <span className="text-[11px] text-[#8C867E]">
                        Reserved for Muslims, Christians, Sikhs, Buddhists, Jains, and Parsis.
                      </span>
                    </div>
                  </label>

                  <label className="p-3 rounded-xs border border-[#E5E1DA] bg-white flex items-start gap-3 cursor-pointer hover:border-[#1A1A1A] transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.requiresDisability}
                      onChange={e => setFormData({ ...formData, requiresDisability: e.target.checked })}
                      className="w-4 h-4 mt-0.5 rounded-xs accent-[#1A1A1A]"
                    />
                    <div>
                      <span className="font-bold text-xs text-[#1A1A1A] block">Persons with Disabilities (PwD)</span>
                      <span className="text-[11px] text-[#8C867E]">
                        Reserved for students with 40%+ verified benchmark disability.
                      </span>
                    </div>
                  </label>

                  <label className="p-3 rounded-xs border border-[#E5E1DA] bg-white flex items-start gap-3 cursor-pointer hover:border-[#1A1A1A] transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.requiresSingleParent}
                      onChange={e => setFormData({ ...formData, requiresSingleParent: e.target.checked })}
                      className="w-4 h-4 mt-0.5 rounded-xs accent-[#1A1A1A]"
                    />
                    <div>
                      <span className="font-bold text-xs text-[#1A1A1A] block">Single Parent / Orphan Students</span>
                      <span className="text-[11px] text-[#8C867E]">
                        Assistance dedicated to children of single parents, widows, or orphans.
                      </span>
                    </div>
                  </label>

                  <label className="p-3 rounded-xs border border-[#E5E1DA] bg-white flex items-start gap-3 cursor-pointer hover:border-[#1A1A1A] transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.requiresFirstGen}
                      onChange={e => setFormData({ ...formData, requiresFirstGen: e.target.checked })}
                      className="w-4 h-4 mt-0.5 rounded-xs accent-[#1A1A1A]"
                    />
                    <div>
                      <span className="font-bold text-xs text-[#1A1A1A] block">First-Generation College Student</span>
                      <span className="text-[11px] text-[#8C867E]">
                        Special consideration for the first member of the family attending university.
                      </span>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: TIMELINE & PROCESS */}
          {step === 5 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="border-b border-[#E5E1DA] pb-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#1A1A1A]" />
                  Section 5: Application Timeline, Official Portal & Selection Methodology
                </h4>
                <p className="text-[11px] text-[#8C867E] mt-0.5">
                  Configure active application dates, official portal URL, evaluation criteria, renewal conditions, and disqualifiers.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Application Opening Date
                  </label>
                  <input
                    type="date"
                    value={formData.applicationStartDate}
                    onChange={e => setFormData({ ...formData, applicationStartDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs font-mono focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Application Closing Deadline <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.applicationDeadline}
                    onChange={e => setFormData({ ...formData, applicationDeadline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs font-mono font-bold focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                  Official Application Portal URL <span className="text-rose-600">*</span>
                </label>
                <input
                  type="url"
                  required
                  value={formData.applicationUrl}
                  onChange={e => setFormData({ ...formData, applicationUrl: e.target.value })}
                  placeholder="https://scholarships.gov.in"
                  className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs font-mono focus:outline-none focus:border-[#1A1A1A]"
                />
                <span className="text-[10px] text-[#8C867E] block mt-1">
                  Students clicking "Apply Now" will be routed directly to this verified portal.
                </span>
              </div>

              <div>
                <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                  Selection & Evaluation Methodology
                </label>
                <textarea
                  rows={3}
                  value={formData.selectionProcess}
                  onChange={e => setFormData({ ...formData, selectionProcess: e.target.value })}
                  placeholder="Describe screening, merit ranking formula, state quota allocation, nodal officer verification, and interview stages (if any)..."
                  className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A] leading-relaxed"
                />
              </div>

              <div>
                <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                  Renewal & Annual Retention Requirements
                </label>
                <textarea
                  rows={2}
                  value={formData.renewalConditions}
                  onChange={e => setFormData({ ...formData, renewalConditions: e.target.value })}
                  placeholder="e.g., Maintain minimum 60% aggregate in university exams and 75% attendance without backlogs for subsequent renewals..."
                  className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A] leading-relaxed"
                />
              </div>

              <div>
                <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                  Terms, Conditions & Ineligibility Clauses
                </label>
                <textarea
                  rows={2}
                  value={formData.termsAndConditions}
                  onChange={e => setFormData({ ...formData, termsAndConditions: e.target.value })}
                  placeholder="e.g., Cannot be availed concurrently with other Central Government scholarships; false declarations will result in recovery and debarment..."
                  className="w-full px-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A] leading-relaxed"
                />
              </div>
            </div>
          )}

          {/* STEP 6: DOCUMENTATION & HELPDESK */}
          {step === 6 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="border-b border-[#E5E1DA] pb-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#1A1A1A]" />
                  Section 6: Mandatory Documentation Checklist & Helpdesk Support
                </h4>
                <p className="text-[11px] text-[#8C867E] mt-0.5">
                  Build the verification document checklist, bulleted regulatory criteria, and student support contact channels.
                </p>
              </div>

              {/* Document Checklist Builder */}
              <div className="p-4 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A]">
                    Mandatory Application Documentation Checklist ({formData.requiredDocuments.length})
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] text-[#8C867E] block font-bold uppercase">1-Click Quick Add Presets:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_DOCUMENTS.map(doc => {
                      const isAdded = formData.requiredDocuments.includes(doc);
                      return (
                        <button
                          key={doc}
                          type="button"
                          onClick={() => isAdded ? removeDocument(doc) : addDocument(doc)}
                          className={`px-2.5 py-1 rounded-xs text-[11px] font-medium border transition-all ${
                            isAdded
                              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                              : 'bg-white text-[#5C5751] border-[#E5E1DA] hover:bg-[#F2EFE9]'
                          }`}
                        >
                          {isAdded ? `✓ ${doc}` : `+ ${doc}`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="text"
                    value={customDoc}
                    onChange={e => setCustomDoc(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addDocument(customDoc); } }}
                    placeholder="Add custom required document title..."
                    className="flex-1 px-3 py-2 rounded-xs border border-[#E5E1DA] bg-white text-xs focus:outline-none focus:border-[#1A1A1A]"
                  />
                  <button
                    type="button"
                    onClick={() => addDocument(customDoc)}
                    className="px-4 py-2 rounded-xs bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider"
                  >
                    Add Document
                  </button>
                </div>

                {/* Currently Configured Documents */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-[10px] font-bold text-[#8C867E] uppercase block">Current Active Checklist:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {formData.requiredDocuments.map(doc => (
                      <div
                        key={doc}
                        className="p-2.5 rounded-xs bg-white border border-[#E5E1DA] flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="font-medium text-[#1A1A1A]">{doc}</span>
                        <button
                          type="button"
                          onClick={() => removeDocument(doc)}
                          className="text-[#8C867E] hover:text-[#991B1B] p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Regulatory Criteria Bullet Points */}
              <div className="p-4 rounded-xs bg-white border border-[#E5E1DA] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A]">
                    Official Regulatory Criteria Bullet Points ({formData.eligibilityCriteria.length})
                  </span>
                  <button
                    type="button"
                    onClick={handleAutoGenerateCriteria}
                    className="px-2.5 py-1 rounded-xs bg-[#F8F5F0] hover:bg-[#F2EFE9] border border-[#E5E1DA] text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3 text-[#B45309]" />
                    <span>Auto-Generate from Form Data</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={customCriterion}
                    onChange={e => setCustomCriterion(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addCriterion(customCriterion); } }}
                    placeholder="Enter custom eligibility requirement point..."
                    className="flex-1 px-3 py-2 rounded-xs border border-[#E5E1DA] bg-[#FCFAF7] text-xs focus:outline-none focus:border-[#1A1A1A] focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => addCriterion(customCriterion)}
                    className="px-4 py-2 rounded-xs bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider"
                  >
                    Add Point
                  </button>
                </div>

                <div className="space-y-1.5 pt-1">
                  {formData.eligibilityCriteria.map((crit, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xs bg-[#FCFAF7] border border-[#E5E1DA] flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-start gap-2">
                        <span className="font-bold text-[#1A1A1A] mt-0.5">•</span>
                        <span className="text-[#2D2A26]">{crit}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeCriterion(crit)}
                        className="text-[#8C867E] hover:text-[#991B1B] p-1 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Helpdesk Contacts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Official Helpdesk Support Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8C867E] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={formData.helpdeskEmail}
                      onChange={e => setFormData({ ...formData, helpdeskEmail: e.target.value })}
                      placeholder="helpdesk@scholarfind.gov.in"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs font-mono focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] block mb-1">
                    Official Helpline Telephone / Toll-Free
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#8C867E] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={formData.helpdeskPhone}
                      onChange={e => setFormData({ ...formData, helpdeskPhone: e.target.value })}
                      placeholder="0120-6619540 or 1800-11-2001"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-xs font-mono focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Form Navigation Controls in Body for Convenience */}
          <div className="pt-4 border-t border-[#E5E1DA] flex items-center justify-between gap-3">
            <div>
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-4 py-2 rounded-xs border border-[#E5E1DA] bg-white hover:bg-[#F2EFE9] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous: {stepsList[step - 2].label}</span>
                </button>
              ) : (
                <span className="text-[10px] text-[#8C867E]">Step 1 of 6</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {step < 6 && (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="px-4 py-2 rounded-xs bg-[#F8F5F0] hover:bg-[#F2EFE9] border border-[#E5E1DA] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                >
                  <span>Next: {stepsList[step].label}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-xs transition-colors disabled:opacity-50"
              >
                <Check className="w-4 h-4" />
                <span>{isSubmitting ? 'Saving...' : editingScholarship ? 'Update Scholarship' : 'Save Scholarship Scheme'}</span>
              </button>
            </div>
          </div>
        </form>

        {/* Modal Sticky Footer */}
        <div className="p-4 border-t border-[#E5E1DA] bg-[#F8F5F0] flex items-center justify-between gap-3 text-xs">
          <div className="text-[11px] text-[#8C867E]">
            All fields will be stored in database and evaluated by the automated eligibility matching engine.
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xs border border-[#E5E1DA] bg-white hover:bg-[#F2EFE9] text-[#5C5751] font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
