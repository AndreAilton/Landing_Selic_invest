# SelicCalc Pro 🚀

Calculadora de Investimentos moderna e profissional, integrada com dados reais do Banco Central do Brasil (Selic e IPCA) e Inteligência Artificial (Gemini) para análise de cenários.

![SelicCalc Preview](https://andreailton.github.io/Landing_Selic_invest)

## ✨ Funcionalidades

*   **Dados em Tempo Real**: Busca automática da taxa Selic e IPCA (Inflação) diretamente das APIs do BrasilAPI e Banco Central.
*   **Juros Compostos vs. Simples**: Comparação instantânea entre modalidades de investimento.
*   **Cálculo de Ganho Real**: Ajuste automático pela inflação para mostrar o verdadeiro poder de compra futuro.
*   **Gráficos Interativos**: Visualização da evolução patrimonial e composição da carteira.
*   **IA Advisor**: Consultor financeiro baseado em IA (Google Gemini) que analisa sua simulação e dá dicas personalizadas.
*   **Interface Premium**: UI moderna, responsiva e com feedback visual animado.

## 🛠️ Tecnologias

*   React 19
*   TypeScript
*   Tailwind CSS
*   Recharts (Gráficos)
*   Google GenAI SDK (Gemini)
*   Vite (Build Tool)

## 🚀 Como rodar localmente

1.  **Clone o repositório**
    ```bash
    git clone https://github.com/seu-usuario/selic-calc-pro.git
    cd selic-calc-pro
    ```

2.  **Instale as dependências**
    ```bash
    npm install
    ```

3.  **Configure a API Key do Gemini**
    Crie um arquivo `.env` na raiz do projeto:
    ```env
    VITE_API_KEY=sua_chave_api_google_aqui
    ```
    *Nota: O código espera `process.env.API_KEY`. Se estiver usando Vite, certifique-se de configurar o `define` no `vite.config.ts` ou usar `import.meta.env.VITE_API_KEY`.*

4.  **Rode o projeto**
    ```bash
    npm run dev
    ```
