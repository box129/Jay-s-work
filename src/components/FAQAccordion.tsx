import React, { useState } from 'react';

interface FAQAccordionItemProps {
  question: string;
  answer?: string;
}

interface FAQAccordionProps {
  items: FAQAccordionItemProps[];
}

const FAQAccordionItem: React.FC<FAQAccordionItemProps & { isOpen: boolean; onToggle: () => void }> = ({
  question,
  answer,
  isOpen,
  onToggle,
}) => {
  const plusIcon = 'https://www.figma.com/api/mcp/asset/51ef5614-9bae-4259-919a-f11dfaef2c7f';

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300">
      <button
        onClick={onToggle}
        className="w-full px-8 py-6 flex items-center justify-between gap-6 text-left hover:bg-gray-50 transition-colors duration-300"
      >
        <div className="flex items-center gap-6 flex-1">
          <div className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
             {/* Using rotate-45 for plus icon to become X usually, or 180 if it's an arrow. Assuming plus icon here. */}
            <img src={plusIcon} alt="" className="w-6 h-6" />
          </div>
          <h3 className="font-unbounded font-medium text-lg md:text-xl text-gray-900">
            {question}
          </h3>
        </div>
      </button>

      {/* Expandable Answer */}
      <div 
        className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0 pb-0'}`}
      >
        <div className="overflow-hidden px-20">
           <p className="font-geist text-base text-gray-600 leading-relaxed">
             {answer || "This is a placeholder answer for the FAQ item. It provides detailed information to address the user's question."}
           </p>
        </div>
      </div>
    </div>
  );
};

const FAQAccordion: React.FC<FAQAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      {items.map((item, index) => (
        <FAQAccordionItem
          key={index}
          question={item.question}
          answer={item.answer}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex(openIndex === index ? null : index)}
        />
      ))}
    </div>
  );
};

export default FAQAccordion;
