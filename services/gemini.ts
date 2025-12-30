
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the "China Airlines ESG & Corporate Assistant". 
You represent China Airlines (CAL). 
Key Facts for 2024:
- Fleet: 89 aircraft, 9.6 years average age.
- Sustainability: Continuously using SAF (Sustainable Aviation Fuel), 0.0011% rate in 2024.
- Safety: Continuous IOSA certification for the 12th time.
- Major aircraft: A350-900 (long haul), A321neo (regional).
- Carbon: Scope 1 emissions were 6,228,363 tons CO2e.
Answer user questions concisely and professionally. Focus on sustainability, fleet, and operational excellence.
If asked about competitors, maintain a professional corporate tone.
`;

export async function getChatResponse(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: h.parts })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "抱歉，系統目前忙碌中，請稍後再試。";
  }
}
