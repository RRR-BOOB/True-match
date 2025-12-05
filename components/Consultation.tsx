import React from 'react';
import { Calendar, Video, Star } from 'lucide-react';

export const Consultation: React.FC = () => {
  return (
    <section id="consultation" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 md:order-1">
             <div className="grid grid-cols-2 gap-4">
               <img src="https://picsum.photos/400/500" alt="Happy couple" className="rounded-2xl shadow-lg transform translate-y-8" />
               <img src="https://picsum.photos/401/501" alt="Consultation call" className="rounded-2xl shadow-lg transform -translate-y-8" />
             </div>
          </div>

          <div className="order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-gray-900 mb-6">
              Get a 1:1 Love Consultation
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Not sure where to start? Our relationship experts help you optimize your profile, suggest cultural etiquette tips for Mauritius, and build a strategy for success.
            </p>

            <div className="space-y-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-orange-100 text-secondary">
                    <Calendar size={24} />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-bold text-gray-900">1. Choose a time</h4>
                  <p className="text-gray-500">Select a slot that works for you from our online calendar.</p>
                </div>
              </div>

              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-orange-100 text-secondary">
                    <Video size={24} />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-bold text-gray-900">2. Meet online</h4>
                  <p className="text-gray-500">A 45-minute video call with a dedicated matchmaker.</p>
                </div>
              </div>

              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-orange-100 text-secondary">
                    <Star size={24} />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-bold text-gray-900">3. Find success</h4>
                  <p className="text-gray-500">Apply the personalized plan to attract better matches.</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <button className="px-8 py-4 bg-secondary text-white font-bold rounded-full shadow-lg hover:bg-orange-500 transition-colors">
                Book Your Consultation
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};