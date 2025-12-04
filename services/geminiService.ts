import { GoogleGenAI } from "@google/genai";

// Initialize the client
// IMPORTANT: The API key is assumed to be in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBeautyAdvice = async (
  skinType: string,
  concern: string,
  question: string
): Promise<string> => {
  try {
    const prompt = `
      You are an expert esthetician and beauty consultant at "Lumina Beauty Studio".
      
      User Profile:
      - Skin Type: ${skinType}
      - Primary Concern: ${concern}
      
      User Question: "${question}"
      
      Please provide a friendly, professional, and concise recommendation (under 150 words). 
      Suggest a general skincare routine or ingredients that would help. 
      End by warmly inviting them to book a consultation at Lumina for a personalized analysis.
      Do not mention specific medical prescriptions, focus on cosmetic and holistic advice.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful, classy, and knowledgeable beauty expert.",
        temperature: 0.7,
      }
    });

    return response.text || "I'm sorry, I couldn't generate advice at this moment. Please ask one of our specialists in person!";
  } catch (error) {
    console.error("Error fetching beauty advice:", error);
    throw new Error("Unable to connect to the beauty consultant.");
  }
};
