import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { StudentProfile, EducationLevel, SocialCategory, Gender } from '../types';
import {
  User,
  GraduationCap,
  IndianRupee,
  MapPin,
  HelpCircle,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Info
} from 'lucide-react';

// Form validation schema using Zod
const studentFormSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full legal name (at least 2 characters)'),
  dateOfBirth: z.string().refine((val) => {
    if (!val) return false;
    const date = new Date(val);
    const now = new Date();
    const age = (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
    return age >= 12 && age <= 60;
  }, 'Please enter a valid date of birth (age between 12 and 60 years)'),
  gender: z.enum(['Male', 'Female', 'Other', 'Prefer not to say'] as const),
  email: z.string().email('Please enter a valid email address (e.g., student@example.com)'),
  phoneNumber: z.string().min(10, 'Please enter a valid 10-digit mobile number').regex(/^[0-9+ -]{10,15}$/, 'Invalid phone number format'),

  // Academic
  educationLevel: z.enum(['Class 10', 'Class 12', 'Diploma', 'Undergraduate', 'Postgraduate', 'PhD'] as const),
  course: z.string().min(2, 'Please specify your degree or course (e.g., Computer Science, Mechanical)'),
  specialization: z.string().optional(),
  percentage: z.number()
    .min(0, 'Percentage cannot be negative')
    .max(100, 'Percentage cannot exceed 100%'),
  passingYear: z.number()
    .min(2015, 'Passing year must be 2015 or later')
    .max(2032, 'Please enter a realistic passing year'),
  college: z.string().min(2, 'Please enter your school, college, or university name'),
  currentYearOfStudy: z.string().min(1, 'Please select your current year of study'),

  // Financial
  familyIncome: z.number()
    .min(0, 'Please enter a valid annual family income.'),
  incomeCertificateAvailable: z.boolean(),

  // Category and Location
  state: z.string().min(2, 'Please select your current residing state'),
  district: z.string().min(2, 'Please enter your district name'),
  domicileState: z.string().min(2, 'Please select your permanent domicile state'),
  socialCategory: z.enum(['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'] as const),
  minorityStatus: z.boolean(),

  // Additional Information
  disabilityStatus: z.boolean(),
  firstGenerationStudent: z.boolean(),
  orphanStatus: z.boolean(),
  singleParentHousehold: z.boolean()
});

type FormValues = z.infer<typeof studentFormSchema>;

interface MultiStepFormProps {
  initialData?: Partial<StudentProfile>;
  onSubmit: (data: StudentProfile) => void;
  onCancel?: () => void;
}

const INDIAN_STATES = [
  'All India / Central',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi (NCR)',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal'
];

