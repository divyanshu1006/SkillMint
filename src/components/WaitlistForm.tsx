import { useState, useRef } from 'react';
import { AnimatedStepper, Step } from './AnimatedStepper';
import { ShieldCheck, CheckCircle, ArrowRight, Code2, Briefcase, Award } from 'lucide-react';

interface WaitlistFormProps {
  variant?: 'light' | 'dark' | 'glass';
  onSuccess?: () => void;
  showStepperMode?: boolean;
}

const ROLES = [
  'Full Stack Engineer',
  'Frontend / UI Specialist',
  'Backend & Distributed Systems',
  'AI / ML & Data Engineer',
];

const STACKS = [
  'React, Next.js, TypeScript',
  'Python, PyTorch, FastAPI',
  'Node.js, Go, PostgreSQL',
  'Rust, Systems, Cloud',
];

export function WaitlistForm({ onSuccess, showStepperMode = true }: WaitlistFormProps) {
  const [mode, setMode] = useState<'quick' | 'stepper'>(showStepperMode ? 'stepper' : 'quick');
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState(ROLES[0]);
  const [selectedStack, setSelectedStack] = useState(STACKS[0]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const stepperInputRef = useRef<HTMLInputElement>(null);

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const triggerInvalid = (ref: React.RefObject<HTMLInputElement | null>, message: string) => {
    setErrorMessage(message);
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
    ref.current?.focus();
  };

  const submitSignup = async (submittedEmail: string, role = selectedRole, stack = selectedStack) => {
    const trimmed = submittedEmail.trim();
    if (!isValidEmail(trimmed)) {
      triggerInvalid(mode === 'stepper' ? stepperInputRef : inputRef, 'Please enter a valid email address.');
      return false;
    }

    setErrorMessage('');
    setStatus('loading');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '6a9ab023-1773-4bef-94bb-b845a7eb2e33',
          email: trimmed,
          role,
          stack,
          subject: 'New Priority Waitlist Signup from SkillMint',
        }),
      });

      if (response.ok) {
        setStatus('success');
        setEmail('');
        onSuccess?.();
        return true;
      }

      setStatus('error');
      setErrorMessage('Could not submit right now. Please try again.');
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      return false;
    } catch (error) {
      console.error(error);
      setStatus('error');
      setErrorMessage('Network error. Please check your connection and try again.');
      return false;
    }
  };

  const handleQuickSubmit = () => {
    void submitSignup(email);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleQuickSubmit();
    }
  };

  if (status === 'success') {
    return (
      <div
        className="flex flex-col items-center justify-center p-8 rounded-2xl bg-white border border-emerald-200 shadow-sm text-center"
        style={{ animation: 'fadeSlideUp 0.4s cubic-bezier(0.22,1,0.36,1) both' }}
      >
        <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 border border-emerald-200">
          <CheckCircle className="w-7 h-7" strokeWidth={2.2} />
        </div>
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold uppercase tracking-wider mb-2.5 border border-emerald-200/70">
          Early Access Confirmed
        </span>
        <h3 className="text-xl font-bold text-slate-900 mb-2">You&apos;re on the list.</h3>
        <p className="text-slate-600 text-sm max-w-md mb-5 leading-relaxed">
          We&apos;ve saved your role and stack preferences. You&apos;ll receive your SkillMint assessment invitation when the cohort opens.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 px-4 py-2 rounded-xl border border-slate-200">
          <ShieldCheck className="w-4 h-4 text-[#1e5dd7]" />
          <span>No spam. Opt out anytime.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Mode switcher tabs */}
      {showStepperMode && (
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-slate-200 mb-5">
          <button
            type="button"
            onClick={() => {
              setMode('stepper');
              setErrorMessage('');
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              mode === 'stepper'
                ? 'bg-[#1e5dd7] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Guided Qualifier
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('quick');
              setErrorMessage('');
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              mode === 'quick'
                ? 'bg-[#1e5dd7] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Instant Email Signup
          </button>
        </div>
      )}

      {mode === 'stepper' ? (
        <AnimatedStepper
          className={`w-full ${isShaking ? 'shake' : ''}`}
          completeButtonText={status === 'loading' ? 'Submitting...' : 'Request Early Access'}
          onBeforeComplete={() => {
            if (status === 'loading') return false;
            if (!isValidEmail(email)) {
              triggerInvalid(stepperInputRef, 'Please enter a valid email address before submitting.');
              return false;
            }
            void submitSignup(email, selectedRole, selectedStack);
            return false;
          }}
        >
          {/* Step 1: Role Selection */}
          <Step title="1. Select Your Primary Role">
            <p className="text-slate-500 text-sm mb-4">What role do you want your SkillMint credential for?</p>
            <div className="grid grid-cols-1 gap-2.5">
              {ROLES.map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  className={`flex items-center justify-between p-3.5 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer ${
                    selectedRole === role
                      ? 'border-[#1e5dd7] bg-[#eff6ff] text-[#1e5dd7]'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Briefcase className={`w-4 h-4 ${selectedRole === role ? 'text-[#1e5dd7]' : 'text-slate-400'}`} />
                    <span>{role}</span>
                  </div>
                  {selectedRole === role && <CheckCircle className="w-4 h-4 text-[#1e5dd7]" />}
                </button>
              ))}
            </div>
          </Step>

          {/* Step 2: Tech Stack Selection */}
          <Step title="2. Choose Your Core Tech Stack">
            <p className="text-slate-500 text-sm mb-4">Choose the primary ecosystem you&apos;d like assessed:</p>
            <div className="grid grid-cols-1 gap-2.5">
              {STACKS.map((stack) => (
                <button
                  key={stack}
                  type="button"
                  onClick={() => setSelectedStack(stack)}
                  className={`flex items-center justify-between p-3.5 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer ${
                    selectedStack === stack
                      ? 'border-[#1e5dd7] bg-[#eff6ff] text-[#1e5dd7]'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Code2 className={`w-4 h-4 ${selectedStack === stack ? 'text-[#1e5dd7]' : 'text-slate-400'}`} />
                    <span>{stack}</span>
                  </div>
                  {selectedStack === stack && <CheckCircle className="w-4 h-4 text-[#1e5dd7]" />}
                </button>
              ))}
            </div>
          </Step>

          {/* Step 3: Email Claim */}
          <Step title="3. Where Should We Send Your Invite?">
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-[#eff6ff] border border-[#1e5dd7]/20 flex items-start gap-3">
                <Award className="w-5 h-5 text-[#1e5dd7] shrink-0 mt-0.5" />
                <div className="text-xs text-slate-700 leading-relaxed">
                  <p className="font-bold text-slate-900">Tailored for {selectedRole}</p>
                  <p className="text-slate-600">{selectedStack}</p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="stepper-email"
                  className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
                >
                  Work or Personal Email
                </label>
                <input
                  ref={stepperInputRef}
                  id="stepper-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      void submitSignup(email, selectedRole, selectedStack);
                    }
                  }}
                  placeholder="you@domain.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e5dd7]/25 focus:border-[#1e5dd7]"
                  required
                  disabled={status === 'loading'}
                />
                {errorMessage && (
                  <p className="text-xs font-medium text-red-600 mt-1.5">{errorMessage}</p>
                )}
              </div>
            </div>
          </Step>
        </AnimatedStepper>
      ) : (
        <div className={`w-full ${isShaking ? 'shake' : ''}`}>
          <div className="flex flex-col sm:flex-row items-center gap-2 p-2 rounded-2xl bg-white border border-slate-200">
            <input
              ref={inputRef}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              onKeyDown={handleKeyDown}
              placeholder="Enter your email to request early access"
              className="w-full sm:flex-1 px-4 py-3 bg-transparent border-none outline-none text-slate-900 text-sm placeholder:text-slate-400 focus:ring-0"
              disabled={status === 'loading'}
            />
            <button
              type="button"
              onClick={handleQuickSubmit}
              disabled={status === 'loading'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1e5dd7] hover:bg-[#154bb3] text-white text-sm font-semibold transition-colors disabled:opacity-70 cursor-pointer whitespace-nowrap"
            >
              {status === 'loading' ? (
                <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Join Waitlist</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
          {errorMessage && (
            <p className="text-xs font-medium text-red-600 mt-2">{errorMessage}</p>
          )}
        </div>
      )}
    </div>
  );
}

export default WaitlistForm;
