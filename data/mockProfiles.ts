
import { Profile } from '../types';

const NAMES_MALE = ['Rahul', 'Kevin', 'Jean-Luc', 'David', 'Amit', 'Nicolas', 'Vikram', 'Sameer', 'Jason', 'Michael', 'Arjun', 'Sebastien', 'Yannick', 'Ravi', 'Kiran', 'Oliver', 'Lucas', 'Noah', 'Liam', 'Ethan', 'Mason', 'Logan', 'Aiden', 'Elijah', 'James'];
const NAMES_FEMALE = ['Aisha', 'Sarah', 'Priya', 'Noor', 'Meera', 'Zainab', 'Anjali', 'Fatima', 'Jessica', 'Sophie', 'Marie', 'Chloe', 'Lea', 'Camille', 'Deepika', 'Lakshmi', 'Maya', 'Zara', 'Layla', 'Nora', 'Lily', 'Ava', 'Mia', 'Emma', 'Olivia'];
const LOCATIONS = ['Port Louis', 'Grand Baie', 'Flic en Flac', 'Tamarin', 'Curepipe', 'Quatre Bornes', 'Rose Hill', 'Vacoas', 'Mahebourg', 'Goodlands', 'Bel Air', 'Triolet'];
const PROFESSIONS = ['Architect', 'Software Engineer', 'Marketing', 'Chef', 'Teacher', 'Designer', 'Scuba Instructor', 'Student', 'CEO', 'Pharmacist', 'Doctor', 'Lawyer', 'Accountant', 'Artist', 'Writer', 'Nurse', 'Pilot', 'Entrepreneur'];
const INTERESTS = ['Hiking', 'Foodie', 'Beach', 'Music', 'Tech', 'Coffee', 'Yoga', 'Swimming', 'Travel', 'Surfing', 'Nature', 'Cooking', 'Reading', 'Art', 'Tea', 'Fashion', 'Culture', 'Design', 'Diving', 'Ocean', 'Business', 'Family', 'Movies', 'Gaming', 'Fitness', 'Photography'];
const RELIGIONS = ['Hindu', 'Muslim', 'Christian', 'Catholic', 'Buddhist', 'Spiritual', 'None'];
const GOALS = ['Serious', 'Marriage', 'Casual', 'Friendship', 'Not sure'];

const getRandom = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const getRandomSubarray = <T>(arr: T[], n: number): T[] => {
    const shuffled = arr.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, n);
};

export const generateMockProfiles = (count: number = 100): Profile[] => {
  return Array.from({ length: count }, (_, i) => {
    const isFemale = Math.random() > 0.5;
    const gender = isFemale ? 'female' : 'male';
    const name = getRandom(isFemale ? NAMES_FEMALE : NAMES_MALE);
    const age = Math.floor(Math.random() * (55 - 18 + 1)) + 18;
    const location = getRandom(LOCATIONS);
    
    // Generate a consistent-ish image based on gender and index to avoid broken links
    // Using simple unsplash keywords
    const imgKeyword = isFemale ? 'woman' : 'man';
    const imageUrl = `https://source.unsplash.com/random/800x800/?portrait,${imgKeyword},${i}`; 
    // Note: source.unsplash is deprecated/unreliable in some contexts, using specific reliable IDs effectively requires a list. 
    // Fallback to a placeholder service or a fixed list if needed. 
    // For this demo, I'll use a specific set of IDs cycled to ensure they load.
    
    const UNSPLASH_IDS = [
        '1494790108377-be9c29b29330', '1500648767791-00dcc994a43e', '1517841905240-472988babdf9', '1506794778202-cad84cf45f1d',
        '1534528741775-53994a69daeb', '1531123897727-8f129e1688ce', '1519085360753-af0119f7cbe7', '1529626455594-4ff0802cfb7e',
        '1472099645785-5658abf4ff4e', '1544005313-94ddf0286df2', '1507003211169-0a1dd7228f2d', '1500917293891-ef795e70e1f6',
        '1513207565459-d7f36bfa1222', '1492562080023-ab3db95bfbce', '1524250502761-1ac6f2e30d43', '1488426862026-3ee34a7d66df'
    ];
    
    const finalImage = `https://images.unsplash.com/photo-${UNSPLASH_IDS[i % UNSPLASH_IDS.length]}?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80`;

    return {
      id: (i + 1).toString(),
      name,
      age,
      gender,
      location,
      distance: Math.floor(Math.random() * 45) + 1,
      bio: `Hi, I'm ${name}. I love ${getRandom(INTERESTS).toLowerCase()} and exploring Mauritius.`,
      interests: getRandomSubarray(INTERESTS, 3),
      relationshipGoal: getRandom(GOALS) as any,
      religion: getRandom(RELIGIONS),
      profession: getRandom(PROFESSIONS),
      education: getRandom(['High School', 'Diploma', 'Bachelors', 'Masters', 'PhD']),
      verificationStatus: Math.random() > 0.3,
      lastActive: Math.random() > 0.7 ? 'Online' : 'Today',
      imageUrl: finalImage,
      matchPercentage: Math.floor(Math.random() * (99 - 60 + 1)) + 60,
      smoking: getRandom(['No', 'Occasionally', 'Yes']) as any,
      drinking: getRandom(['No', 'Occasionally', 'Often']) as any,
      hasChildren: getRandom(['No', 'Yes', 'Open to it']) as any,
      height: Math.floor(Math.random() * (190 - 150 + 1)) + 150,
      languages: getRandomSubarray(['English', 'French', 'Creole', 'Hindi'], 2)
    };
  });
};

export const MOCK_PROFILES = generateMockProfiles(100);
