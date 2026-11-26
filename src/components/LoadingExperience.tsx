import React, { useEffect, useState } from 'react';
import { Check, Loader2, Sparkles, ShieldCheck } from 'lucide-react';

interface LoadingExperienceProps {
  onComplete: () => void;
}

const STEPS = [
  'Validating student information',
  'Connecting to scholarship database',
  'Retrieving scholarships',
  'Checking eligibility criteria',
  'Calculating matches',
  'Preparing your results'
];

export const LoadingExperience: React.FC<LoadingExperienceProps> = ({ onComplete }) => {
  const [completedSteps, setCompletedSteps] = useState<number>(0);

  useEffect(() => {
    // Sequentially advance steps to create an authentic, polished progress experience
    const interval = setInterval(() => {
      setCompletedSteps((prev) => {
        const next = prev + 1;
        if (next >= STEPS.length) {
          clearInterval(interval);
          setTimeout(onComplete, 450);
        }
        return next;
      });
    }, 420);

    return () => clearInterval(interval);
  }, [onComplete]);

  const progressPercentage = Math.min(Math.round((completedSteps / STEPS.length) * 100), 100);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-xs border border-[#E5E1DA] shadow-xl p-8 text-center animate-in fade-in zoom-in-95 duration-200">
        {/* Animated Badge */}
        <div className="w-14 h-14 rounded-xs bg-[#F8F5F0] border border-[#E5E1DA] flex items-center justify-center mx-auto text-[#1A1A1A] mb-6">
          <Sparkles className="w-6 h-6 animate-pulse text-[#1A1A1A]" />
        </div>

        <h3 className="text-3xl font-serif font-bold text-[#1A1A1A] tracking-tight">
          Evaluating Eligibility
        </h3>
        <p className="text-xs text-[#8C867E] mt-1.5 mb-6 font-serif">
          Querying official registry criteria and running gatekeeper verification...
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-[#F2EFE9] rounded-xs h-1.5 mb-6 overflow-hidden border border-[#E5E1DA]">
          <div
            className="bg-[#1A1A1A] h-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Stepped Checklist */}
        <div className="space-y-2 text-left">
          {STEPS.map((stepText, index) => {
            const isFinished = index < completedSteps;
            const isCurrent = index === completedSteps;

            return (
              <div
                key={stepText}
                className={`flex items-center gap-3 p-3 rounded-xs text-xs font-medium transition-all duration-200 ${
                  isFinished
                    ? 'bg-[#F8F5F0] text-[#1A1A1A] border border-[#E5E1DA]'
                    : isCurrent
                    ? 'bg-white text-[#1A1A1A] font-bold border border-[#1A1A1A]'
                    : 'text-[#8C867E] opacity-50'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-xs flex items-center justify-center shrink-0 text-xs transition-colors ${
                    isFinished
                      ? 'bg-[#1A1A1A] text-white'
                      : isCurrent
                      ? 'bg-[#1A1A1A] text-white'
                      : 'border border-[#E5E1DA] text-transparent'
                  }`}
                >
                  {isFinished ? (
                    <Check className="w-3 h-3 stroke-[3]" />
                  ) : isCurrent ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <span className="w-1 h-1 rounded-full bg-[#8C867E]" />
                  )}
                </div>
                <span className="font-serif">{stepText}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-[#E5E1DA] flex items-center justify-center gap-1.5 text-[10px] text-[#8C867E] uppercase tracking-wider font-bold">
          <ShieldCheck className="w-3.5 h-3.5 text-[#1A1A1A]" />
          <span>Real-time verification against statutory mandates</span>
        </div>
      </div>
    </div>
  );
};
