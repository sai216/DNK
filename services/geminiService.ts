
import { GoogleGenAI, Type } from "@google/genai";

// Always initialize with the named parameter apiKey directly from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFloralRecommendation = async (occasion: string, recipient: string, mood: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Suggest a flower arrangement for a ${occasion} for ${recipient}. The mood should be ${mood}. 
      Give a poetic name for the bouquet and describe why these flowers fit the occasion.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bouquetName: { type: Type.STRING },
            description: { type: Type.STRING },
            flowersIncluded: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            styleAdvice: { type: Type.STRING }
          },
          required: ["bouquetName", "description", "flowersIncluded", "styleAdvice"]
        }
      }
    });

    // Access the text property directly from the GenerateContentResponse object.
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini recommendation error:", error);
    return null;
  }
};
