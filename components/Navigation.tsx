
import React, { useState } from 'react';
import { Menu, X, User, LogOut, Sparkles, Globe } from 'lucide-react';
import { Logo } from './Logo';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../utils/translations';

interface NavigationProps {
  isLoggedIn: boolean;
  onLogout: () => void;
  activePage?: string;
  setActivePage?: (page: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ isLoggedIn, onLogout, activePage, setActivePage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  // Navigation items for guest
  const guestLinks = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.consultation'), href: '#consultation' },
    { name: t('nav.contact'), href: '#contact' },
    { name: t('nav.help'), href: '#help' },
  ];

  // Navigation items for logged in user
  const userLinks = [
    { name: t('nav.browse'), id: 'browse' },
    { name: t('nav.profile'), id: 'profile' },
    { name: t('nav.messages'), id: 'messages' },
    { name: t('nav.ai'), id: 'ai-companion', icon: <Sparkles size={16} className="ml-1 inline-block" /> },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer" 
            onClick={() => {
              if (isLoggedIn && setActivePage) {
                setActivePage('browse');
              } else {
                window.location.href = '#home';
              }
            }}
          >
            <Logo className="h-10 w-10 mr-2" />
            <span className="font-poppins font-bold text-xl tracking-tight text-gray-800">
              TRUE MATCH <span className="text-primary text-sm block sm:inline sm:text-lg">MAURITIUS</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {isLoggedIn ? (
              userLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => setActivePage && setActivePage(link.id)}
                  className={`transition-colors font-medium text-sm flex items-center ${
                    activePage === link.id 
                      ? 'text-primary font-bold border-b-2 border-primary' 
                      : 'text-gray-600 hover:text-primary'
                  }`}
                >
                  {link.name} {link.icon}
                </button>
              ))
            ) : (
              guestLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-600 hover:text-primary transition-colors font-medium text-sm"
                >
                  {link.name}
                </a>
              ))
            )}

            {/* Language Selector */}
            <div className="relative group">
               <button className="flex items-center text-gray-500 hover:text-primary">
                 <Globe size={18} className="mr-1" />
                 <span className="uppercase font-bold text-xs">{language}</span>
               </button>
               <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-xl border border-gray-100 hidden group-hover:block overflow-hidden">
                 <button onClick={() => setLanguage('en')} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">English</button>
                 <button onClick={() => setLanguage('fr')} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Français</button>
                 <button onClick={() => setLanguage('hi')} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Hindi</button>
                 <button onClick={() => setLanguage('mfe')} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Kreol Morisien</button>
               </div>
            </div>
            
            {isLoggedIn ? (
              <div className="flex items-center space-x-4 ml-4">
                 <div 
                   className="flex items-center space-x-2 text-gray-700 font-medium cursor-pointer"
                   onClick={() => setActivePage && setActivePage('profile')}
                 >
                   <div className="bg-pink-100 p-2 rounded-full">
                     <User size={18} className="text-primary" />
                   </div>
                   <span className="hidden lg:inline">{t('nav.myAccount')}</span>
                 </div>
                 <button 
                   onClick={onLogout}
                   className="text-gray-500 hover:text-red-500 transition-colors"
                   title={t('nav.logout')}
                 >
                   <LogOut size={20} />
                 </button>
              </div>
            ) : (
              <a
                href="#home"
                className="bg-primary hover:bg-pink-600 text-white px-5 py-2.5 rounded-full font-semibold transition-all shadow-md hover:shadow-lg"
              >
                {t('nav.join')}
              </a>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             {/* Mobile Language Selector */}
             <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent text-sm font-bold text-gray-600 border-none outline-none"
             >
                <option value="en">EN</option>
                <option value="fr">FR</option>
                <option value="hi">HI</option>
                <option value="mfe">KM</option>
             </select>

            <button onClick={toggleMenu} className="text-gray-600 hover:text-primary focus:outline-none">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {isLoggedIn ? (
               userLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => { setActivePage && setActivePage(link.id); setIsOpen(false); }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium flex items-center ${
                    activePage === link.id ? 'bg-pink-50 text-primary' : 'text-gray-700 hover:text-primary hover:bg-gray-50'
                  }`}
                >
                  {link.name} {link.icon}
                </button>
              ))
            ) : (
              guestLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                >
                  {link.name}
                </a>
              ))
            )}
            
            {isLoggedIn ? (
               <button
                 onClick={() => { onLogout(); setIsOpen(false); }}
                 className="block w-full text-left px-3 py-2 text-red-500 font-medium hover:bg-red-50 rounded-md"
               >
                 {t('nav.logout')}
               </button>
            ) : (
              <a
                href="#home"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center mt-4 bg-primary text-white px-5 py-3 rounded-md font-bold"
              >
                {t('nav.join')}
              </a>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
