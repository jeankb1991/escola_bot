import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GROQ_API_KEY || "";
const modelName = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
const systemPrompt = process.env.SYSTEM_PROMPT || "Você é um assistente virtual para atendimento escolar.";

const groq = new Groq({ apiKey });

export async function getAIResponse(userMessage: string): Promise<string> {
  if (!apiKey || apiKey === "YOUR_GROQ_API_KEY_HERE") {
    return "⚠️ A chave de API do Groq não foi configurada. Por favor, verifique o arquivo .env.";
  }

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
      model: modelName,
      temperature: 0.7,
      max_tokens: 1024,
    });

    const response = chatCompletion.choices[0]?.message?.content;
    return response || "Desculpe, não consegui gerar uma resposta.";
  } catch (error) {
    console.error("Erro ao gerar resposta do Groq:", error);
    return "Desculpe, tive um problema técnico ao processar sua resposta. Tente novamente mais tarde.";
  }
}
