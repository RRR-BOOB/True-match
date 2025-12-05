
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Save, Camera, User } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface MyProfileProps {
  userProfile: UserProfile;
  onSave: (profile: UserProfile) => void;
}

export const MyProfile: React.FC<MyProfileProps> = ({ userProfile, onSave }) => {
  const { t } = useLanguage();
  const [profile, setProfile] = useState<UserProfile>(userProfile);
  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (field: keyof UserProfile, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }));
    setIsSaved(false);
  };

  const handleSave = () => {
    onSave(profile);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-poppins font-bold text-gray-900 mb-8">{t('profile.title')}</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Photo & Core Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="relative inline-block mb-4">
                <img 
                  src={profile.imageUrl || "https://via.placeholder.com/150"} 
                  alt="Profile" 
                  className="w-32 h-32 rounded-full object-cover border-4 border-pink-100"
                />
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  id="profile-image-upload" 
                  onChange={handleImageUpload}
                />
                <button 
                  onClick={() => document.getElementById('profile-image-upload')?.click()}
                  className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-md hover:bg-pink-600 transition-colors"
                >
                  <Camera size={16} />
                </button>
              </div>
              <h2 className="text-xl font-bold text-gray-900">{profile.name}</h2>
              <p className="text-gray-500 text-sm">{profile.age} • {profile.location}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
               <h3 className="font-bold text-gray-800 mb-4 flex items-center">
                 <User size={18} className="mr-2 text-primary" /> {t('profile.account')}
               </h3>
               <div className="space-y-4">
                 <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('profile.email')}</label>
                   <input 
                     type="email" 
                     value={profile.email} 
                     disabled 
                     className="w-full p-2 bg-gray-50 border border-gray-200 rounded text-gray-500 text-sm bg-white text-gray-900"
                   />
                 </div>
                 <div className="flex items-center justify-between">
                   <label className="text-sm font-medium text-gray-700">{t('profile.hideProfile')}</label>
                   <input 
                     type="checkbox" 
                     checked={profile.isHidden} 
                     onChange={(e) => handleChange('isHidden', e.target.checked)}
                     className="toggle-checkbox h-6 w-11 rounded-full border-gray-300 bg-white"
                   />
                 </div>
               </div>
            </div>
          </div>

          {/* Right Column: Detailed Edit Form */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="space-y-6">
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-2">{t('profile.name')}</label>
                   <input 
                     type="text" 
                     value={profile.name}
                     onChange={(e) => handleChange('name', e.target.value)}
                     className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none bg-white text-gray-900"
                   />
                </div>
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-2">{t('hero.age')}</label>
                   <input 
                     type="number" 
                     value={profile.age}
                     onChange={(e) => handleChange('age', parseInt(e.target.value))}
                     className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none bg-white text-gray-900"
                   />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">{t('profile.bio')}</label>
                <textarea 
                  rows={4}
                  value={profile.bio}
                  onChange={(e) => handleChange('bio', e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none bg-white text-gray-900"
                  placeholder="Tell us about yourself..."
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                 <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-2">{t('profile.location')}</label>
                   <select 
                     value={profile.location}
                     onChange={(e) => handleChange('location', e.target.value)}
                     className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none bg-white text-gray-900"
                   >
                     {['Port Louis', 'Grand Baie', 'Flic en Flac', 'Tamarin', 'Curepipe', 'Quatre Bornes', 'Rose Hill'].map(l => (
                       <option key={l} value={l}>{l}</option>
                     ))}
                   </select>
                 </div>
                 <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-2">{t('profile.profession')}</label>
                   <input 
                     type="text" 
                     value={profile.profession}
                     onChange={(e) => handleChange('profession', e.target.value)}
                     className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none bg-white text-gray-900"
                   />
                 </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">{t('profile.interests')}</label>
                <input 
                  type="text" 
                  value={profile.interests.join(', ')}
                  onChange={(e) => handleChange('interests', e.target.value.split(',').map(s => s.trim()))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none bg-white text-gray-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">{t('profile.relationshipGoal')}</label>
                  <select 
                    value={profile.relationshipGoal}
                    onChange={(e) => handleChange('relationshipGoal', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none bg-white text-gray-900"
                  >
                    {['Serious', 'Marriage', 'Casual', 'Friendship', 'Not sure'].map(g => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">{t('profile.smoking')}</label>
                  <select 
                    value={profile.smoking || 'No'}
                    onChange={(e) => handleChange('smoking', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none bg-white text-gray-900"
                  >
                    {['No', 'Occasionally', 'Yes'].map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 flex justify-end">
                <button 
                  onClick={handleSave}
                  className="px-8 py-3 bg-primary text-white font-bold rounded-lg shadow-md hover:bg-pink-600 transition-all flex items-center"
                >
                  <Save size={18} className="mr-2" />
                  {isSaved ? t('profile.saved') : t('profile.save')}
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
