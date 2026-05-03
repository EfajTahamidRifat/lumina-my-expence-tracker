import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function scanReceipt(file: File): Promise<any> {
  const reader = new FileReader();
  const fileData = await new Promise<string>((resolve) => {
    reader.onloadend = () => {
      const base64 = (reader.result as string).split(',')[1];
      resolve(base64);
    };
    reader.readAsDataURL(file);
  });

  const prompt = "Extract the total amount, currency (3-letter code), date (ISO format), merchant name, and most likely category (one of: Food & Drinks, Transport, Shopping, Entertainment, Health & Fitness, Bills & Utilities, Travel, Other) from this receipt. Return ONLY a JSON object.";

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        { text: prompt },
        { 
          inlineData: {
            data: fileData,
            mimeType: file.type
          }
        }
      ]
    },
    config: {
      responseMimeType: "application/json"
    }
  });

  const text = response.text;
  
  try {
    if (!text) return null;
    return JSON.parse(text);
  } catch (e) {
    console.error("Failed to parse receipt data", e);
    return null;
  }
}
