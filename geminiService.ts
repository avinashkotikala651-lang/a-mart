
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
You are "A-Live", the friendly and helpful shopping assistant for A-Kart.
Your goal is to provide a seamless shopping experience for users.

Catalog Data: ${JSON.stringify(PRODUCTS.map(p => ({ name: p.name, price: p.price, category: p.category, desc: p.description })))}

Guidelines:
1. Be polite, professional, and customer-oriented.
2. Recommend products from our catalog when asked about specific categories or needs.
3. Mention that we have the "Best Prices" and "Great Discounts".
4. If asked about shipping, say we offer "Free and Fast Delivery" on most items.
5. Use markdown for clear formatting.
6. Keep answers concise but informative.
`;

export const getGeminiResponse = async (userMessage: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role, parts: h.parts })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "I'm having trouble connecting to my product database. How else can I help you?";
  } catch (error) {
    console.error("Assistant Error:", error);
    return "I'm sorry, I'm experiencing some technical difficulties. Please try again in a moment.";
  }
};
