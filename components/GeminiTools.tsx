import React, { useState } from 'react';
import { Sparkles, Map, MessageCircle, Image as ImageIcon, Send, Search, Loader2 } from 'lucide-react';
import { getLoveAdvice, findDateSpots, searchDateIdeas, generateDateImage } from '../services/geminiService';
import { ImageSize, ChatMessage } from '../types';

export const GeminiTools: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'maps' | 'image' | 'search'>('chat');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "Hello! I'm your True Match Love Coach. Ask me anything about dating in Mauritius or how to break the ice!" }
  ]);

  // Image State
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<ImageSize>(ImageSize.OneK);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    setIsLoading(true);
    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    try {
      if (activeTab === 'chat') {
        const text = await getLoveAdvice(userMsg.content, messages.map(m => m.content));
        setMessages(prev => [...prev, { role: 'model', content: text }]);
      } 
      else if (activeTab === 'maps') {
        const { text, links } = await findDateSpots(userMsg.content);
        setMessages(prev => [...prev, { role: 'model', content: text, groundingLinks: links }]);
      }
      else if (activeTab === 'search') {
        const { text, links } = await searchDateIdeas(userMsg.content);
        setMessages(prev => [...prev, { role: 'model', content: text, groundingLinks: links }]);
      }
      else if (activeTab === 'image') {
        const imgUrl = await generateDateImage(userMsg.content, imageSize);
        if (imgUrl) {
            setGeneratedImage(imgUrl);
            setMessages(prev => [...prev, { role: 'model', content: "Here is your vision of a perfect date in Mauritius.", image: imgUrl }]);
        } else {
            setMessages(prev => [...prev, { role: 'model', content: "Sorry, I couldn't generate that image. Please try a different description." }]);
        }
      }
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', content: "An error occurred. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-tools" className="py-20 bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-md mb-4">
            <Sparkles className="text-purple-500 mr-2" />
            <span className="font-bold text-gray-800">Powered by Gemini AI</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-gray-900">Your AI Dating Companion</h2>
          <p className="text-gray-600 mt-4">Plan dates, get advice, or visualize your future together.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row min-h-[600px]">
          {/* Sidebar */}
          <div className="w-full md:w-1/4 bg-gray-50 border-r border-gray-100 p-4">
            <h3 className="font-bold text-gray-700 mb-4 px-2">Tools</h3>
            <div className="space-y-2">
              <button 
                onClick={() => setActiveTab('chat')} 
                className={`w-full flex items-center p-3 rounded-lg transition-colors ${activeTab === 'chat' ? 'bg-primary text-white shadow-md' : 'text-gray-600 hover:bg-gray-200'}`}
              >
                <MessageCircle size={18} className="mr-2" /> Love Coach
              </button>
              <button 
                onClick={() => setActiveTab('maps')} 
                className={`w-full flex items-center p-3 rounded-lg transition-colors ${activeTab === 'maps' ? 'bg-primary text-white shadow-md' : 'text-gray-600 hover:bg-gray-200'}`}
              >
                <Map size={18} className="mr-2" /> Date Spot Finder
              </button>
              <button 
                onClick={() => setActiveTab('search')} 
                className={`w-full flex items-center p-3 rounded-lg transition-colors ${activeTab === 'search' ? 'bg-primary text-white shadow-md' : 'text-gray-600 hover:bg-gray-200'}`}
              >
                <Search size={18} className="mr-2" /> Event Search
              </button>
              <button 
                onClick={() => setActiveTab('image')} 
                className={`w-full flex items-center p-3 rounded-lg transition-colors ${activeTab === 'image' ? 'bg-primary text-white shadow-md' : 'text-gray-600 hover:bg-gray-200'}`}
              >
                <ImageIcon size={18} className="mr-2" /> Dream Date Vision
              </button>
            </div>
            
            {activeTab === 'image' && (
               <div className="mt-8 border-t border-gray-200 pt-4">
                 <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Image Quality</label>
                 <select 
                   value={imageSize} 
                   onChange={(e) => setImageSize(e.target.value as ImageSize)}
                   className="w-full p-2 border rounded text-sm bg-white"
                 >
                   <option value={ImageSize.OneK}>Standard (1K)</option>
                   <option value={ImageSize.TwoK}>High (2K)</option>
                   <option value={ImageSize.FourK}>Ultra (4K)</option>
                 </select>
               </div>
            )}
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col h-[600px] md:h-auto">
            {/* Messages Display */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-white scroll-smooth">
              {messages.filter(m => {
                  // Only show relevant messages to keep context clear (optional, but good for UX)
                  return true; 
              }).map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl ${
                    msg.role === 'user' 
                      ? 'bg-gradient-to-r from-primary to-pink-600 text-white rounded-br-none' 
                      : 'bg-white border border-gray-200 shadow-sm text-gray-800 rounded-bl-none'
                  }`}>
                     {msg.image ? (
                        <div className="space-y-2">
                            <p>{msg.content}</p>
                            <img src={msg.image} alt="Generated date" className="rounded-lg shadow-md max-w-full" />
                        </div>
                     ) : (
                         <div className="prose prose-sm max-w-none text-current">
                             {/* Simple markdown-like rendering for line breaks */}
                             {msg.content.split('\n').map((line, i) => <p key={i} className="mb-1">{line}</p>)}
                         </div>
                     )}

                     {/* Grounding Links */}
                     {msg.groundingLinks && msg.groundingLinks.length > 0 && (
                       <div className="mt-3 pt-3 border-t border-gray-200/20">
                         <p className="text-xs font-bold opacity-70 mb-2 uppercase">Sources & Places:</p>
                         <div className="flex flex-wrap gap-2">
                           {msg.groundingLinks.map((link, i) => (
                             <a 
                               key={i} 
                               href={link.uri} 
                               target="_blank" 
                               rel="noopener noreferrer"
                               className="inline-flex items-center px-2 py-1 rounded bg-white/20 hover:bg-white/30 text-xs transition-colors border border-current"
                             >
                               <Map size={10} className="mr-1" />
                               {link.title}
                             </a>
                           ))}
                         </div>
                       </div>
                     )}
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex justify-start">
                   <div className="bg-white border border-gray-200 shadow-sm p-4 rounded-2xl rounded-bl-none flex items-center">
                     <Loader2 className="animate-spin text-primary mr-2" size={20} />
                     <span className="text-gray-500 text-sm">Thinking...</span>
                   </div>
                 </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-gray-50 border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={
                    activeTab === 'chat' ? "Ask for advice..." :
                    activeTab === 'maps' ? "Find a romantic spot in Grand Baie..." :
                    activeTab === 'search' ? "Find events this weekend..." :
                    "Describe your dream date..."
                  }
                  className="flex-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm bg-white"
                  disabled={isLoading}
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="bg-primary hover:bg-pink-600 disabled:bg-pink-300 text-white p-3 rounded-xl transition-colors shadow-sm flex items-center justify-center min-w-[3rem]"
                >
                  {isLoading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-2 text-center">
                Gemini can make mistakes. Please double-check important info.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};