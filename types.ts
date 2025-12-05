
export interface DateSpot {
  title: string;
  uri: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  groundingLinks?: DateSpot[];
  image?: string;
}

export enum ImageSize {
  OneK = "1K",
  TwoK = "2K",
  FourK = "4K"
}

export interface ConsultationForm {
  name: string;
  email: string;
  topic: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface Profile {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'non-binary';
  location: string;
  distance: number;
  bio: string;
  interests: string[];
  relationshipGoal: 'Serious' | 'Casual' | 'Friendship' | 'Marriage' | 'Not sure';
  religion: string;
  profession: string;
  education: string;
  verificationStatus: boolean;
  lastActive: string;
  imageUrl: string;
  matchPercentage: number;
  
  // Extended Attributes
  smoking?: 'No' | 'Occasionally' | 'Yes';
  drinking?: 'No' | 'Occasionally' | 'Often';
  hasChildren?: 'Yes' | 'No' | 'Open to it';
  height?: number; // cm
  languages?: string[];
}

export interface UserProfile extends Profile {
  email: string;
  isHidden: boolean;
}

export interface Message {
  id: string;
  senderId: string; // 'me' or profileId
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  partnerId: string;
  messages: Message[];
  unreadCount: number;
}
