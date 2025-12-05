
import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { GeminiTools } from './components/GeminiTools';
import { Consultation } from './components/Consultation';
import { Contact } from './components/Contact';
import { Help } from './components/Help';
import { Footer } from './components/Footer';
import { BrowseMatches } from './components/BrowseMatches';
import { MyProfile } from './components/MyProfile';
import { Messages } from './components/Messages';
import { AICompanion } from './components/AICompanion';
import { MOCK_PROFILES } from './data/mockProfiles';
import { UserProfile, Conversation } from './types';
import { LanguageProvider } from './contexts/LanguageContext';

// Mock Initial User State
const INITIAL_USER: UserProfile = {
  id: 'me',
  name: 'Guest User',
  email: 'test@example.com',
  age: 28,
  gender: 'female',
  location: 'Grand Baie',
  distance: 0,
  bio: 'Just joined True Match! Excited to meet new people.',
  interests: ['Beach', 'Travel'],
  relationshipGoal: 'Serious',
  religion: 'Hindu',
  profession: 'Professional',
  education: 'Bachelors',
  verificationStatus: true,
  lastActive: 'Online',
  imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  matchPercentage: 0,
  isHidden: false,
  smoking: 'No',
  drinking: 'Occasionally',
  hasChildren: 'No',
  height: 165
};

function MainApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState('browse');
  
  // App State
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_USER);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [matches, setMatches] = useState<string[]>([]); // list of profile IDs approved

  // Initial Logic on Login
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setActivePage('browse');
    window.scrollTo(0, 0);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    window.scrollTo(0, 0);
  };

  const handleSaveProfile = (updatedProfile: UserProfile) => {
    setUserProfile(updatedProfile);
  };

  const handleMatchAction = (profileId: string, action: 'approve' | 'reject') => {
    if (action === 'approve') {
      // Simulate a match logic (e.g., 50% chance of immediate match for demo)
      const isMatch = Math.random() > 0.5;
      
      if (isMatch) {
         setMatches(prev => [...prev, profileId]);
         
         // Create conversation if it doesn't exist
         if (!conversations.find(c => c.partnerId === profileId)) {
            const partner = MOCK_PROFILES.find(p => p.id === profileId);
            const newConv: Conversation = {
                id: `conv_${profileId}`,
                partnerId: profileId,
                messages: [{
                    id: `msg_${Date.now()}`,
                    senderId: profileId,
                    text: `Hi ${userProfile.name}, nice to match with you! 👋`,
                    timestamp: new Date().toISOString()
                }],
                unreadCount: 1
            };
            setConversations(prev => [newConv, ...prev]);
         }
      }
    }
  };

  const handleSendMessage = (conversationId: string, text: string) => {
    setConversations(prev => prev.map(conv => {
        if (conv.id === conversationId) {
            return {
                ...conv,
                messages: [...conv.messages, {
                    id: `msg_${Date.now()}`,
                    senderId: 'me',
                    text: text,
                    timestamp: new Date().toISOString()
                }]
            };
        }
        return conv;
    }));
  };

  return (
    <div className="antialiased text-gray-800 bg-white selection:bg-pink-100 selection:text-pink-900">
      <Navigation 
        isLoggedIn={isLoggedIn} 
        onLogout={handleLogout} 
        activePage={activePage}
        setActivePage={setActivePage}
      />
      
      <main>
        {isLoggedIn ? (
          <>
            {activePage === 'browse' && (
              <BrowseMatches 
                profiles={MOCK_PROFILES} 
                onAction={handleMatchAction} 
              />
            )}
            {activePage === 'profile' && (
              <MyProfile 
                userProfile={userProfile} 
                onSave={handleSaveProfile} 
              />
            )}
            {activePage === 'messages' && (
              <Messages 
                conversations={conversations} 
                profiles={MOCK_PROFILES} 
                onSendMessage={handleSendMessage} 
              />
            )}
            {activePage === 'ai-companion' && (
              <div className="pt-24 pb-12 px-4 bg-gray-50 min-h-screen">
                <AICompanion userProfile={userProfile} mode="page" />
              </div>
            )}
            
            {/* Always show widget if not on the dedicated page */}
            {activePage !== 'ai-companion' && (
               <AICompanion userProfile={userProfile} mode="widget" />
            )}
          </>
        ) : (
          <>
            <Hero onLoginSuccess={handleLoginSuccess} />
            <About />
            <GeminiTools />
            <Consultation />
            <Help />
            <Contact />
          </>
        )}
      </main>
      
      {!isLoggedIn && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}
