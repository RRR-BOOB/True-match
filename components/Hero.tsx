
import React, { useState } from 'react';
import { Heart, ArrowRight, Loader2, CreditCard, Lock, X, User, Key } from 'lucide-react';
import { notifyStaffOfRegistration } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';

interface HeroProps {
  onLoginSuccess: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onLoginSuccess }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    gender: 'female',
    lookingFor: 'male',
    minAge: '18',
    maxAge: '35'
  });
  
  const [loginData, setLoginData] = useState({
    email: 'test@example.com',
    password: 'password123'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  // Helper to generate age options
  const ageOptions = Array.from({ length: 63 }, (_, i) => i + 18);

  // Step 1: User clicks "Start My Journey", valid form triggers this
  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPayment(true);
  };

  // Step 2: User clicks "Pay" in the modal
  const handlePaymentAndRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate Payment Processing Delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Simulate API call and use Gemini to notify staff
      const notification = await notifyStaffOfRegistration(formData.email, formData.gender, formData.lookingFor);
      console.log("STAFF NOTIFICATION SENT:", notification);
      
      setShowPayment(false);
      alert(`Payment Successful! Welcome to True Match.\n\n(Simulated Staff Notification: "${notification}")`);
      
      // Reset sensitive fields
      setFormData(prev => ({...prev, password: '', email: ''}));
      
      // Trigger login success to Browse Matches
      onLoginSuccess();

    } catch (error) {
      console.error(error);
      alert("Payment failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Login Handler
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate Login Network Request
    setTimeout(() => {
      setIsSubmitting(false);
      setShowLogin(false);
      setLoginData({ email: '', password: '' });
      onLoginSuccess();
    }, 1500);
  };

  return (
    <section id="home" className="relative pt-20 lg:min-h-screen flex items-center bg-gray-50">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Mauritius background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pink-50/80 to-orange-50/80"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-6">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white shadow-sm border border-pink-100 text-primary font-medium text-sm mb-2">
              <Heart size={16} className="mr-2 fill-current" />
              {t('hero.badge')}
            </div>
            <h1 className="text-4xl lg:text-6xl font-poppins font-bold text-gray-900 leading-tight">
              {t('hero.titlePrefix')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">{t('hero.titleHighlight')}</span> {t('hero.titleSuffix')}
            </h1>
            <p className="text-lg text-gray-600 max-w-lg mx-auto lg:mx-0">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <button 
                onClick={() => document.getElementById('signup-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-gradient-to-r from-primary to-pink-600 text-white rounded-full font-bold shadow-lg transform hover:scale-105 transition-all flex items-center justify-center"
              >
                {t('hero.signup')} <ArrowRight size={20} className="ml-2" />
              </button>
              <button 
                onClick={() => setShowLogin(true)}
                className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-full font-bold hover:bg-gray-50 transition-all flex items-center justify-center"
              >
                {t('hero.login')}
              </button>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-primary max-w-md mx-auto w-full" id="signup-form">
            <h3 className="text-2xl font-poppins font-bold text-gray-800 mb-6 text-center">{t('hero.createAccount')}</h3>
            <form onSubmit={handleInitialSubmit} className="space-y-4">
              
              {/* Gender / Looking For */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{t('hero.iam')}</label>
                  <select 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white text-gray-900"
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                  >
                    <option value="male">{t('hero.man')}</option>
                    <option value="female">{t('hero.woman')}</option>
                    <option value="non-binary">{t('hero.nonbinary')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{t('hero.seeking')}</label>
                  <select 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white text-gray-900"
                    value={formData.lookingFor}
                    onChange={(e) => setFormData({...formData, lookingFor: e.target.value})}
                  >
                    <option value="female">{t('hero.woman')}</option>
                    <option value="male">{t('hero.man')}</option>
                    <option value="everyone">{t('hero.everyone')}</option>
                  </select>
                </div>
              </div>

              {/* Age Range */}
              <div>
                 <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{t('hero.age')}</label>
                 <div className="flex items-center space-x-2">
                   <div className="flex-1">
                      <select 
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white text-gray-900"
                        value={formData.minAge}
                        onChange={(e) => setFormData({...formData, minAge: e.target.value})}
                      >
                        {ageOptions.map(age => <option key={`min-${age}`} value={age}>{age}</option>)}
                      </select>
                   </div>
                   <span className="text-gray-400 font-medium">{t('hero.to')}</span>
                   <div className="flex-1">
                      <select 
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white text-gray-900"
                        value={formData.maxAge}
                        onChange={(e) => setFormData({...formData, maxAge: e.target.value})}
                      >
                        {ageOptions.filter(age => age >= parseInt(formData.minAge)).map(age => (
                          <option key={`max-${age}`} value={age}>{age}</option>
                        ))}
                      </select>
                   </div>
                 </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Email</label>
                <input 
                  type="email" 
                  required
                  placeholder={t('hero.emailPlaceholder')}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white text-gray-900"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Password</label>
                <input 
                  type="password" 
                  required
                  placeholder={t('hero.passwordPlaceholder')}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white text-gray-900"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>

              <div className="flex items-start">
                <input id="terms" type="checkbox" className="mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" required />
                <label htmlFor="terms" className="ml-2 block text-sm text-gray-500">
                  {t('hero.terms')}
                </label>
              </div>

              <button 
                type="submit" 
                className="w-full py-4 bg-secondary hover:bg-orange-500 text-white font-bold rounded-lg shadow-md transition-colors text-lg flex justify-center items-center"
              >
                {t('hero.startJourney')}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden relative animate-scale-up">
            <button 
              onClick={() => setShowLogin(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>

            <div className="p-8">
              <h3 className="text-2xl font-bold font-poppins text-gray-900 text-center mb-6">{t('hero.welcomeBack')}</h3>
              <form onSubmit={handleLoginSubmit} className="space-y-4" noValidate>
                <div>
                   <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Email</label>
                   <div className="relative">
                      <User className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input 
                        type="email" 
                        className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white text-gray-900"
                        placeholder={t('hero.enterEmail')}
                        value={loginData.email}
                        onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                      />
                   </div>
                </div>
                <div>
                   <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Password</label>
                   <div className="relative">
                      <Key className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input 
                        type="password" 
                        className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white text-gray-900"
                        placeholder="••••••••"
                        value={loginData.password}
                        onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                      />
                   </div>
                </div>
                
                <div className="text-right">
                  <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-3 bg-primary hover:bg-pink-700 text-white font-bold rounded-lg shadow-md transition-colors flex justify-center items-center"
                >
                  {isSubmitting ? <Loader2 className="animate-spin mr-2" size={18} /> : t('hero.loginBtn')}
                </button>
              </form>
              <div className="mt-6 text-center border-t border-gray-100 pt-4">
                <p className="text-xs text-gray-500">{t('hero.noAccount')} <button onClick={() => { setShowLogin(false); document.getElementById('signup-form')?.scrollIntoView({behavior: 'smooth'}) }} className="text-primary font-bold hover:underline">{t('hero.signup')}</button></p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden relative animate-scale-up">
            <button 
              onClick={() => setShowPayment(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>

            <div className="bg-gradient-to-r from-primary to-pink-600 p-6 text-white text-center">
              <h3 className="text-2xl font-bold font-poppins">{t('hero.paymentHeader')}</h3>
              <p className="text-white/90 mt-1">{t('hero.paymentSub')}</p>
              <div className="mt-4 inline-block bg-white/20 px-4 py-1 rounded-full text-sm font-semibold backdrop-blur-md">
                Rs 999.00 / month
              </div>
            </div>

            <div className="p-6">
              <form onSubmit={handlePaymentAndRegister} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Card Number</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      placeholder="0000 0000 0000 0000"
                      required
                      className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white text-gray-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Expiry</label>
                    <input 
                      type="text" 
                      placeholder="MM / YY"
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">CVC</label>
                    <input 
                      type="text" 
                      placeholder="123"
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white text-gray-900"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-center text-xs text-gray-400 my-4">
                  <Lock size={12} className="mr-1" />
                  Secure 256-bit SSL Encrypted Payment
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 bg-primary hover:bg-pink-700 disabled:bg-gray-400 text-white font-bold rounded-lg shadow-md transition-colors text-lg flex justify-center items-center"
                >
                  {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : t('hero.payBtn')}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
