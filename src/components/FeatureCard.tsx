import React from 'react';

interface FeatureCardProps {
  title: string;
  description: string;
  image: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, image }) => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden flex flex-col h-full hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
      {/* Image */}
      <div className="h-64 overflow-hidden bg-gray-100 relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col gap-4 p-8">
        <h3 className="font-montserrat font-bold text-xl text-black leading-tight">
          {title}
        </h3>
        <p className="font-montserrat font-medium text-base text-gray-600 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default FeatureCard;
