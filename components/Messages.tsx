
import React, { useState } from 'react';
import { Conversation, Profile } from '../types';
import { Send, User, MoreVertical } from 'lucide-react';

interface MessagesProps {
  conversations: Conversation[];
  profiles: Profile[]; // To look up partner details
  onSendMessage: (conversationId: string, text: string) => void;
}

export const Messages: React.FC<MessagesProps> = ({ conversations, profiles, onSendMessage }) => {
  const [activeConversationId, setActiveConversationId] = useState<string | null>(conversations.length > 0 ? conversations[0].id : null);
  const [inputText, setInputText] = useState('');

  const activeConversation = conversations.find(c => c.id === activeConversationId);
  const activePartner = activeConversation ? profiles.find(p => p.id === activeConversation.partnerId) : null;

  const handleSend = () => {
    if (!inputText.trim() || !activeConversationId) return;
    onSendMessage(activeConversationId, inputText);
    setInputText('');
  };

  return (
    <div className="h-screen pt-20 bg-gray-50 flex flex-col">
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex gap-6 h-full">
        
        {/* Left Sidebar: Conversation List */}
        <div className="w-full md:w-1/3 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-100">
            <h2 className="font-poppins font-bold text-lg text-gray-900">Messages</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                    No matches yet. Start swiping!
                </div>
            ) : (
                conversations.map(conv => {
                  const partner = profiles.find(p => p.id === conv.partnerId);
                  const lastMsg = conv.messages[conv.messages.length - 1];
                  
                  return (
                    <div 
                      key={conv.id}
                      onClick={() => setActiveConversationId(conv.id)}
                      className={`p-4 flex items-center cursor-pointer hover:bg-gray-50 transition-colors border-b border-gray-50 ${activeConversationId === conv.id ? 'bg-pink-50 border-pink-100' : ''}`}
                    >
                      <div className="relative mr-4">
                        <img 
                          src={partner?.imageUrl || 'https://via.placeholder.com/50'} 
                          alt={partner?.name} 
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        {partner?.lastActive === 'Online' && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline mb-1">
                          <h4 className="font-bold text-gray-900 truncate">{partner?.name}</h4>
                          <span className="text-xs text-gray-400">{new Date(lastMsg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </div>
                        <p className={`text-sm truncate ${conv.unreadCount > 0 ? 'font-bold text-gray-800' : 'text-gray-500'}`}>
                          {lastMsg.text}
                        </p>
                      </div>
                      {conv.unreadCount > 0 && (
                        <div className="ml-2 w-5 h-5 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
                          {conv.unreadCount}
                        </div>
                      )}
                    </div>
                  );
                })
            )}
          </div>
        </div>

        {/* Right Panel: Chat Window */}
        <div className="hidden md:flex flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 flex-col overflow-hidden">
          {activeConversation && activePartner ? (
            <>
              {/* Header */}
              <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white z-10">
                <div className="flex items-center">
                  <div className="relative mr-3">
                     <img 
                       src={activePartner.imageUrl} 
                       alt={activePartner.name} 
                       className="w-10 h-10 rounded-full object-cover"
                     />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{activePartner.name}</h3>
                    <span className="text-xs text-green-500 font-medium flex items-center">
                      {activePartner.lastActive === 'Online' ? 'Online Now' : activePartner.lastActive}
                    </span>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreVertical size={20} />
                </button>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                {activeConversation.messages.map(msg => {
                  const isMe = msg.senderId === 'me';
                  return (
                    <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] px-5 py-3 rounded-2xl text-sm ${
                        isMe 
                          ? 'bg-primary text-white rounded-br-none' 
                          : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
                      }`}>
                        {msg.text}
                        <div className={`text-[10px] mt-1 text-right ${isMe ? 'text-pink-100' : 'text-gray-400'}`}>
                           {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white border-t border-gray-100">
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type a message..."
                    className="flex-1 p-3 border border-gray-200 rounded-full focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-gray-50"
                  />
                  <button 
                    onClick={handleSend}
                    disabled={!inputText.trim()}
                    className="p-3 bg-primary hover:bg-pink-600 text-white rounded-full transition-colors disabled:bg-gray-300 shadow-sm"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
              <User size={48} className="mb-4 opacity-20" />
              <p>Select a conversation to start chatting</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
