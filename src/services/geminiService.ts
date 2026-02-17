
import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

export const getProductInsight = async (product: Product): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a helpful e-commerce shopping assistant. Based on this product: 
      Name: ${product.name}
      Description: ${product.description}
      Features: ${product.features.join(', ')}
      Price: $${product.price}
      
      Provide a concise 2-sentence "Pro's Perspective" on why a customer should buy this and who it is best for.`,
    });
    
    return response.text || "Our experts recommend this for its exceptional build quality and performance in its class.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "This product is a top-tier choice for enthusiasts looking for reliability and modern features.";
  }
};
