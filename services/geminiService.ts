import { GoogleGenAI } from "@google/genai";

// Initialize the client function to be safe against immediate load crashes
const getClient = () => {
  // Use the API key from environment variables
  // Note: In a production environment, this should be proxied through a backend to protect the key.
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const generateSecurityAdvice = async (prompt: string): Promise<string> => {
  try {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a senior cybersecurity consultant for 'CilPea Cyber Security'. You speak Thai fluently. Your goal is to provide brief, high-level strategic advice based on the user's query. Do not provide specific hacking instructions or exploitable code. Focus on defense, strategy, and risk management. Keep answers concise (under 150 words) and professional.",
      }
    });
    
    return response.text || "ขออภัย ไม่สามารถประมวลผลคำขอของคุณในขณะนี้";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "เกิดข้อผิดพลาดในการเชื่อมต่อกับระบบ AI โปรดลองใหม่อีกครั้ง";
  }
};