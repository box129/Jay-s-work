import React from 'react';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  const logoImg = 'https://www.figma.com/api/mcp/asset/56c895f8-9bdc-431f-a6ec-1fedb2e8d940';

  return (
    <footer className={`bg-black text-white py-16 px-6 md:px-12 ${className}`}>
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-8">
            <div className="w-16 h-16">
              <img src={logoImg} alt="Axiom Tracker" className="w-full h-full object-contain" />
            </div>
            <div className="space-y-4 text-gray-400 font-montserrat text-base">
              <p className="leading-relaxed">
                Let's make your estate safer and smarter.
              </p>
              <p className="leading-relaxed">
                Contact us for bulk estate discounts or multi-location deployment.
              </p>
              <p className="pt-4 text-sm text-gray-500">© 2025 Axiom Tracker - All Rights Reserved</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-montserrat font-bold text-sm tracking-wider text-white mb-6 uppercase">Quick Links</h3>
            <ul className="space-y-4 font-montserrat text-base text-gray-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#faqs" className="hover:text-white transition-colors">FAQs</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-montserrat font-bold text-sm tracking-wider text-white mb-6 uppercase">Contact Us</h3>
            <p className="font-montserrat text-base text-gray-400">
              <a href="mailto:hello@axiomtracker.com" className="hover:text-white transition-colors">
                hello@axiomtracker.com
              </a>
            </p>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-montserrat font-bold text-sm tracking-wider text-white mb-6 uppercase">Legal</h3>
            <ul className="space-y-4 font-montserrat text-base text-gray-400">
              <li><a href="#terms" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
           <p className="font-montserrat text-sm text-gray-600">Designed with precision.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
