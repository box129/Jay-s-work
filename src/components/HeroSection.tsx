import React from 'react';

interface HeroSectionProps {
  backgroundImage: string;
  userAvatars: string[];
  testimonial: string;
  arrowIcon: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  backgroundImage,
  userAvatars,
  testimonial,
  arrowIcon,
}) => {
  return (
    <section className="relative w-full min-h-screen flex items-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={backgroundImage} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-12 w-full">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-block bg-white rounded-full px-6 py-2 mb-4 animate-fade-in-up">
            <p className="font-montserrat font-medium text-sm text-black tracking-wide">
              Welcome to Axiom Tracker
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="font-unbounded font-bold text-4xl md:text-6xl lg:text-7xl text-white leading-tight animate-fade-in-up delay-100">
            Never Miss a Certificate Expiry Again.
          </h1>

          {/* Description */}
          <p className="font-geist font-medium text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto animate-fade-in-up delay-200">
            Smart certificate tracking that keeps your team compliant, certified, and audit-ready.
            Automated alerts, and real-time compliance dashboards in one powerful platform.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-fade-in-up delay-300">
            <button className="bg-white text-black px-8 py-4 rounded-full font-montserrat font-bold text-base hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-lg">
              Get Started
            </button>
            <div className="flex items-center gap-2">
              <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-base hover:bg-white/20 transition-all duration-300">
                Download Now
              </button>
              <button className="bg-white text-black p-4 rounded-full hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center">
                <img src={arrowIcon} alt="" className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Social Proof */}
          <div className="flex items-center justify-center gap-4 pt-8 animate-fade-in-up delay-400">
            <div className="flex -space-x-3">
              {userAvatars.map((avatar, idx) => (
                <div
                  key={idx}
                  className="w-10 h-10 rounded-full border-2 border-white overflow-hidden"
                >
                  <img src={avatar} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p className="font-geist font-medium text-sm text-white/90 max-w-[200px] text-left leading-tight">
              {testimonial}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