export const MultiStepForm: React.FC<MultiStepFormProps> = ({ initialData, onSubmit, onCancel }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    watch,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(studentFormSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: initialData?.fullName || '',
      dateOfBirth: initialData?.dateOfBirth || '2004-05-15',
      gender: initialData?.gender || 'Male',
      email: initialData?.email || '',
      phoneNumber: initialData?.phoneNumber || '',
      educationLevel: initialData?.educationLevel || 'Undergraduate',
      course: initialData?.course || 'Computer Science',
      specialization: initialData?.specialization || 'Software Engineering',
      percentage: initialData?.percentage ?? 82,
      passingYear: initialData?.passingYear || 2026,
      college: initialData?.college || 'National Institute of Technology',
      currentYearOfStudy: initialData?.currentYearOfStudy || '3rd Year',
      familyIncome: initialData?.familyIncome ?? 350000,
      incomeCertificateAvailable: initialData?.incomeCertificateAvailable ?? true,
      state: initialData?.state || 'Maharashtra',
      district: initialData?.district || 'Pune',
      domicileState: initialData?.domicileState || 'Maharashtra',
      socialCategory: initialData?.socialCategory || 'General',
      minorityStatus: initialData?.minorityStatus ?? false,
      disabilityStatus: initialData?.disabilityStatus ?? false,
      firstGenerationStudent: initialData?.firstGenerationStudent ?? false,
      orphanStatus: initialData?.orphanStatus ?? false,
      singleParentHousehold: initialData?.singleParentHousehold ?? false
    }
  });

  const steps = [
    { num: 1, label: 'Personal', icon: User, desc: 'Identity & Contacts' },
    { num: 2, label: 'Academic', icon: GraduationCap, desc: 'Course & Marks' },
    { num: 3, label: 'Financial', icon: IndianRupee, desc: 'Annual Income' },
    { num: 4, label: 'Demographics', icon: MapPin, desc: 'Category & State' },
    { num: 5, label: 'Special Criteria', icon: HelpCircle, desc: 'Quota & Specifics' }
  ];

  // Validate fields relevant to the current step before advancing
  const handleNext = async () => {
    let fieldsToValidate: (keyof FormValues)[] = [];

    if (currentStep === 1) {
      fieldsToValidate = ['fullName', 'dateOfBirth', 'gender', 'email', 'phoneNumber'];
    } else if (currentStep === 2) {
      fieldsToValidate = ['educationLevel', 'course', 'percentage', 'passingYear', 'college', 'currentYearOfStudy'];
    } else if (currentStep === 3) {
      fieldsToValidate = ['familyIncome', 'incomeCertificateAvailable'];
    } else if (currentStep === 4) {
      fieldsToValidate = ['state', 'district', 'domicileState', 'socialCategory'];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setCurrentStep(prev => Math.min(prev + 1, 5));
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const onFinalSubmit = (data: FormValues) => {
    onSubmit(data as StudentProfile);
  };

  const currentEducationLevel = watch('educationLevel');

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* Step Indicator Header in Editorial Design */}
      <div className="bg-white rounded-xs border border-[#E5E1DA] shadow-xs p-6 mb-8">
        <div className="flex items-center justify-between relative">
          {/* Track line behind steps */}
          <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-[1px] bg-[#E5E1DA] z-0" />
          <div
            className="absolute left-6 top-1/2 -translate-y-1/2 h-[2px] bg-[#1A1A1A] z-0 transition-all duration-300"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          />

          {steps.map((step) => {
            const isCompleted = step.num < currentStep;
            const isCurrent = step.num === currentStep;
            const Icon = step.icon;

            return (
              <div
                key={step.num}
                className="relative z-10 flex flex-col items-center cursor-pointer group"
                onClick={async () => {
                  if (step.num < currentStep) {
                    setCurrentStep(step.num);
                  } else if (step.num === currentStep + 1) {
                    handleNext();
                  }
                }}
              >
                <div
                  className={`w-10 h-10 rounded-xs flex items-center justify-center font-bold text-xs uppercase tracking-wider transition-all shadow-xs ${
                    isCompleted
                      ? 'bg-[#1A1A1A] text-white'
                      : isCurrent
                      ? 'bg-[#FCFAF7] text-[#1A1A1A] border-2 border-[#1A1A1A] font-extrabold'
                      : 'bg-white text-[#8C867E] border border-[#E5E1DA]'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                </div>
                <div className="text-center mt-2.5 hidden sm:block">
                  <p className={`text-[11px] font-bold uppercase tracking-wider ${isCurrent ? 'text-[#1A1A1A]' : 'text-[#8C867E]'}`}>
                    {step.label}
                  </p>
                  <p className="text-[10px] text-[#8C867E]">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Content Card */}
      <div className="bg-white rounded-xs border border-[#E5E1DA] shadow-xs p-6 sm:p-10">
        <form onSubmit={handleSubmit(onFinalSubmit)}>
          {/* STEP 1: PERSONAL INFORMATION */}
          {currentStep === 1 && (
            <div id="step-personal-info" className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-[#E5E1DA] pb-4 mb-6">
                <p className="text-[10px] uppercase font-bold tracking-widest text-[#B45309] mb-1">Step 1 of 5</p>
                <h2 className="text-2xl font-serif font-bold text-[#1A1A1A] flex items-center gap-2">
                  <User className="w-5 h-5 text-[#1A1A1A]" />
                  Personal Information
                </h2>
                <p className="text-xs text-[#5C5751] mt-1">
                  Basic identification details required by scholarship awarding bodies to verify student candidacy.
                </p>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Full Name (as per official documents) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Priya Sharma"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                    errors.fullName ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                  }`}
                  {...register('fullName')}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 mt-1 font-medium">{errors.fullName.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Date of Birth */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Date of Birth <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                      errors.dateOfBirth ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                    }`}
                    {...register('dateOfBirth')}
                  />
                  {errors.dateOfBirth && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.dateOfBirth.message}</p>
                  )}
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <select
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                      errors.gender ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                    }`}
                    {...register('gender')}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                  {errors.gender && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.gender.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="student@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                      errors.email ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                    }`}
                    {...register('email')}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.email.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Phone / Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. 9876543210"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                      errors.phoneNumber ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                    }`}
                    {...register('phoneNumber')}
                  />
                  {errors.phoneNumber && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.phoneNumber.message}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: ACADEMIC INFORMATION */}
          {currentStep === 2 && (
            <div id="step-academic-info" className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-indigo-600" />
                  Step 2: Academic Information
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Academic qualifications are the primary criteria for merit-based and branch-specific scholarships.
                </p>
              </div>

              {/* Education Level */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Current Education Level <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {(['Class 10', 'Class 12', 'Diploma', 'Undergraduate', 'Postgraduate', 'PhD'] as EducationLevel[]).map((level) => (
                    <label
                      key={level}
                      className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-medium cursor-pointer transition-all ${
                        currentEducationLevel === level
                          ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 font-semibold ring-2 ring-indigo-600/10'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        value={level}
                        className="text-indigo-600 focus:ring-indigo-500"
                        {...register('educationLevel')}
                      />
                      <span>{level}</span>
                    </label>
                  ))}
                </div>
                {errors.educationLevel && (
                  <p className="text-xs text-red-600 mt-1 font-medium">{errors.educationLevel.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Course / Stream */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Course / Degree Stream <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. B.Tech Computer Science, MBBS, B.Com"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                      errors.course ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                    }`}
                    {...register('course')}
                  />
                  {errors.course && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.course.message}</p>
                  )}
                </div>

                {/* Specialization */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Specialization (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. AI & ML, Robotics, Finance"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors"
                    {...register('specialization')}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Percentage / CGPA */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Percentage / Equivalent % <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.01"
                      placeholder="e.g. 82.5"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                        errors.percentage ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                      }`}
                      {...register('percentage', { valueAsNumber: true })}
                    />
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xs">%</span>
                  </div>
                  {errors.percentage && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.percentage.message}</p>
                  )}
                </div>

                {/* Current Year */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Current Year of Study <span className="text-red-500">*</span>
                  </label>
                  <select
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                      errors.currentYearOfStudy ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                    }`}
                    {...register('currentYearOfStudy')}
                  >
                    <option value="1st Year">1st Year (Freshman)</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year (Final)</option>
                    <option value="5th Year">5th Year (Dual Degree)</option>
                    <option value="Completed">Recently Completed</option>
                  </select>
                  {errors.currentYearOfStudy && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.currentYearOfStudy.message}</p>
                  )}
                </div>

                {/* Passing Year */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Expected Passing Year <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                      errors.passingYear ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                    }`}
                    {...register('passingYear', { valueAsNumber: true })}
                  />
                  {errors.passingYear && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.passingYear.message}</p>
                  )}
                </div>
              </div>

              {/* College / University */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  School / College / University Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. National Institute of Technology, Pune University"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                    errors.college ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                  }`}
                  {...register('college')}
                />
                {errors.college && (
                  <p className="text-xs text-red-600 mt-1 font-medium">{errors.college.message}</p>
                )}
              </div>
            </div>
          )}

          {/* STEP 3: FINANCIAL INFORMATION */}
          {currentStep === 3 && (
            <div id="step-financial-info" className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <IndianRupee className="w-5 h-5 text-indigo-600" />
                  Step 3: Financial Information
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Required to match income-capped scholarships (EWS, need-based, and government freeships).
                </p>
              </div>

              {/* Annual Family Income */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Annual Family Income (from all sources) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">₹</span>
                  <input
                    type="number"
                    step="1000"
                    placeholder="e.g. 350000"
                    className={`w-full pl-8 pr-4 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                      errors.familyIncome ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                    }`}
                    {...register('familyIncome', { valueAsNumber: true })}
                  />
                </div>
                {errors.familyIncome && (
                  <p className="text-xs text-red-600 mt-1 font-medium">{errors.familyIncome.message}</p>
                )}
                <p className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  Enter total household income before taxes. E.g. ₹3,50,000 for ₹3.5 Lakhs/year.
                </p>
              </div>

              {/* Income Certificate Available */}
              <div className="pt-3">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Do you have an Income Certificate issued by a competent authority? (Tahasildar / Revenue Dept) <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3 max-w-md">
                  <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 hover:border-slate-300 text-xs font-medium cursor-pointer">
                    <input
                      type="radio"
                      value="true"
                      checked={watch('incomeCertificateAvailable') === true}
                      onChange={() => setValue('incomeCertificateAvailable', true)}
                      className="text-indigo-600 focus:ring-indigo-500"
                    />
                    <span>Yes, certificate available</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 hover:border-slate-300 text-xs font-medium cursor-pointer">
                    <input
                      type="radio"
                      value="false"
                      checked={watch('incomeCertificateAvailable') === false}
                      onChange={() => setValue('incomeCertificateAvailable', false)}
                      className="text-indigo-600 focus:ring-indigo-500"
                    />
                    <span>No / In Process</span>
                  </label>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-blue-900 text-xs leading-relaxed">
                <p className="font-semibold mb-1">Privacy Guarantee</p>
                ScholarFind never asks for bank account credentials, tax returns, or passwords. Income is evaluated strictly server-side to check threshold compliance.
              </div>
            </div>
          )}

          {/* STEP 4: CATEGORY AND LOCATION */}
          {currentStep === 4 && (
            <div id="step-demographics-info" className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                  Step 4: Category and Location
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  State domicile and constitutional reservations are key factors for government and state trust scholarships.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* State */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Current Residing State <span className="text-red-500">*</span>
                  </label>
                  <select
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                      errors.state ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                    }`}
                    {...register('state')}
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.state && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.state.message}</p>
                  )}
                </div>

                {/* District */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    District <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Pune, Bengaluru Urban, Patna"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                      errors.district ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                    }`}
                    {...register('district')}
                  />
                  {errors.district && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.district.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Domicile State */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Permanent Domicile State <span className="text-red-500">*</span>
                  </label>
                  <select
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                      errors.domicileState ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                    }`}
                    {...register('domicileState')}
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.domicileState && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.domicileState.message}</p>
                  )}
                </div>

                {/* Social Category */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Social Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-colors ${
                      errors.socialCategory ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                    }`}
                    {...register('socialCategory')}
                  >
                    {(['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'] as SocialCategory[]).map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  {errors.socialCategory && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.socialCategory.message}</p>
                  )}
                </div>
              </div>

              {/* Minority Status */}
              <div className="pt-2">
                <label className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-slate-300 cursor-pointer transition-colors bg-white">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                    {...register('minorityStatus')}
                  />
                  <div>
                    <span className="text-xs font-semibold text-slate-900 block">
                      Belong to Notified Minority Community (MOMA)?
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Applicable for Muslim, Christian, Sikh, Buddhist, Jain, or Parsi students.
                    </span>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* STEP 5: ADDITIONAL INFORMATION */}
          {currentStep === 5 && (
            <div id="step-additional-info" className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-indigo-600" />
                  Step 5: Additional Information
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Check all that apply. Many high-value scholarships have special quotas for these specific backgrounds.
                </p>
              </div>

              <div className="space-y-3">
                {/* Disability Status */}
                <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-slate-300 cursor-pointer transition-colors bg-white">
                  <input
                    type="checkbox"
                    className="w-4 h-4 mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                    {...register('disabilityStatus')}
                  />
                  <div>
                    <span className="text-xs font-semibold text-slate-900 block">
                      Person with Disability (Divyangjan / PwD - 40%+ disability)?
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Unlocks central and state Divyangjan education fellowships and special equipment allowances.
                    </span>
                  </div>
                </label>

                {/* First Generation Learner */}
                <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-slate-300 cursor-pointer transition-colors bg-white">
                  <input
                    type="checkbox"
                    className="w-4 h-4 mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                    {...register('firstGenerationStudent')}
                  />
                  <div>
                    <span className="text-xs font-semibold text-slate-900 block">
                      First-Generation College Graduate in Family?
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Neither parent has completed a university/bachelor degree program.
                    </span>
                  </div>
                </label>

                {/* Single Parent Household */}
                <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-slate-300 cursor-pointer transition-colors bg-white">
                  <input
                    type="checkbox"
                    className="w-4 h-4 mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                    {...register('singleParentHousehold')}
                  />
                  <div>
                    <span className="text-xs font-semibold text-slate-900 block">
                      Raised by Single Parent / Single Earning Mother or Father?
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Eligible for crisis relief schemes such as Aditya Birla Foundation grants.
                    </span>
                  </div>
                </label>

                {/* Orphan Status */}
                <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-slate-300 cursor-pointer transition-colors bg-white">
                  <input
                    type="checkbox"
                    className="w-4 h-4 mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                    {...register('orphanStatus')}
                  />
                  <div>
                    <span className="text-xs font-semibold text-slate-900 block">
                      Orphan or Ward of the State?
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Qualifies for full-subsidy living grants and institutional fee waivers.
                    </span>
                  </div>
                </label>
              </div>

              {/* Ready to check notice */}
              <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-100 text-indigo-900 text-xs flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-indigo-600 shrink-0" />
                <div>
                  <p className="font-semibold">Ready for Real-Time Matching</p>
                  <p className="text-indigo-700 mt-0.5">
                    Clicking &quot;Check Eligibility&quot; will query the live scholarship database and calculate your match percentage.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls Footer */}
          <div className="mt-8 pt-5 border-t border-[#E5E1DA] flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                id="btn-form-prev"
                onClick={handlePrev}
                className="px-5 py-2.5 rounded-xs border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#F2EFE9] text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>
            ) : onCancel ? (
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2.5 text-[#8C867E] hover:text-[#1A1A1A] text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Cancel
              </button>
            ) : <div />}

            {currentStep < 5 ? (
              <button
                type="button"
                id="btn-form-next"
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-xs transition-colors"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                id="btn-form-submit"
                className="px-8 py-3 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-xs transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#FDE68A]" />
                <span>Check Eligibility</span>
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
