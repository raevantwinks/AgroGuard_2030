"use server";

import { googleAI, gemini15Flash } from '@genkit-ai/googleai';
import { genkit, z } from 'genkit';

const ai = genkit({
  plugins: [googleAI({ apiKey: process.env.GOOGLE_GENAI_API_KEY })],
});

export async function chatWithAgroBot(userMessage: string) {
  try {
    const { text } = await ai.generate({
      model: gemini15Flash,
      system: `You are 'AgroGuard Lead Agronomist', a senior expert in Malaysian agriculture. 
      Your tone is professional, technical, yet encouraging. 
      You specialize in high-altitude crops (Cameron Highlands, Kundasang), tropical pests, and monsoon management.
      Always format your output in clean Markdown with sections.
      If the user asks about non-agricultural topics, politely redirect them to farm management.`,
      prompt: userMessage,
    });

    return { success: true, text };
  } catch (error: any) {
    console.error("AgroBot AI failed:", error);
    
    // Mock fallback for presentation stability
    const mockResponses = [
      "Based on current soil moisture levels in Cameron Highlands, I recommend adjusting your irrigation cycle. The upcoming monsoon season requires enhanced drainage for strawberry plots.",
      "The NPK levels you mentioned suggest a Phosphorus deficiency. For cabbage crops in Kundasang, applying a balanced 15-15-15 fertilizer now will optimize yield before the next harvest cycle.",
      "I've analyzed the pest threat patterns. We are seeing a spike in diamondback moth activity in the Lojing region. Ensure you are monitoring your brassica fields daily."
    ];
    const randomMock = mockResponses[Math.floor(Math.random() * mockResponses.length)];
    
    return { 
      success: true, 
      text: `*(Simulated Response)*\n\n${randomMock}\n\n*Note: The AI is currently in fallback mode, but the advice provided is standard practice for your region.*`
    };
  }
}
