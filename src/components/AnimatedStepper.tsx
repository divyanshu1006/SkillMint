import React, { useState, Children, type HTMLAttributes, type ReactNode } from 'react';
import { Check } from 'lucide-react';

interface StepperProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  initialStep?: number;
  onStepChange?: (step: number) => void;
  onBeforeComplete?: () => boolean;
  onFinalStepCompleted?: () => void;
  stepCircleContainerClassName?: string;
  stepContainerClassName?: string;
  contentClassName?: string;
  footerClassName?: string;
  backButtonProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  nextButtonProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  backButtonText?: string;
  nextButtonText?: string;
  completeButtonText?: string;
  disableStepIndicators?: boolean;
  renderStepIndicator?: (props: {
    step: number;
    currentStep: number;
    onStepClick: (clicked: number) => void;
  }) => ReactNode;
}

export function AnimatedStepper({
  children,
  initialStep = 1,
  onStepChange = () => {},
  onBeforeComplete,
  onFinalStepCompleted = () => {},
  stepCircleContainerClassName = '',
  stepContainerClassName = '',
  contentClassName = '',
  footerClassName = '',
  backButtonProps = {},
  nextButtonProps = {},
  backButtonText = 'Back',
  nextButtonText = 'Continue',
  completeButtonText = 'Request Access',
  disableStepIndicators = false,
  renderStepIndicator,
  ...rest
}: StepperProps) {
  const [currentStep, setCurrentStep] = useState<number>(initialStep);
  const stepsArray = Children.toArray(children);
  const totalSteps = stepsArray.length;
  const isCompleted = currentStep > totalSteps;
  const isLastStep = currentStep === totalSteps;

  const updateStep = (newStep: number) => {
    setCurrentStep(newStep);
    if (newStep > totalSteps) {
      onFinalStepCompleted();
    } else {
      onStepChange(newStep);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      updateStep(currentStep - 1);
    }
  };

  const handleNext = () => {
    if (!isLastStep) {
      updateStep(currentStep + 1);
    }
  };

  const handleComplete = () => {
    if (onBeforeComplete && !onBeforeComplete()) {
      return;
    }
    updateStep(totalSteps + 1);
  };

  return (
    <div className={`w-full ${rest.className || ''}`} {...rest}>
      <div
        className={`w-full overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.12)] ${stepCircleContainerClassName}`}
      >
        {/* Step Indicators */}
        <div className={`flex w-full items-center p-6 pb-4 ${stepContainerClassName}`}>
          {stepsArray.map((_, index) => {
            const stepNumber = index + 1;
            const isNotLastStep = index < totalSteps - 1;
            return (
              <React.Fragment key={stepNumber}>
                {renderStepIndicator ? (
                  renderStepIndicator({
                    step: stepNumber,
                    currentStep,
                    onStepClick: (clicked) => updateStep(clicked),
                  })
                ) : (
                  <StepIndicator
                    step={stepNumber}
                    disableStepIndicators={disableStepIndicators}
                    currentStep={currentStep}
                    onClickStep={(clicked) => updateStep(clicked)}
                  />
                )}
                {isNotLastStep && <StepConnector isComplete={currentStep > stepNumber} />}
              </React.Fragment>
            );
          })}
        </div>

        {/* Content Area */}
        <div className={`space-y-4 px-6 transition-all duration-300 ease-out ${contentClassName}`}>
          {!isCompleted && stepsArray[currentStep - 1]}
        </div>

        {/* Footer Actions */}
        {!isCompleted && (
          <div className={`px-6 pb-6 pt-5 ${footerClassName}`}>
            <div className={`flex items-center ${currentStep !== 1 ? 'justify-between' : 'justify-end'}`}>
              {currentStep !== 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                  {...backButtonProps}
                >
                  {backButtonText}
                </button>
              )}
              <button
                type="button"
                onClick={isLastStep ? handleComplete : handleNext}
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#1e5dd7] px-7 text-sm font-semibold tracking-tight text-white transition-colors hover:bg-[#154bb3] cursor-pointer"
                {...nextButtonProps}
              >
                {isLastStep ? completeButtonText : nextButtonText}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Step Sub-component for individual step content
 */
export function Step({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <div className="py-1">
      {title && <h3 className="mb-2 text-lg font-bold tracking-tight text-slate-900">{title}</h3>}
      <div className="text-slate-600 leading-relaxed text-sm">{children}</div>
    </div>
  );
}

/**
 * Step Indicator Circle
 */
function StepIndicator({
  step,
  currentStep,
  onClickStep,
  disableStepIndicators = false,
}: {
  step: number;
  currentStep: number;
  onClickStep: (clicked: number) => void;
  disableStepIndicators?: boolean;
}) {
  const isComplete = currentStep > step;
  const isActive = currentStep === step;

  return (
    <button
      type="button"
      onClick={() => !disableStepIndicators && onClickStep(step)}
      disabled={disableStepIndicators}
      aria-label={`Step ${step}`}
      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 font-bold transition-all duration-200 text-sm ${
        !disableStepIndicators ? 'cursor-pointer' : 'cursor-default'
      } ${
        isComplete
          ? 'bg-[#1e5dd7] text-white border-[#1e5dd7]'
          : isActive
          ? 'bg-white text-[#1e5dd7] border-[#1e5dd7] ring-4 ring-[#1e5dd7]/12'
          : 'bg-slate-100 text-slate-500 border-slate-200'
      }`}
    >
      {isComplete ? <Check className="h-4 w-4" strokeWidth={3} /> : <span>{step}</span>}
    </button>
  );
}

/**
 * Connector line between indicators
 */
function StepConnector({ isComplete }: { isComplete: boolean }) {
  return (
    <div className="relative mx-3 h-[2px] flex-1 overflow-hidden rounded-full bg-slate-200">
      <div
        className={`h-full bg-[#1e5dd7] transition-all duration-300 ease-out origin-left ${
          isComplete ? 'w-full' : 'w-0'
        }`}
      />
    </div>
  );
}

export default AnimatedStepper;
