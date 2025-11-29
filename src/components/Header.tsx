import React from 'react';
import Button from './Button';

const Header: React.FC = () => {
  const logoImg = 'https://www.figma.com/api/mcp/asset/303d1246-8896-4dd0-b414-bd5f57fc112c';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="flex items-center justify-between px-6 md:px-12 py-6 max-w-screen-2xl mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-12">
          <div className="w-10 h-10">
             {/* Placeholder for logo if image fails, but using the img provided */}
            <img src={logoImg} alt="Axiom Tracker" className="w-full h-full object-contain" />
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            <Button label="Home" variant="secondary" size="sm" className="!font-medium hover:!bg-gray-100" />
            <Button label="Features" variant="secondary" size="sm" className="!font-medium hover:!bg-gray-100" />
            <Button label="FAQs" variant="secondary" size="sm" className="!font-medium hover:!bg-gray-100" />
          </nav>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <Button label="Login" variant="outline" size="sm" className="hidden sm:flex" />
          <Button label="Get Started" variant="primary" size="sm" />
        </div>
      </div>
    </header>
  );
};

export default Header;
