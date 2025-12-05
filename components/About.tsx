import React from 'react';
import { MapPin, ShieldCheck, HeartHandshake } from 'lucide-react';

export const About: React.FC = () => {
  const features = [
    {
      icon: <MapPin className="h-10 w-10 text-primary" />,
      title: "Mauritius Only",
      desc: "We focus exclusively on residents of Mauritius. No more endless swiping on profiles thousands of miles away."
    },
    {
      icon: <ShieldCheck className="h-10 w-10 text-primary" />,
      title: "Verified Profiles",
      desc: "We prioritize safety. Our manual verification process ensures you are talking to real, genuine people."
    },
    {
      icon: <HeartHandshake className="h-10 w-10 text-primary" />,
      title: "Smart Matching",
      desc: "Our algorithm connects you based on deep compatibility, shared interests, and relationship goals."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-gray-900 mb-4">Why Choose True Match?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            True Match is the premier platform designed specifically for the Mauritian culture and community. We help you find love closer to home.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50 hover:bg-pink-50 transition-colors duration-300 border border-transparent hover:border-pink-100">
              <div className="bg-white p-4 rounded-full shadow-md mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block p-1 px-4 rounded-full bg-orange-100 text-orange-700 font-semibold text-sm">
            Trusted by locals
          </div>
          <p className="mt-4 text-2xl font-medium text-gray-800">
            "Over <span className="text-primary font-bold">10,000+</span> connections made across the island."
          </p>
        </div>
      </div>
    </section>
  );
};