import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button 
        className="w-full py-4 flex justify-between items-center text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-medium text-gray-900">{question}</span>
        {isOpen ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
      </button>
      {isOpen && (
        <div className="pb-4 text-gray-600 text-sm leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
};

export const Help: React.FC = () => {
  const faqs = [
    { q: "How does True Match work in Mauritius?", a: "We use a smart algorithm considering local culture, location, and personality traits to suggest matches. You can chat once you match." },
    { q: "Is True Match free to join?", a: "Yes, signing up and creating a profile is completely free. We offer premium subscriptions for advanced features like seeing who liked you." },
    { q: "How do you keep users safe?", a: "We manually verify profiles and use AI to detect suspicious behavior. We also have a dedicated support team in Port Louis." },
    { q: "Can I use the AI tool for free?", a: "Yes! Our Gemini-powered date planner and love coach is currently free for all registered users." }
  ];

  return (
    <section id="help" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-poppins font-bold text-gray-900 text-center mb-10">Help & Support</h2>
        <div className="space-y-2">
          {faqs.map((f, i) => (
            <FAQItem key={i} question={f.q} answer={f.a} />
          ))}
        </div>
        <div className="text-center mt-10">
          <p className="text-gray-600 mb-4">Still need help?</p>
          <a href="#contact" className="text-primary font-bold hover:underline">Contact our Support Team</a>
        </div>
      </div>
    </section>
  );
};