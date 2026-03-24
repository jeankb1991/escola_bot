import { 
  makeWASocket, 
  DisconnectReason, 
  useMultiFileAuthState, 
  fetchLatestBaileysVersion 
} from "@whiskeysockets/baileys";
import { Boom } from "@hapi/boom";
import qrcode from "qrcode-terminal";
import { getAIResponse } from "./groq";

const authPath = process.env.AUTH_PATH || "auth_info";

function getGreeting(): string {
  const now = new Date();
  // Ajusta para horário de Brasília (UTC-3)
  const brasiliaOffset = -3;
  const utcHours = now.getUTCHours();
  const hour = (utcHours + brasiliaOffset + 24) % 24;

  if (hour >= 6 && hour < 12) {
    return "Bom dia";
  } else if (hour >= 12 && hour < 18) {
    return "Boa tarde";
  } else {
    return "Boa noite";
  }
}

export async function connectToWhatsApp() {
  const { state, saveCreds } = await useMultiFileAuthState(authPath);
  const { version, isLatest } = await fetchLatestBaileysVersion();

  console.log(`📱 Usando WhatsApp Baileys v${version.join(".")}, mais recente: ${isLatest}`);

  const socket = makeWASocket({
    version,
    printQRInTerminal: true,
    auth: state,
    generateHighQualityLinkPreview: true,
  });

  socket.ev.on("creds.update", saveCreds);

  socket.ev.on("connection.update", (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      console.log("📲 Escaneie o QR Code abaixo para conectar:");
      qrcode.generate(qr, { small: true });
    }

    if (connection === "close") {
      const shouldReconnect = (lastDisconnect?.error as Boom)?.output?.statusCode !== DisconnectReason.loggedOut;
      console.log("🔄 Conexão fechada. Reconectando...", shouldReconnect);
      if (shouldReconnect) {
        connectToWhatsApp();
      }
    } else if (connection === "open") {
      console.log("✅ Bot de WhatsApp da Escola conectado com sucesso!");
    }
  });

  socket.ev.on("messages.upsert", async (m) => {
    if (m.type !== "notify") return;

    for (const msg of m.messages) {
      if (!msg.key.fromMe && msg.message) {
        const from = msg.key.remoteJid || "";
        const text = msg.message.conversation || 
                     msg.message.extendedTextMessage?.text || 
                     "";

        if (text) {
          console.log(`📩 Recebida mensagem de ${from}: ${text}`);
          
          // Mostra "digitando..."
          await socket.sendPresenceUpdate("composing", from);
          
          try {
            // Gera resposta inteligente com IA
            const greeting = getGreeting();
            const fullPrompt = `${greeting}! O usuário disse: "${text}"`;
            const aiResponse = await getAIResponse(fullPrompt);
            
            await socket.sendMessage(from, { text: aiResponse }, { quoted: msg });
            console.log(`📤 Resposta enviada para ${from}`);
          } catch (error) {
            console.error("❌ Erro ao processar mensagem:", error);
            await socket.sendMessage(from, { 
              text: "Desculpe, ocorreu um erro ao processar sua mensagem. Tente novamente em instantes." 
            }, { quoted: msg });
          }
        }
      }
    }
  });
}
