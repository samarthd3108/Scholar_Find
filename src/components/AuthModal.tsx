import React, { useState, useEffect } from 'react';
import { scholarStore } from '../lib/store';
import { UserSession } from '../types';
import {
  X,
  Lock,
  Mail,
  User,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
  Phone,
  KeyRound,
  CheckCircle2,
  ArrowLeft,
  Smartphone
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'register' | 'admin';
  onClose: () => void;
  onSuccess: (session: UserSession) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'login',
  onClose,
  onSuccess
}) => {
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Forgot password sub-state
  const [recoveryIdentifier, setRecoveryIdentifier] = useState('');
  const [recoveryStep, setRecoveryStep] = useState<'request' | 'verify'>('request');
  const [recoveryOtpCode, setRecoveryOtpCode] = useState('');
  const [receivedOtpCode, setReceivedOtpCode] = useState<string | null>(null);
  const [maskedPhone, setMaskedPhone] = useState<string | null>(null);

  // Strict single-block mode dictated by the block that opened the modal
  const activeMode = isForgotMode ? 'forgot' : initialMode;
  const recoveryTargetRole: 'student' | 'admin' = initialMode === 'admin' ? 'admin' : 'student';

  useEffect(() => {
    if (isOpen) {
      setIsForgotMode(false);
      setEmail('');
      setPhone('');
      setPassword('');
      setConfirmPassword('');
      setName('');
      setError(null);
      setSuccessMessage(null);
      setRecoveryIdentifier('');
      setRecoveryStep('request');
      setRecoveryOtpCode('');
      setReceivedOtpCode(null);
      setMaskedPhone(null);
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const resetFormState = () => {
    setError(null);
    setSuccessMessage(null);
    setRecoveryStep('request');
    setRecoveryOtpCode('');
    setReceivedOtpCode(null);
    setMaskedPhone(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setLoading(true);

    try {
      if (initialMode === 'login') {
        const res = scholarStore.login({ email, password });
        onSuccess(res.user);
        onClose();
      } else if (initialMode === 'admin') {
        const res = scholarStore.adminLogin({ email, password });
        onSuccess(res.user);
        onClose();
      } else if (initialMode === 'register') {
        if (!phone.trim()) {
          setError('Please provide a mobile phone number for account verification and password recovery.');
          setLoading(false);
          return;
        }
        const res = scholarStore.register({ email, password, name, phone });
        onSuccess(res.user);
        onClose();
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setLoading(true);

    try {
      const res = scholarStore.requestPasswordReset(recoveryIdentifier, recoveryTargetRole);
      setMaskedPhone(res.maskedPhone);
      setReceivedOtpCode(res.code);
      setRecoveryOtpCode(res.code);
      setRecoveryStep('verify');
      setSuccessMessage(`Verification code sent to registered mobile: ${res.maskedPhone}`);
    } catch (err: any) {
      setError(err.message || 'Failed to request recovery code. Check your phone number or email.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please re-type your new password.');
      return;
    }

    setLoading(true);
    try {
      const res = scholarStore.resetPasswordWithOtp(recoveryIdentifier, recoveryOtpCode, password);
      setSuccessMessage('Password reset successfully! Logging you in...');
      setTimeout(() => {
        onSuccess(res.user);
        onClose();
      }, 1000);
    } catch (err: any) {
      setError(err.message || 'Failed to reset password. Please check your verification code.');
    } finally {
      setLoading(false);
    }
  };

  const handleAdminDirectReset = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!recoveryIdentifier.trim()) {
      setError('Please enter your administrator email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please re-type your new password.');
      return;
    }

    setLoading(true);
    try {
      const res = scholarStore.resetAdminPassword(recoveryIdentifier.trim(), password);
      setSuccessMessage('Admin password updated successfully! Entering Admin Console...');
      setTimeout(() => {
        onSuccess(res.user);
        onClose();
      }, 900);
    } catch (err: any) {
      setError(err.message || 'Failed to update admin password.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemoStudent = () => {
    setEmail('priya.sharma@example.com');
    setPassword('Password@123');
    setIsForgotMode(false);
    resetFormState();
  };

  const handleFillDemoRecovery = () => {
    setRecoveryIdentifier('+91 98111 22334');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A1A1A]/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-[#FCFAF7] rounded-xs shadow-2xl border border-[#E5E1DA] overflow-hidden p-6 sm:p-8 animate-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xs text-[#8C867E] hover:text-[#1A1A1A] hover:bg-[#F2EFE9] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xs bg-white border border-[#E5E1DA] text-[#1A1A1A] flex items-center justify-center mx-auto mb-3 shadow-xs">
            {activeMode === 'admin' ? (
              <ShieldCheck className="w-6 h-6 text-[#1A1A1A]" />
            ) : activeMode === 'forgot' ? (
              initialMode === 'admin' ? (
                <KeyRound className="w-6 h-6 text-[#1A1A1A]" />
              ) : (
                <Smartphone className="w-6 h-6 text-[#1A1A1A]" />
              )
            ) : (
              <Lock className="w-5 h-5 text-[#1A1A1A]" />
            )}
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            {activeMode === 'admin'
              ? 'Admin Access'
              : activeMode === 'register'
              ? 'Register Student Account'
              : activeMode === 'forgot'
              ? initialMode === 'admin'
                ? 'Reset Admin Password'
                : 'Phone Password Recovery'
              : 'Student Sign In'}
          </h3>
          <p className="text-xs text-[#8C867E] mt-1 font-serif">
            {activeMode === 'admin'
              ? 'Enter system administrative credentials'
              : activeMode === 'register'
              ? 'Create a new student account to save scholarships and track deadlines'
              : activeMode === 'forgot'
              ? initialMode === 'admin'
                ? 'Set a new password directly using your administrator email'
                : 'Recover your account password using your registered mobile number'
              : 'Sign in to your registered student account'}
          </p>
        </div>

        {/* Recovery Back Bar (Only shown in recovery mode) */}
        {activeMode === 'forgot' && (
          <div className="mb-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setIsForgotMode(false);
                resetFormState();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8C867E] hover:text-[#1A1A1A] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{initialMode === 'admin' ? 'Back to Admin Login' : 'Back to Sign In'}</span>
            </button>
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] bg-[#F2EFE9] px-2.5 py-1 rounded-xs">
              {initialMode === 'admin'
                ? 'Direct Reset'
                : recoveryStep === 'request'
                ? 'Step 1: Verify Phone'
                : 'Step 2: Set New Password'}
            </span>
          </div>
        )}

        {/* Status Alerts */}
        {error && (
          <div className="mb-4 p-3 rounded-xs bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-[#991B1B] mt-0.5" />
            <span className="leading-relaxed">{error}</span>
          </div>
        )}

        {successMessage && (
          <div className="mb-4 p-3 rounded-xs bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-xs flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#059669] mt-0.5" />
            <span className="leading-relaxed font-medium">{successMessage}</span>
          </div>
        )}

        {/* 1. PASSWORD RECOVERY FLOW */}
        {activeMode === 'forgot' ? (
          initialMode === 'admin' ? (
            <form onSubmit={handleAdminDirectReset} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-[#1A1A1A] uppercase tracking-widest text-[10px] mb-1">
                  Admin Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C867E]" />
                  <input
                    type="email"
                    required
                    value={recoveryIdentifier}
                    onChange={(e) => setRecoveryIdentifier(e.target.value)}
                    placeholder="Enter administrator email"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-sm focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#1A1A1A] uppercase tracking-widest text-[10px] mb-1">
                  New Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C867E]" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-sm focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#1A1A1A] uppercase tracking-widest text-[10px] mb-1">
                  Confirm New Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C867E]" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-sm focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading || !recoveryIdentifier.trim() || !password || !confirmPassword}
                  className="w-full py-3 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-xs"
                >
                  {loading ? (
                    <span>Updating Password...</span>
                  ) : (
                    <>
                      <span>Reset Password &amp; Sign In</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
          <div>
            {recoveryStep === 'request' ? (
              <form onSubmit={handleRequestOtp} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-[#1A1A1A] uppercase tracking-widest text-[10px] mb-1">
                    Registered Mobile Number or Email
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C867E]" />
                    <input
                      type="text"
                      required
                      value={recoveryIdentifier}
                      onChange={(e) => setRecoveryIdentifier(e.target.value)}
                      placeholder="+91 98111 22334 or student email"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-sm focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                  <p className="text-[10px] text-[#8C867E] mt-1.5">
                    We will send a 6-digit OTP verification code to the mobile number registered on file.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading || !recoveryIdentifier.trim()}
                    className="w-full py-3 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-xs"
                  >
                    {loading ? (
                      <span>Dispatching OTP...</span>
                    ) : (
                      <>
                        <span>Send Code to Mobile Phone</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                {/* Demo Quick-Fill for Recovery (scoped to current block only) */}
                <div className="mt-4 pt-4 border-t border-[#E5E1DA]/80">
                  <p className="text-[10px] font-bold text-[#8C867E] uppercase tracking-widest mb-1.5 text-center">
                    Quick Fill Registered Phone Number:
                  </p>
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={handleFillDemoRecovery}
                      className="text-[10px] font-bold tracking-wider px-3 py-1.5 rounded-xs bg-white hover:bg-[#F2EFE9] text-[#1A1A1A] border border-[#E5E1DA] transition-colors text-center truncate"
                    >
                      Priya (+91 98111 22334)
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <form onSubmit={handleResetPassword} className="space-y-4 text-xs">
                {/* OTP Simulation Banner */}
                {receivedOtpCode && (
                  <div className="p-3 bg-[#FEF3C7] border border-[#FDE68A] rounded-xs text-[#92400E]">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[11px] uppercase tracking-wider flex items-center gap-1.5">
                        <KeyRound className="w-3.5 h-3.5" />
                        SMS Code Received:
                      </span>
                      <span className="font-mono text-base font-bold tracking-widest bg-white px-2 py-0.5 rounded-xs border border-[#FCD34D] text-[#1A1A1A]">
                        {receivedOtpCode}
                      </span>
                    </div>
                    <p className="text-[10px] mt-1 text-[#78350F]">
                      Dispatched to {maskedPhone || 'registered phone'}. Valid for 15 minutes.
                    </p>
                  </div>
                )}

                <div>
                  <label className="block font-bold text-[#1A1A1A] uppercase tracking-widest text-[10px] mb-1">
                    6-Digit Mobile Verification Code (OTP)
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C867E]" />
                    <input
                      type="text"
                      maxLength={6}
                      required
                      value={recoveryOtpCode}
                      onChange={(e) => setRecoveryOtpCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="123456"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-base tracking-widest font-mono font-bold focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[#1A1A1A] uppercase tracking-widest text-[10px] mb-1">
                    New Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C867E]" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-sm focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[#1A1A1A] uppercase tracking-widest text-[10px] mb-1">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C867E]" />
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-sm focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <button
                    type="submit"
                    disabled={loading || recoveryOtpCode.length < 6 || !password}
                    className="w-full py-3 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-xs"
                  >
                    {loading ? (
                      <span>Updating Password...</span>
                    ) : (
                      <>
                        <span>Reset Password & Sign In</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setRecoveryStep('request')}
                    className="w-full py-2 text-center text-[11px] font-bold text-[#8C867E] hover:text-[#1A1A1A] transition-colors"
                  >
                    Resend Code or Change Number
                  </button>
                </div>
              </form>
            )}
          </div>
          )
        ) : (
          /* 2. ISOLATED BLOCK FLOWS: ADMIN ONLY, REGISTER ONLY, OR SIGN IN ONLY */
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {activeMode === 'register' && (
              <>
                <div>
                  <label className="block font-bold text-[#1A1A1A] uppercase tracking-widest text-[10px] mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C867E]" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-sm focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block font-bold text-[#1A1A1A] uppercase tracking-widest text-[10px]">
                      Mobile Phone Number *
                    </label>
                    <span className="text-[9px] text-[#8C867E] font-sans">Used for password recovery</span>
                  </div>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C867E]" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-sm focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block font-bold text-[#1A1A1A] uppercase tracking-widest text-[10px] mb-1">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C867E]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={activeMode === 'admin' ? 'Enter admin email' : 'student@example.com'}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-sm focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block font-bold text-[#1A1A1A] uppercase tracking-widest text-[10px]">
                  Password *
                </label>
                {(activeMode === 'login' || activeMode === 'admin') && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsForgotMode(true);
                      if (email) setRecoveryIdentifier(email);
                      setPassword('');
                      setConfirmPassword('');
                      resetFormState();
                    }}
                    className="text-[10px] uppercase font-bold text-[#B45309] hover:text-[#92400E] flex items-center gap-1 transition-colors"
                  >
                    {activeMode === 'admin' ? (
                      <>
                        <KeyRound className="w-3 h-3" />
                        <span>Forgot password?</span>
                      </>
                    ) : (
                      <>
                        <Smartphone className="w-3 h-3" />
                        <span>Forgot password? (Phone Recovery)</span>
                      </>
                    )}
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C867E]" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xs border border-[#E5E1DA] bg-white text-sm focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xs bg-[#1A1A1A] hover:bg-[#2D2A26] text-white font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-50 shadow-xs"
            >
              {loading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>
                    {activeMode === 'register' ? 'Create Account' : activeMode === 'admin' ? 'Enter Admin Console' : 'Sign In'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        {/* Scoped Quick Demo Credentials Helper (strictly separated per block) */}
        {activeMode === 'login' && (
          <div className="mt-6 pt-5 border-t border-[#E5E1DA] text-center">
            <p className="text-[10px] font-bold text-[#8C867E] uppercase tracking-widest mb-2">
              Quick Fill Registered User:
            </p>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={handleFillDemoStudent}
                className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-xs bg-white hover:bg-[#F2EFE9] text-[#1A1A1A] border border-[#E5E1DA] transition-colors shadow-xs"
              >
                Student (Priya)
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsForgotMode(true);
                  setRecoveryIdentifier('+91 98111 22334');
                  resetFormState();
                }}
                className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-xs bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] transition-colors shadow-xs"
              >
                Test Phone Recovery
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

