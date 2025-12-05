import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, MessageCircle, Map, UserCheck, Heart, ChevronDown, Loader2 } from 'lucide-react';
import { getLoveAdvice, findDateSpots, rewriteMessage, reviewProfile } from '../services/geminiService';
import { ChatMessage, UserProfile } from '../types';

interface AICompanionProps {
  userProfile?: UserProfile;
  mode?: 'widget' | 'page';
}

type FeatureMode = 'chat' | 'date-ideas' | 'message-helper' | 'profile-coach';

export const AICompanion: React.FC<AICompanionProps> = ({ userProfile, mode = 'widget' }) => {
  const [isOpen, setIsOpen] = useState(mode === 'page');
  const [featureMode, setFeatureMode] = useState<FeatureMode>('chat');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "Hello! I'm your True Match AI Companion. How can I help you today?" }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    setIsLoading(true);
    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    try {
      let responseText = '';
      let links = undefined;

      switch (featureMode) {
        case 'chat':
          responseText = await getLoveAdvice(userMsg.content, messages.map(m => m.content));
          break;
        case 'date-ideas':
          const result = await findDateSpots(userMsg.content);
          responseText = result.text;
          links = result.links;
          break;
        case 'message-helper':
          responseText = await rewriteMessage(userMsg.content, 'Confident');
          responseText = `Here is a confident version:\n"${responseText}"`;
          break;
        case 'profile-coach':
           // If user asks to review, we use the profile. Otherwise treat as chat about profile
           if (userMsg.content.toLowerCase().includes('review') && userProfile) {
             responseText = await reviewProfile(userProfile);
           } else {
             responseText = await getLoveAdvice(`About dating profile: ${userMsg.content}`, []);
           }
           break;
      }
      
      setMessages(prev => [...prev, { role: 'model', content: responseText, groundingLinks: links }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', content: "I'm having trouble connecting right now." }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Quick Actions
  const handleQuickAction = (action: string) => {
    if (action === 'review-profile' && userProfile) {
      setFeatureMode('profile-coach');
      setInput('Please review my profile.');
      // Auto send in next tick
      setTimeout(() => {
         // handleSend(); // Logic to trigger send needs input state, better to call logic directly
         // We'll just set input for user to confirm or simulate send:
         setIsLoading(true);
         setMessages(prev => [...prev, { role: 'user', content: "Review my profile" }]);
         reviewProfile(userProfile).then(text => {
            setMessages(prev => [...prev, { role: 'model', content: text }]);
            setIsLoading(false);
         });
      }, 100);
    } else if (action === 'date-idea') {
      setFeatureMode('date-ideas');
      setInput('Suggest a romantic dinner in Grand Baie');
    }
  };

  const isWidget = mode === 'widget';
  
  if (isWidget && !isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-primary to-pink-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform z-50"
      >
        <Sparkles size={24} />
      </button>
    );
  }

  return (
    <div className={isWidget ? "fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 border border-gray-100 animate-scale-up" : "w-full max-w-4xl mx-auto h-[700px] bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col"}>
      
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-pink-600 p-4 flex justify-between items-center text-white">
        <div className="flex items-center">
          <Sparkles size={20} className="mr-2" />
          <span className="font-bold font-poppins">AI Companion</span>
        </div>
        {isWidget && (
          <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded transition-colors">
            <X size={20} />
          </button>
        )}
      </div>

      {/* Mode Selector */}
      <div className="flex p-2 bg-gray-50 gap-2 overflow-x-auto no-scrollbar border-b border-gray-100">
        {[
          { id: 'chat', label: 'Chat', icon: <MessageCircle size={14} /> },
          { id: 'date-ideas', label: 'Dates', icon: <Map size={14} /> },
          { id: 'message-helper', label: 'Msgs', icon: <Send size={14} /> },
          { id: 'profile-coach', label: 'Coach', icon: <UserCheck size={14} /> },
        ].map(m => (
          <button
            key={m.id}
            onClick={() => setFeatureMode(m.id as FeatureMode)}
            className={`flex items-center px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
              featureMode === m.id ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            {m.icon} <span className="ml-1">{m.label}</span>
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
              msg.role === 'user' 
                ? 'bg-pink-50 text-gray-800 rounded-br-none border border-pink-100' 
                : 'bg-gray-50 text-gray-800 rounded-bl-none border border-gray-100'
            }`}>
              <div className="whitespace-pre-line">{msg.content}</div>
              {msg.groundingLinks && (
                <div className="mt-2 pt-2 border-t border-gray-200/50 flex flex-wrap gap-2">
                  {msg.groundingLinks.map((link, i) => (
                    <a key={i} href={link.uri} target="_blank" rel="noreferrer" className="text-xs text-primary underline flex items-center">
                      <Map size={10} className="mr-1" /> {link.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-50 p-3 rounded-2xl rounded-bl-none border border-gray-100">
              <Loader2 className="animate-spin text-primary" size={16} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Actions (Only show if empty or last msg was model) */}
      {!isLoading && messages.length < 3 && (
        <div className="px-4 py-2 flex flex-wrap gap-2">
          {featureMode === 'profile-coach' && (
             <button onClick={() => handleQuickAction('review-profile')} className="text-xs bg-purple-50 text-purple-600 px-3 py-1 rounded-full border border-purple-100 hover:bg-purple-100">
               Review my profile
             </button>
          )}
           {featureMode === 'date-ideas' && (
             <button onClick={() => handleQuickAction('date-idea')} className="text-xs bg-orange-50 text-orange-600 px-3 py-1 rounded-full border border-orange-100 hover:bg-orange-100">
               Dinner ideas
             </button>
          )}
        </div>
      )}

      {/* Input */}
      <div className="p-3 border-t border-gray-100 bg-gray-50">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={
              featureMode === 'chat' ? "Ask me anything..." :
              featureMode === 'date-ideas' ? "Type budget, location..." :
              featureMode === 'message-helper' ? "Paste message to rewrite..." :
              "Ask about your profile..."
            }
            className="w-full pl-4 pr-12 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm bg-white"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 p-1.5 bg-primary text-white rounded-lg hover:bg-pink-600 disabled:opacity-50 transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
        <p className="text-[10px] text-gray-400 text-center mt-2">
          AI guidance only. Please use your own judgment.
        </p>
      </div>
    </div>
  );
};
