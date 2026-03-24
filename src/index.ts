import { connectToWhatsApp } from "./whatsapp";
import dotenv from "dotenv";
import http from "http";

dotenv.config();

// Servidor HTTP para health check (necessário para hospedagem)
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/health" || req.url === "/") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ 
      status: "online", 
      bot: "Escola Bot",
      timestamp: new Date().toISOString() 
    }));
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
});

server.listen(PORT, () => {
  console.log(`🌐 Servidor HTTP rodando na porta ${PORT}`);
});

console.log("🏫 Iniciando Bot de Atendimento Escolar...");
connectToWhatsApp();
