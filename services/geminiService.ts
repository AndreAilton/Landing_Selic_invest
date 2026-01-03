import { GoogleGenAI, Type } from "@google/genai";
import { CalculationInput, CalculationResult, InvestmentAdvice } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getInvestmentAdvice = async (
  input: CalculationInput, 
  result: CalculationResult
): Promise<InvestmentAdvice> => {
  
  // Prepare readable strings for the prompt based on input types
  const periodText = input.periodType === 'years' ? `${input.period} anos` : `${input.period} meses`;
  const rateText = input.rateType === 'annual' ? `${input.interestRate}% ao ano` : `${input.interestRate}% ao mês`;

  const prompt = `
    Atue como um consultor financeiro especialista no mercado brasileiro.
    Analise os seguintes dados de uma simulação de juros compostos:
    
    - Aporte Inicial: R$ ${input.initialAmount}
    - Aporte Mensal: R$ ${input.monthlyContribution}
    - Tempo: ${periodText}
    - Taxa de Juros: ${rateText}
    
    - Total Investido pelo usuário: R$ ${result.totalInvested}
    - Total em Juros (Rendimento): R$ ${result.totalInterest}
    - Valor Final Acumulado: R$ ${result.finalAmount}
    
    Forneça uma análise concisa e motivadora.
    1. "analysis": Uma breve análise sobre o poder dos juros compostos neste cenário específico.
    2. "recommendation": Uma recomendação prática para melhorar o resultado ou diversificar (ex: FIIs, Tesouro Direto, Ações), considerando o cenário econômico do Brasil.
    
    Responda em formato JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: { type: Type.STRING },
            recommendation: { type: Type.STRING },
          },
          required: ["analysis", "recommendation"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as InvestmentAdvice;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      analysis: "Não foi possível gerar a análise no momento.",
      recommendation: "Continue aportando mensalmente para garantir seu futuro financeiro."
    };
  }
};