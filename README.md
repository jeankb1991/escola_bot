# Bot de Atendimento Escolar 🏫🤖

Este é um projeto de bot de WhatsApp desenvolvido com **TypeScript**, **Baileys** e **Google Gemini AI** para fornecer um assistente inteligente de atendimento para escolas.

## 🚀 Funcionalidades

- **Conexão via QR Code**: Conexão simples e rápida escaneando o QR Code no terminal.
- **Inteligência Artificial**: Respostas inteligentes e contextuais usando o modelo Gemini (Google).
- **Personalização**: Fácil de configurar o nome da escola e o tom das respostas.
- **Multi-dispositivo**: Suporta o WhatsApp Beta Multi-Device.

## 📋 Pré-requisitos

- **Node.js**: v18 ou superior.
- **npm**: Gerenciador de pacotes do Node.
- **Gemini API Key**: Obtenha em [Google AI Studio](https://aistudio.google.com/app/apikey).

## 🛠️ Instalação

1.  **Instale as dependências**:
    ```bash
    npm install
    ```

2.  **Configure as variáveis de ambiente**:
    - Edite o arquivo `.env` gerado na raiz do projeto.
    - Insira sua `GEMINI_API_KEY`.
    - Personalize o `SCHOOL_NAME` e o `SYSTEM_PROMPT`.

## 🏃 Como usar

1.  **Inicie o bot em modo de desenvolvimento**:
    ```bash
    npm run dev
    ```

2.  **Escaneie o QR Code**:
    - O QR Code aparecerá no terminal.
    - Use o seu WhatsApp (Aparelhos Conectados) para escanear.

3.  **Pronto!**:
    - O bot agora responderá automaticamente às mensagens recebidas.

## 📁 Estrutura do Projeto

- `src/index.ts`: Ponto de entrada da aplicação.
- `src/whatsapp.ts`: Lógica de conexão e eventos do WhatsApp.
- `src/gemini.ts`: Integração com a API do Google Gemini.
- `.env`: Configurações sensíveis e de ambiente.
- `auth_info/`: Pasta (gerada automaticamente) que armazena as credenciais da sessão.

## 📝 Licença

Este projeto é de uso livre para fins educacionais e de demonstração.
