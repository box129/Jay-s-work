import React from 'react';

interface ProcessStepProps {
  stepNumber: string;
  title: string;
  description: string;
  isConnected?: boolean;
}

const ProcessStep: React.FC<ProcessStepProps> = ({ 
  stepNumber, 
  title, 
  description, 
  isConnected = false 
}) => {
  return (
    <div className="relative flex-1 max-w-sm">
      {/* Dashed Line Connector - positioned to connect circles */}
      {isConnected && (
        <>
          <div className="absolute left-0 top-[90px] w-full border-t-2 border-dashed border-black -translate-x-full"></div>
          {/* Left connection dot */}
          <div className="absolute left-0 top-[90px] w-2.5 h-2.5 bg-black rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        </>
      )}
      
      {/* Right connection dot - always visible except for last step */}
      <div className="absolute right-0 top-[90px] w-2.5 h-2.5 bg-black rounded-full translate-x-1/2 -translate-y-1/2"></div>

      {/* Card Container */}
      <div className="border-2 border-black rounded-2xl pt-24 pb-8 px-8 relative bg-white">
        {/* Step Number Circle - positioned at top center of card */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-16">
          <div className="bg-black rounded-full w-32 h-32 flex items-center justify-center relative">
            <p className="font-unbounded font-bold text-4xl text-white">
              {stepNumber}
            </p>
          </div>
        </div>

        {/* Content */}
        <h3 className="font-unbounded font-bold text-xl text-black mb-4">
          {title}
        </h3>
        <p className="font-geist font-normal text-sm text-black leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ProcessStep;
