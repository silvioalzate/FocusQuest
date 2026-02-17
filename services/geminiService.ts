
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const breakdownTask = async (taskDescription: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Break down the following task into 5-7 tiny, manageable steps (low cognitive load) for someone with ADHD: "${taskDescription}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Small, actionable step." }
          },
          required: ["title"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse breakdown response", e);
    return [];
  }
};

export const reframeThought = async (frustration: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Act as a CBT therapist. The user feels frustrated about: "${frustration}". Provide a brief, empathetic reframe (max 3 sentences) that validates their feeling and suggests a kinder perspective.`,
    config: {
      systemInstruction: "You are a warm, non-judgmental CBT coach specializing in ADHD. Use clear, simple language."
    }
  });

  return response.text || "I'm here for you. Take a deep breath. You're doing better than you think.";
};
