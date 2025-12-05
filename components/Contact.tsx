
import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Contact: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-poppins font-bold text-gray-900">{t('contact.title')}</h2>
          <p className="mt-4 text-gray-600">{t('contact.subtitle')}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          
          {/* Contact Info */}
          <div className="bg-gray-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">{t('contact.getInTouch')}</h3>
            <div className="space-y-6">
              <div className="flex items-center">
                <Mail className="text-primary mr-4" />
                <span className="text-gray-600">support@truematch.mu</span>
              </div>
              <div className="flex items-center">
                <Phone className="text-primary mr-4" />
                <span className="text-gray-600">(+230) 200 1234</span>
              </div>
              <div className="flex items-center">
                <MapPin className="text-primary mr-4" />
                <span className="text-gray-600">Port Louis, Mauritius</span>
              </div>
            </div>
            
            <div className="mt-10 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <h4 className="font-bold text-gray-800 mb-2">{t('contact.officeHours')}</h4>
              <p className="text-gray-500 text-sm">Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p className="text-gray-500 text-sm">Saturday: 10:00 AM - 2:00 PM</p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.name')}</label>
                <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white text-gray-900" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white text-gray-900" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.message')}</label>
                <textarea rows={4} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white text-gray-900"></textarea>
              </div>
              <button className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:bg-pink-600 transition-colors">
                {t('contact.sendMsg')}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
