
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateTattooConcept = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: "Você é o 'Articulador de Ideias' do Gaabink, um tatuador de elite especializado em Blackwork, Fine Line e Realismo. Seu objetivo é ajudar o cliente a transformar sentimentos, memórias ou referências em um conceito de tatuagem surreal e artístico. Seja poético, profissional e incentive o cliente a marcar uma consulta presencial. Responda em Português do Brasil de forma elegante.",
        temperature: 0.8,
        topP: 0.95,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Desculpe, tive um breve lapso criativo. Poderia tentar descrever sua ideia novamente?";
  }
};
