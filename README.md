# Gaijin 外人

App desktop para melhorar seu inglês enquanto você joga. O Gaijin grava suas falas durante a partida, transcreve tudo na sua máquina e usa um LLM para apontar erros e formas mais naturais de dizer a mesma coisa. Só o texto das falas em inglês é enviado ao provedor. O áudio nunca sai do seu computador.

> [!WARNING]
> O projeto ainda está longe de estar completo. Espere bugs, telas inacabadas e mudanças sem aviso.

![Tela inicial](docs/screenshots/home.png)

![Sessão revisada](docs/screenshots/review.png)

![Configuração do provedor e do modelo](docs/screenshots/settings.png)

## Instalação

Por enquanto, só Linux x86_64. Você vai precisar de:

- [Node.js](https://nodejs.org) 22.12 ou superior
- [pnpm](https://pnpm.io) 10
- [uv](https://docs.astral.sh/uv/)
- Uma [chave de API do Gemini](https://aistudio.google.com/apikey)

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/gabrielayresdev/gaijin.git
   cd gaijin
   pnpm install
   ```

2. Crie o `.env` e troque o valor de `GAIJIN_DB_PATH` por um caminho absoluto na sua máquina:

   ```bash
   cp .env.example .env
   ```

3. Crie o banco:

   ```bash
   cd packages/database
   set -a; . ../../.env; set +a
   pnpm migrate
   ```

4. Compile o listener, que grava o microfone:

   ```bash
   cd ../../apps/listener
   pnpm build
   ```

5. Inicie o serviço de transcrição. O modelo do Whisper é baixado no primeiro uso, o que pode demorar:

   ```bash
   cd ../whisper
   uv run --env-file ../../.env fastapi dev src/whisper/main.py
   ```

6. Em outro terminal, a partir da raiz do projeto, abra o app:

   ```bash
   cd apps/desktop
   pnpm dev
   ```

7. Em **Configurações → Análise (LLM)**, salve sua chave do Gemini.
