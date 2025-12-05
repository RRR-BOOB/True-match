
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Heart, X, RotateCcw, MapPin, Briefcase, GraduationCap, CheckCircle, Star, Filter, Shield, SlidersHorizontal, ChevronDown, ChevronUp, Undo2 } from 'lucide-react';
import { Profile } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface BrowseMatchesProps {
  profiles: Profile[];
  onAction: (profileId: string, action: 'approve' | 'reject') => void;
}

const LOCATIONS = ['All', 'Port Louis', 'Grand Baie', 'Flic en Flac', 'Tamarin', 'Curepipe', 'Quatre Bornes', 'Rose Hill', 'Vacoas', 'Mahebourg'];
const RELATIONSHIP_GOALS = ['All', 'Serious', 'Marriage', 'Casual', 'Friendship'];

export const BrowseMatches: React.FC<BrowseMatchesProps> = ({ profiles, onAction }) => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewedIds, setViewedIds] = useState<string[]>([]);
  const [history, setHistory] = useState<{id: string, action: 'approve' | 'reject'}[]>([]);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  
  // Undo Snackbar State
  const [undoSnackbar, setUndoSnackbar] = useState<{show: boolean, action: 'approve' | 'reject', name: string} | null>(null);
  const undoTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Define categories inside component to use translation hook
  const CATEGORIES = [
    { id: 'all', label: t('browse.allMatches'), icon: <Heart size={16} /> },
    { id: 'nearby', label: t('browse.nearby'), icon: <MapPin size={16} /> },
    { id: 'age', label: t('browse.ageMatch'), icon: <Star size={16} /> },
    { id: 'serious', label: t('browse.serious'), icon: <Briefcase size={16} /> },
    { id: 'verified', label: t('browse.verified'), icon: <Shield size={16} /> },
    { id: 'online', label: t('browse.online'), icon: <CheckCircle size={16} /> },
  ];

  // Comprehensive Filter State
  const [filters, setFilters] = useState({
    minAge: 18,
    maxAge: 60,
    location: 'All',
    maxDistance: 50,
    lookingFor: 'All',
    verifiedOnly: false
  });

  // Effect: When Category Changes, update filters to match preset
  useEffect(() => {
    switch (activeCategory) {
      case 'all':
        setFilters(prev => ({ ...prev, minAge: 18, maxAge: 60, location: 'All', maxDistance: 50, lookingFor: 'All', verifiedOnly: false }));
        break;
      case 'nearby':
        setFilters(prev => ({ ...prev, maxDistance: 10 }));
        break;
      case 'age':
        setFilters(prev => ({ ...prev, minAge: 25, maxAge: 35 })); // Mock "Age Match" logic
        break;
      case 'serious':
        setFilters(prev => ({ ...prev, lookingFor: 'Serious' }));
        break;
      case 'verified':
        setFilters(prev => ({ ...prev, verifiedOnly: true }));
        break;
      case 'online':
        // Note: 'Online' isn't in filter state directly, handled in main filter logic
        break;
    }
  }, [activeCategory]);

  // Main Filter Logic
  const getFilteredProfiles = useCallback(() => {
    let filtered = profiles.filter(p => !viewedIds.includes(p.id));

    // 1. Age
    filtered = filtered.filter(p => p.age >= filters.minAge && p.age <= filters.maxAge);
    
    // 2. Location
    if (filters.location !== 'All') {
      filtered = filtered.filter(p => p.location === filters.location);
    }

    // 3. Distance
    filtered = filtered.filter(p => p.distance <= filters.maxDistance);

    // 4. Looking For
    if (filters.lookingFor !== 'All') {
        if (filters.lookingFor === 'Serious') {
            filtered = filtered.filter(p => p.relationshipGoal === 'Serious' || p.relationshipGoal === 'Marriage');
        } else {
            filtered = filtered.filter(p => p.relationshipGoal === filters.lookingFor);
        }
    }

    // 5. Verified
    if (filters.verifiedOnly) {
      filtered = filtered.filter(p => p.verificationStatus);
    }

    // Special Category Logic for 'online'
    if (activeCategory === 'online') {
      filtered = filtered.filter(p => p.lastActive === 'Online');
    }

    return filtered;
  }, [filters, activeCategory, viewedIds, profiles]);

  const currentDeck = getFilteredProfiles();
  const currentProfile = currentDeck.length > 0 ? currentDeck[0] : null;

  // Actions
  const handleAction = useCallback((action: 'approve' | 'reject') => {
    if (!currentProfile) return;
    setHistory(prev => [...prev, { id: currentProfile.id, action }]);
    setViewedIds(prev => [...prev, currentProfile.id]);
    onAction(currentProfile.id, action);

    // Trigger Snackbar
    if (undoTimeoutRef.current) clearTimeout(undoTimeoutRef.current);
    setUndoSnackbar({ show: true, action, name: currentProfile.name });
    undoTimeoutRef.current = setTimeout(() => {
        setUndoSnackbar(null);
    }, 4000);

  }, [currentProfile, onAction]);

  const handleUndo = () => {
    if (history.length === 0) return;
    const lastAction = history[history.length - 1];
    setViewedIds(prev => prev.filter(id => id !== lastAction.id));
    setHistory(prev => prev.slice(0, -1));

    // Hide snackbar immediately
    setUndoSnackbar(null);
    if (undoTimeoutRef.current) clearTimeout(undoTimeoutRef.current);
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Enter') handleAction('approve');
      if (e.key === 'ArrowLeft' || e.key === 'Backspace') handleAction('reject');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleAction]);

  // Clean up timeout
  useEffect(() => {
      return () => {
          if (undoTimeoutRef.current) clearTimeout(undoTimeoutRef.current);
      }
  }, []);

  const removeFilter = (key: keyof typeof filters, defaultValue: any) => {
    setFilters(prev => ({ ...prev, [key]: defaultValue }));
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12 relative">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Top Active Filters Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6 border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
           <div className="flex flex-wrap items-center gap-2 flex-1">
             <div className="flex items-center text-gray-500 text-sm font-medium mr-2">
               <Filter size={18} className="mr-2" />
               <span className="hidden sm:inline">{t('browse.activeFilters')}:</span>
             </div>
             
             {/* Dynamic Filter Chips */}
             {(filters.minAge !== 18 || filters.maxAge !== 60) && (
               <button onClick={() => { setFilters(prev => ({...prev, minAge: 18, maxAge: 60})) }} className="inline-flex items-center px-3 py-1 bg-pink-50 text-primary text-xs font-bold rounded-full border border-pink-100 hover:bg-pink-100">
                 {filters.minAge}-{filters.maxAge} <X size={12} className="ml-1" />
               </button>
             )}
             
             {filters.location !== 'All' && (
               <button onClick={() => removeFilter('location', 'All')} className="inline-flex items-center px-3 py-1 bg-pink-50 text-primary text-xs font-bold rounded-full border border-pink-100 hover:bg-pink-100">
                 {filters.location} <X size={12} className="ml-1" />
               </button>
             )}

             {filters.lookingFor !== 'All' && (
               <button onClick={() => removeFilter('lookingFor', 'All')} className="inline-flex items-center px-3 py-1 bg-pink-50 text-primary text-xs font-bold rounded-full border border-pink-100 hover:bg-pink-100">
                 {filters.lookingFor} <X size={12} className="ml-1" />
               </button>
             )}

             {filters.verifiedOnly && (
               <button onClick={() => removeFilter('verifiedOnly', false)} className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full border border-blue-100 hover:bg-blue-100">
                 {t('browse.verifiedOnly')} <X size={12} className="ml-1" />
               </button>
             )}

             {filters.maxDistance < 50 && (
                <button onClick={() => removeFilter('maxDistance', 50)} className="inline-flex items-center px-3 py-1 bg-pink-50 text-primary text-xs font-bold rounded-full border border-pink-100 hover:bg-pink-100">
                  &lt; {filters.maxDistance}km <X size={12} className="ml-1" />
                </button>
             )}

             {/* If no filters are active */}
             {filters.minAge === 18 && filters.maxAge === 60 && filters.location === 'All' && filters.lookingFor === 'All' && !filters.verifiedOnly && filters.maxDistance === 50 && (
               <span className="text-gray-400 text-xs italic">{t('browse.noFilters')}</span>
             )}
           </div>

           <button 
             onClick={() => setShowFilterPanel(!showFilterPanel)}
             className={`flex items-center space-x-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${showFilterPanel ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50'}`}
           >
             <SlidersHorizontal size={16} />
             <span>{showFilterPanel ? t('browse.hideFilters') : t('browse.moreFilters')}</span>
             {showFilterPanel ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
           </button>
        </div>

        {/* Collapsible Filter Panel */}
        {showFilterPanel && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-6 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Age Range */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">{t('browse.ageRange')} ({filters.minAge} - {filters.maxAge})</label>
                <div className="flex items-center space-x-2">
                   <input 
                    type="range" min="18" max="60" 
                    value={filters.minAge} 
                    onChange={(e) => setFilters(prev => ({...prev, minAge: Math.min(parseInt(e.target.value), filters.maxAge - 1)}))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                   />
                   <input 
                    type="range" min="18" max="60" 
                    value={filters.maxAge} 
                    onChange={(e) => setFilters(prev => ({...prev, maxAge: Math.max(parseInt(e.target.value), filters.minAge + 1)}))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                   />
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">{t('browse.location')}</label>
                <select 
                  value={filters.location}
                  onChange={(e) => setFilters(prev => ({...prev, location: e.target.value}))}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none text-sm bg-white"
                >
                  {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                </select>
              </div>

              {/* Distance */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">{t('browse.maxDistance')}: {filters.maxDistance}km</label>
                <input 
                  type="range" min="5" max="50" step="5"
                  value={filters.maxDistance}
                  onChange={(e) => setFilters(prev => ({...prev, maxDistance: parseInt(e.target.value)}))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              {/* Looking For */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">{t('browse.lookingFor')}</label>
                <select 
                  value={filters.lookingFor}
                  onChange={(e) => setFilters(prev => ({...prev, lookingFor: e.target.value}))}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none text-sm bg-white"
                >
                  {RELATIONSHIP_GOALS.map(goal => <option key={goal} value={goal}>{goal}</option>)}
                </select>
              </div>

              {/* Verified Toggle */}
              <div className="flex items-center h-full pt-4">
                 <label className="flex items-center space-x-3 cursor-pointer">
                   <div className="relative">
                     <input 
                       type="checkbox" 
                       className="sr-only" 
                       checked={filters.verifiedOnly} 
                       onChange={() => setFilters(prev => ({...prev, verifiedOnly: !prev.verifiedOnly}))} 
                     />
                     <div className={`block w-10 h-6 rounded-full transition-colors ${filters.verifiedOnly ? 'bg-primary' : 'bg-gray-300'}`}></div>
                     <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform transform ${filters.verifiedOnly ? 'translate-x-4' : 'translate-x-0'}`}></div>
                   </div>
                   <span className="text-sm font-medium text-gray-700">{t('browse.verifiedOnly')}</span>
                 </label>
              </div>

            </div>
            
            <div className="mt-6 flex justify-end pt-4 border-t border-gray-100">
               <button 
                 onClick={() => setFilters({ minAge: 18, maxAge: 60, location: 'All', maxDistance: 50, lookingFor: 'All', verifiedOnly: false })}
                 className="text-gray-500 text-sm hover:text-red-500 font-medium mr-4"
               >
                 {t('browse.reset')}
               </button>
               <button 
                 onClick={() => setShowFilterPanel(false)}
                 className="bg-primary text-white px-6 py-2 rounded-lg font-bold shadow-md hover:bg-pink-600 transition-colors"
               >
                 {t('browse.apply')}
               </button>
            </div>
          </div>
        )}

        {/* Categories */}
        <div className="flex overflow-x-auto pb-4 gap-3 no-scrollbar mb-4">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                activeCategory === cat.id 
                  ? 'bg-primary text-white shadow-md transform scale-105' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Main Card Area */}
        <div className="flex justify-center items-start min-h-[500px]">
          {currentProfile ? (
            <div className="w-full max-w-md relative group animate-fade-in">
              {/* Card Container */}
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 transition-all duration-300">
                
                {/* Image Section */}
                <div className="relative h-[450px]">
                  <img 
                    src={currentProfile.imageUrl} 
                    alt={currentProfile.name} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  
                  {/* Overlay Info */}
                  <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                    <div className="flex items-center space-x-2 mb-1">
                      <h2 className="text-3xl font-poppins font-bold">{currentProfile.name}, {currentProfile.age}</h2>
                      {currentProfile.verificationStatus && (
                        <Shield className="text-blue-400 fill-current" size={20} />
                      )}
                    </div>
                    <div className="flex items-center text-white/90 text-sm mb-2">
                      <MapPin size={14} className="mr-1" />
                      {currentProfile.location} • {currentProfile.distance} {t('browse.kmAway')}
                    </div>
                    
                    {/* Compatibility Match Tag */}
                    <div className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/30 mb-2">
                      {currentProfile.matchPercentage}% {t('browse.match')}
                    </div>
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-6 space-y-4">
                  {/* Bio */}
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {currentProfile.bio}
                  </p>

                  {/* Info Grid */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center text-gray-700">
                      <Briefcase size={16} className="text-gray-400 mr-2" />
                      {currentProfile.profession}
                    </div>
                    <div className="flex items-center text-gray-700">
                      <GraduationCap size={16} className="text-gray-400 mr-2" />
                      {currentProfile.education}
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Heart size={16} className="text-gray-400 mr-2" />
                      {currentProfile.relationshipGoal}
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Star size={16} className="text-gray-400 mr-2" />
                      {currentProfile.religion}
                    </div>
                  </div>

                  {/* Interests Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {currentProfile.interests.map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center items-center space-x-6 mt-8">
                <button 
                  onClick={() => handleAction('reject')}
                  className="w-16 h-16 bg-white border border-gray-200 text-gray-400 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 hover:text-red-500 hover:border-red-200 transition-all transform hover:scale-110 focus:outline-none"
                  aria-label="Reject"
                >
                  <X size={32} />
                </button>
                
                <button 
                  onClick={handleUndo}
                  disabled={history.length === 0}
                  className="w-10 h-10 bg-white border border-gray-200 text-yellow-500 rounded-full shadow-md flex items-center justify-center hover:bg-yellow-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Undo"
                >
                  <RotateCcw size={18} />
                </button>

                <button 
                  onClick={() => handleAction('approve')}
                  className="w-16 h-16 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-pink-600 hover:shadow-xl transition-all transform hover:scale-110 focus:outline-none"
                  aria-label="Approve"
                >
                  <Heart size={32} fill="currentColor" />
                </button>
              </div>
            </div>
          ) : (
            // Empty State
            <div className="text-center py-20 bg-white rounded-3xl shadow-lg border border-gray-100 p-8 max-w-md w-full animate-fade-in">
              <div className="bg-pink-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={40} className="text-primary opacity-50" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{t('browse.noProfiles')}</h3>
              <p className="text-gray-500 mb-8">
                {t('browse.noProfilesDesc')}
              </p>
              <button 
                onClick={() => { setActiveCategory('all'); setFilters({ minAge: 18, maxAge: 60, location: 'All', maxDistance: 50, lookingFor: 'All', verifiedOnly: false }); }}
                className="px-6 py-3 bg-primary text-white font-bold rounded-full hover:bg-pink-600 transition-colors"
              >
                {t('browse.clearFilters')}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Undo Snackbar Notification */}
      {undoSnackbar && (
          <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full shadow-xl flex items-center space-x-4 z-50 animate-fade-in">
              <div className="flex items-center text-sm">
                  {undoSnackbar.action === 'approve' ? (
                      <>
                          <div className="bg-green-500 rounded-full p-1 mr-2"><Heart size={10} fill="white" /></div>
                          <span>You liked <span className="font-bold">{undoSnackbar.name}</span></span>
                      </>
                  ) : (
                      <>
                          <div className="bg-red-500 rounded-full p-1 mr-2"><X size={10} /></div>
                          <span>You passed on <span className="font-bold">{undoSnackbar.name}</span></span>
                      </>
                  )}
              </div>
              <div className="h-4 w-px bg-gray-700"></div>
              <button 
                  onClick={handleUndo} 
                  className="text-primary font-bold text-sm hover:text-pink-400 flex items-center transition-colors"
              >
                  <Undo2 size={14} className="mr-1" /> Undo
              </button>
          </div>
      )}
    </div>
  );
};
