import type { StudentProfile, Scholarship, EligibilityResult } from '../types';

export class EligibilityEngine {
  /**
   * Matches a single scholarship against the student's profile
   */
  public evaluate(student: StudentProfile, scholarship: Scholarship): EligibilityResult {
    const reasons: string[] = [];
    const missingRequirements: string[] = [];
    let mandatoryPassed = true;

    let totalCriteriaPoints = 0;
    let earnedCriteriaPoints = 0;

    // 1. Education Level Check (MANDATORY)
    totalCriteriaPoints += 25;
    const studentLvl = student.educationLevel.toLowerCase();
    const hasMatchingLevel = scholarship.educationLevel.some(
      lvl => lvl.toLowerCase() === studentLvl || lvl.toLowerCase() === 'all'
    );

    if (hasMatchingLevel) {
      earnedCriteriaPoints += 25;
      reasons.push(`Student is in ${student.educationLevel}, matching the required education tier (${scholarship.educationLevel.join(', ')})`);
    } else {
      mandatoryPassed = false;
      missingRequirements.push(
        `Requires education level: ${scholarship.educationLevel.join(', ')} (Your level: ${student.educationLevel})`
      );
    }

    // 2. Minimum Percentage / Academic Criterion (MANDATORY)
    totalCriteriaPoints += 20;
    const studentScore = Number(student.percentage) || 0;
    const minReq = scholarship.minimumPercentage || 0;

    if (studentScore >= minReq) {
      earnedCriteriaPoints += 20;
      reasons.push(`Academic score of ${studentScore}% satisfies the minimum requirement of ${minReq}%`);
    } else {
      mandatoryPassed = false;
      missingRequirements.push(
        `Requires minimum academic score of ${minReq}% (Your score: ${studentScore}%)`
      );
    }

    // 3. Family Income Criterion (MANDATORY if specified)
    totalCriteriaPoints += 20;
    if (scholarship.maximumFamilyIncome !== null && scholarship.maximumFamilyIncome !== undefined) {
      const studentIncome = Number(student.familyIncome) || 0;
      if (studentIncome <= scholarship.maximumFamilyIncome) {
        earnedCriteriaPoints += 20;
        const formattedMax = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(scholarship.maximumFamilyIncome);
        const formattedStudent = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(studentIncome);
        reasons.push(`Annual family income (${formattedStudent}) is within the permissible limit of ${formattedMax}`);
      } else {
        mandatoryPassed = false;
        const formattedMax = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(scholarship.maximumFamilyIncome);
        const formattedStudent = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(studentIncome);
        missingRequirements.push(`Family income (${formattedStudent}) exceeds upper threshold of ${formattedMax}`);
      }
    } else {
      earnedCriteriaPoints += 20;
      reasons.push('Open merit assistance with no family income ceiling');
    }

    // 3b. Income Certificate Mandatory Check
    if (scholarship.incomeCertificateMandatory) {
      totalCriteriaPoints += 5;
      if (student.incomeCertificateAvailable) {
        earnedCriteriaPoints += 5;
        reasons.push('Mandatory government income certificate available on file');
      } else {
        missingRequirements.push('Competent authority income certificate is mandatory for this scheme');
        mandatoryPassed = false;
      }
    }

    // 4. Gender Restriction (MANDATORY)
    totalCriteriaPoints += 15;
    const schGender = scholarship.eligibleGender;
    if (schGender === 'All' || schGender.toLowerCase() === student.gender.toLowerCase()) {
      earnedCriteriaPoints += 15;
      if (schGender !== 'All') {
        reasons.push(`Gender requirement (${schGender}) matches your profile`);
      } else {
        reasons.push('Open to all genders');
      }
    } else {
      mandatoryPassed = false;
      missingRequirements.push(`Scholarship is restricted to ${schGender} candidates`);
    }

    // 5. Social Category (MANDATORY if not All)
    totalCriteriaPoints += 10;
    const catList = scholarship.eligibleCategories || [];
    const isAllCats = catList.length === 0 || catList.includes('All' as any);
    const catMatches = isAllCats || catList.some(c => c.toLowerCase() === student.socialCategory.toLowerCase());

    if (catMatches) {
      earnedCriteriaPoints += 10;
      if (!isAllCats) {
        reasons.push(`Social category (${student.socialCategory}) is eligible`);
      } else {
        reasons.push('Open to students of all social categories');
      }
    } else {
      mandatoryPassed = false;
      missingRequirements.push(`Restricted to categories: ${catList.join(', ')} (Your category: ${student.socialCategory})`);
    }

    // 6. State / Domicile Requirements (MANDATORY if restricted)
    totalCriteriaPoints += 10;
    const states = scholarship.eligibleStates || [];
    const isAllStates = states.length === 0 || states.includes('All');
    const stateMatches = isAllStates || states.some(
      s => s.toLowerCase() === student.state.toLowerCase() || s.toLowerCase() === student.domicileState.toLowerCase()
    );

    const domiciles = scholarship.domicileRequirements || [];
    const isAllDomiciles = domiciles.length === 0 || domiciles.includes('All');
    const domicileMatches = isAllDomiciles || domiciles.some(
      d => d.toLowerCase() === student.domicileState.toLowerCase()
    );

    if (stateMatches && domicileMatches) {
      earnedCriteriaPoints += 10;
      if (!isAllStates || !isAllDomiciles) {
        reasons.push(`Geographic residency and domicile criteria satisfied (${student.state} / ${student.domicileState})`);
      } else {
        reasons.push('Nationwide eligibility across all states and union territories');
      }
    } else {
      mandatoryPassed = false;
      const needed = !isAllStates ? states.join(', ') : domiciles.join(', ');
      missingRequirements.push(`Restricted to residents/domiciles of: ${needed} (Your state: ${student.state}, Domicile: ${student.domicileState})`);
    }

    // 7. Course & Stream Requirements (if specified and not 'All')
    if (scholarship.eligibleCourses && scholarship.eligibleCourses.length > 0 && !scholarship.eligibleCourses.includes('All')) {
      totalCriteriaPoints += 10;
      const studentCourseLower = (student.course || '').toLowerCase();
      const studentSpecLower = (student.specialization || '').toLowerCase();

      const courseMatches = scholarship.eligibleCourses.some(c => {
        const cLower = c.toLowerCase();
        return (
          studentCourseLower.includes(cLower) ||
          cLower.includes(studentCourseLower) ||
          studentSpecLower.includes(cLower) ||
          (cLower === 'engineering' && (studentCourseLower.includes('b.tech') || studentCourseLower.includes('b.e') || studentCourseLower.includes('eng'))) ||
          (cLower === 'computer science' && (studentCourseLower.includes('cs') || studentCourseLower.includes('it') || studentCourseLower.includes('computer') || studentSpecLower.includes('computer')))
        );
      });

      if (courseMatches) {
        earnedCriteriaPoints += 10;
        reasons.push(`Academic stream / course (${student.course}) aligns with eligible disciplines (${scholarship.eligibleCourses.join(', ')})`);
      } else {
        mandatoryPassed = false;
        missingRequirements.push(`Designated for courses in: ${scholarship.eligibleCourses.join(', ')} (Your course: ${student.course})`);
      }
    }

    // 8. Special Demographic / Circumstance checks
    if (scholarship.requiresDisability) {
      totalCriteriaPoints += 10;
      if (student.disabilityStatus) {
        earnedCriteriaPoints += 10;
        reasons.push('Person with Disability (Divyangjan) eligibility condition met');
      } else {
        mandatoryPassed = false;
        missingRequirements.push('Specifically designated for differently-abled students (disability status)');
      }
    }

    if (scholarship.requiresMinority) {
      totalCriteriaPoints += 10;
      if (student.minorityStatus) {
        earnedCriteriaPoints += 10;
        reasons.push('Notified minority community status requirement verified');
      } else {
        mandatoryPassed = false;
        missingRequirements.push('Reserved for notified minority community students');
      }
    }

    if (scholarship.requiresSingleParent) {
      totalCriteriaPoints += 10;
      if (student.singleParentHousehold || student.orphanStatus) {
        earnedCriteriaPoints += 10;
        reasons.push('Single-parent / orphan support criterion satisfied');
      } else {
        mandatoryPassed = false;
        missingRequirements.push('Assistance for single-parent household or orphaned students');
      }
    }

    if (scholarship.requiresFirstGen) {
      totalCriteriaPoints += 10;
      if (student.firstGenerationStudent) {
        earnedCriteriaPoints += 10;
        reasons.push('First-generation college learner quota satisfied');
      } else {
        mandatoryPassed = false;
        missingRequirements.push('Reserved for first-generation university students');
      }
    }

    let isDeadlineSoon = false;
    try {
      const deadlineDate = new Date(scholarship.applicationDeadline);
      const today = new Date();
      const diffTime = deadlineDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      isDeadlineSoon = diffDays > 0 && diffDays <= 45;
    } catch {
      isDeadlineSoon = false;
    }

    const rawScore = Math.round((earnedCriteriaPoints / Math.max(totalCriteriaPoints, 1)) * 100);
    const matchPercentage = mandatoryPassed ? Math.max(rawScore, 75) : Math.min(rawScore, 65);

    return {
      scholarship,
      eligible: mandatoryPassed,
      matchPercentage,
      reasons,
      missingRequirements,
      isDeadlineSoon
    };
  }

  /**
   * Matches student profile against all scholarships
   */
  public evaluateAll(student: StudentProfile, scholarships: Scholarship[]): {
    eligibleCount: number;
    eligibleResults: EligibilityResult[];
    ineligibleResults: EligibilityResult[];
    allResults: EligibilityResult[];
  } {
    const allResults = scholarships.map(sch => this.evaluate(student, sch));

    const eligibleResults = allResults
      .filter(r => r.eligible)
      .sort((a, b) => b.matchPercentage - a.matchPercentage || b.scholarship.awardAmountNumeric - a.scholarship.awardAmountNumeric);

    const ineligibleResults = allResults
      .filter(r => !r.eligible)
      .sort((a, b) => a.missingRequirements.length - b.missingRequirements.length);

    return {
      eligibleCount: eligibleResults.length,
      eligibleResults,
      ineligibleResults,
      allResults
    };
  }
}

export const eligibilityEngine = new EligibilityEngine();
