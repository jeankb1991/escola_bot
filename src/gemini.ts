import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY || "";
const modelName = process.env.GEMINI_MODEL || "gemini-2.0-flash";
const systemPrompt = process.env.SYSTEM_PROMPT || "Você é um assistente virtual para atendimento escolar.";

const genAI = new GoogleGenerativeAI(apiKey);

export async function getGeminiResponse(userMessage: string): Promise<string> {
  if (!apiKey || apiKey === "YOUR_GEMINI_API_KEY_HERE") {
    return "Ops! A chave de API do Gemini não foi configurada corretamente. Por favor, verifique o arquivo .env.";
  }

  try {
    const model = genAI.getGenerativeModel({
      model: modelName,
      systemInstruction: systemPrompt,
    });

    const result = await model.generateContent(userMessage);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Erro ao gerar resposta do Gemini:", error);
    return "Desculpe, tive um problema técnico ao processar sua resposta. Tente novamente mais tarde.";
  }
}
