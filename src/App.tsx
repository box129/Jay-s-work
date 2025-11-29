
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeatureCard from './components/FeatureCard';
import ProcessStep from './components/ProcessStep';
import FAQAccordion from './components/FAQAccordion';
import Footer from './components/Footer';
import Button from './components/Button';

// Image URLs from Figma
const images = {
  hero: 'https://www.figma.com/api/mcp/asset/1893e183-74eb-4c88-8f77-86efdd74e39b',
  avatar1: 'https://www.figma.com/api/mcp/asset/4c788d5d-3d01-4767-90c8-9947d3385af9',
  avatar2: 'https://www.figma.com/api/mcp/asset/d929cf7b-5fcc-466f-9122-89d33dac1a68',
  avatar3: 'https://www.figma.com/api/mcp/asset/14563b6e-7e76-495f-a405-a3eb65126f4f',
  feature1: 'https://www.figma.com/api/mcp/asset/5b0821d5-a53e-4c7e-83d5-7c06ae859af8',
  feature2: 'https://www.figma.com/api/mcp/asset/1f9ba616-4596-43b6-b7c6-c8623d883009',
  feature3: 'https://www.figma.com/api/mcp/asset/c2e568a7-e595-470b-92cd-b929454cc2d9',
  arrow: 'https://www.figma.com/api/mcp/asset/6a0a1ae8-5927-4e80-a06c-eca83b76f362',
};

const features = [
  {
    title: 'Smart Credentials Tracking',
    description: 'Track all employee credentials in one place and get automatic alerts before they expire.',
    image: images.feature1,
  },
  {
    title: 'Intelligent Notifications',
    description: 'Get smart, multi-channel alerts with customizable reminders and automatic escalation to the right people.',
    image: images.feature2,
  },
  {
    title: 'Real-Time Analytics',
    description: 'Monitor compliance with live dashboards and predictive insights to identify risks early and track trends across teams.',
    image: images.feature3,
  },
];

const faqItems = [
  { question: 'How does Axiom Tracker prevent certificate expiries?' },
  { question: 'Can Axiom Tracker integrate with our existing HR systems?' },
  { question: 'Is our certificate data secure?' },
  { question: 'What types of certificates can Axiom Tracker manage?' },
];

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <HeroSection
        backgroundImage={images.hero}
        userAvatars={[images.avatar1, images.avatar2, images.avatar3]}
        testimonial="Track certifications, ensure compliance, and automate renewals effortlessly with Axiom tracker"
        arrowIcon={images.arrow}
      />

      {/* About Section */}
      <section className="py-20 px-8 max-w-screen-2xl mx-auto">
        <h2 className="font-unbounded font-semibold text-3xl text-gray-900 mb-6">About</h2>
        <p className="font-geist font-medium text-3xl text-black leading-relaxed max-w-4xl">
          Axiom Tracker is a modern compliance management platform that automates certificate tracking,
          safety orientations, and incident reporting for organizations. With intelligent expiration alerts,
          QR verification, and real-time dashboards, we help 500+ companies maintain 100% compliance while
          saving 60% of administrative time.
        </p>
      </section>

      {/* Divider */}
      <div className="border-t border-gray-300 mx-8 max-w-screen-2xl"></div>

      {/* How It Works Section */}
      <section className="py-24 px-8 max-w-screen-2xl mx-auto">
        <div className="text-center mb-16">
          {/* Circular Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-full border-4 border-black"></div>
          </div>
          
          <h2 className="font-unbounded font-semibold text-4xl text-black mb-4">
            How Does Axiom Tracker Work?
          </h2>
          <p className="font-geist font-normal text-base text-black leading-relaxed max-w-3xl mx-auto">
            Get started in minutes, not months. Our simple three-step process gets you compliant fast.
          </p>
        </div>

        <div className="flex justify-center items-start gap-6 mt-24 max-w-5xl mx-auto">
          <ProcessStep
            stepNumber="01"
            title="Upload Certificates"
            description="Bulk upload existing certificates or integrate with your HR system. Our AI-powered OCR extracts all relevant data automatically."
            isConnected={false}
          />
          <ProcessStep
            stepNumber="02"
            title="Set Alert Rules"
            description="Configure notification schedules, escalation chains, and renewal workflows. Customize alerts for different certificate types."
            isConnected={true}
          />
          <ProcessStep
            stepNumber="03"
            title="Stay Compliant"
            description="Relax knowing your team is always certified. Access real-time dashboards, generate audit reports, and maintain 100% compliance."
            isConnected={true}
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-black py-24 px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-unbounded font-semibold text-5xl text-white mb-6">
              Axiom Tracker Features
            </h2>
            <p className="font-geist font-medium text-3xl text-white leading-relaxed">
              Everything you need to manage certificates, ensure compliance, and protect your business
              from regulatory risks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                title={feature.title}
                description={feature.description}
                image={feature.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-8 max-w-screen-2xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-unbounded font-semibold text-5xl text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="font-geist font-medium text-3xl text-black leading-relaxed">
            Got questions? We've got answers. Can't find what you're looking for? Contact our support team.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <FAQAccordion items={faqItems} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black rounded-2xl py-24 px-8 max-w-screen-2xl mx-auto mb-24">
        <div className="text-center space-y-12">
          <h2 className="font-unbounded font-bold text-5xl text-white">
            Ready to Eliminate Compliance Risks?
          </h2>
          <p className="font-geist font-semibold text-3xl text-white leading-relaxed">
            Join 500+ companies that trust Axiom Tracker to manage their certificates and stay compliant.
          </p>
          <div className="flex items-center justify-center gap-1">
            <Button label="Get Started" variant="secondary" size="lg" />
            <button className="bg-white text-black px-6 py-7 rounded-2xl hover:bg-gray-100 transition">
              <img src={images.arrow} alt="" className="w-10 h-10" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
