import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ImageSize, UserProfile, Profile } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

/**
 * Chat with the Love Coach AI using gemini-3-pro-preview.
 * Focuses on relationship advice and conversation starters.
 */
export const getLoveAdvice = async (message: string, history: string[]): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: "You are a friendly and helpful relationship coach for 'True Match Mauritius'. Your goal is to help users find love. Your responses must be very short, strictly less than one paragraph. Be warm, encouraging, and enthusiastic. Never mention that you are an AI, a bot, or a language model.",
      },
    });

    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "I couldn't generate advice at the moment.";
  } catch (error) {
    console.error("Error fetching love advice:", error);
    return "Sorry, I'm having trouble connecting to the love coach right now.";
  }
};

/**
 * Find date spots using Google Maps Grounding with gemini-2.5-flash.
 */
export const findDateSpots = async (query: string, userLat?: number, userLng?: number): Promise<{ text: string, links: Array<{title: string, uri: string}> }> => {
  try {
    const model = 'gemini-2.5-flash';
    const config: any = {
      tools: [{ googleMaps: {} }],
    };

    if (userLat && userLng) {
      config.toolConfig = {
        retrievalConfig: {
          latLng: {
            latitude: userLat,
            longitude: userLng
          }
        }
      };
    }

    const response = await ai.models.generateContent({
      model,
      contents: `Find romantic date spots or activities in Mauritius matching this request: ${query}. Be specific. Keep your response friendly and strictly under one paragraph. Do not mention you are an AI.`,
      config
    });

    const text = response.text || "No recommendations found.";
    
    // Extract grounding chunks
    const links: Array<{title: string, uri: string}> = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    if (chunks) {
      chunks.forEach((chunk: any) => {
        if (chunk.web?.uri && chunk.web?.title) {
           links.push({ title: chunk.web.title, uri: chunk.web.uri });
        }
        // Maps chunks structure might vary slightly, checking common patterns
        if (chunk.groundingChunk?.web?.uri) { // Some versions wrap it
            links.push({ title: chunk.groundingChunk.web.title, uri: chunk.groundingChunk.web.uri });
        }
      });
    }

    return { text, links };
  } catch (error) {
    console.error("Error finding date spots:", error);
    return { text: "Sorry, I couldn't find any date spots right now.", links: [] };
  }
};

/**
 * Search the web for up-to-date information (e.g. events) using gemini-2.5-flash with googleSearch.
 */
export const searchDateIdeas = async (query: string): Promise<{ text: string, links: Array<{title: string, uri: string}> }> => {
  try {
     const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Search for recent or upcoming romantic events or unique date ideas in Mauritius: ${query}. Summarize findings in a friendly way, strictly under one paragraph. Do not mention you are an AI.`,
        config: {
          tools: [{googleSearch: {}}],
        },
     });

     const text = response.text || "No results found.";
     const links: Array<{title: string, uri: string}> = [];
     const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;

     if (chunks) {
       chunks.forEach((chunk: any) => {
         if (chunk.web?.uri && chunk.web?.title) {
           links.push({ title: chunk.web.title, uri: chunk.web.uri });
         }
       });
     }

     return { text, links };

  } catch (error) {
    console.error("Search error:", error);
    return { text: "Unable to perform search.", links: [] };
  }
}

/**
 * Generate an image of a dream date scenario using gemini-3-pro-image-preview.
 */
export const generateDateImage = async (prompt: string, size: ImageSize): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          { text: `A photorealistic, romantic image set in Mauritius: ${prompt}` }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
          imageSize: size
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image generation error:", error);
    return null;
  }
};

/**
 * Notify staff of a new registration using Gemini to format the message.
 */
export const notifyStaffOfRegistration = async (email: string, gender: string, lookingFor: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an automated system for True Match Mauritius. 
      A new user has registered with the following details:
      Email: ${email}
      Gender: ${gender}
      Looking For: ${lookingFor}
      
      Please generate a polite internal notification message for the staff (Admin Team) informing them of this new registration. 
      Keep it brief, professional, and highlight that a new potential match is available.`,
    });
    return response.text || "New User Registration Detected.";
  } catch (error) {
    console.error("Notification error:", error);
    return "New User Registered (Notification Service Unavailable)";
  }
};

/**
 * Rewrite a message to be more engaging, confident, or polite.
 */
export const rewriteMessage = async (text: string, tone: 'Playful' | 'Confident' | 'Polite'): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Rewrite the following dating app message to be more ${tone}. Keep it natural and concise. Message: "${text}"`,
    });
    return response.text || text;
  } catch (error) {
    return text;
  }
};

/**
 * Review a user profile and suggest improvements.
 */
export const reviewProfile = async (profile: UserProfile): Promise<string> => {
  try {
    const profileSummary = `Name: ${profile.name}, Bio: ${profile.bio}, Interests: ${profile.interests.join(', ')}, Goal: ${profile.relationshipGoal}, Profession: ${profile.profession}`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Act as a professional dating profile coach. Review the following profile for 'True Match Mauritius'. 
      Provide a score out of 10 and 3 specific, actionable bullet points to improve it. Be encouraging but honest.
      Profile: ${profileSummary}`,
    });
    return response.text || "Unable to review profile.";
  } catch (error) {
    return "Unable to review profile at this time.";
  }
};

/**
 * Generate an opener for a match.
 */
export const generateOpener = async (matchProfile: Profile): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Suggest 2 playful and engaging opening messages to send to this person on a dating app. 
      Name: ${matchProfile.name}, Interests: ${matchProfile.interests.join(', ')}, Bio: ${matchProfile.bio}.
      Keep them short.`,
    });
    return response.text || "Hi! Your profile looks interesting.";
  } catch (error) {
    return "Hi! How is your day going?";
  }
};
