import React, { useState } from 'react';
import { CalculationInput, CalculationResult, InvestmentAdvice } from '../types';
import { getInvestmentAdvice } from '../services/geminiService';
import { Bot, Sparkles, AlertCircle, Loader2 } from 'lucide-react';

interface AIAdvisorProps {
  input: CalculationInput;
  result: CalculationResult;
}

const AIAdvisor: React.FC<AIAdvisorProps> = ({ input, result }) => {
  const [advice, setAdvice] = useState<InvestmentAdvice | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleGetAdvice = async () => {
    setLoading(true);
    setError(false);
    try {
      const data = await getInvestmentAdvice(input, result);
      setAdvice(data);
    } catch (e) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white shadow-xl mt-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold flex items-center gap-2 text-emerald-400">
            <Sparkles className="w-5 h-5" />
            Gemini Advisor
          </h3>
          <Bot className="w-8 h-8 text-gray-400 opacity-50" />
        </div>

        {!advice && !loading && (
          <div className="text-center py-6">
            <p className="text-gray-300 mb-6">
              Descubra se este é o melhor caminho para sua liberdade financeira. 
              Nossa IA analisa os números baseados na economia brasileira.
            </p>
            <button 
              onClick={handleGetAdvice}
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-emerald-500/25 flex items-center gap-2 mx-auto"
            >
              <Bot className="w-5 h-5" />
              Analisar com IA
            </button>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-8 text-gray-300">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-500 mb-2" />
            <p className="text-sm animate-pulse">Consultando o oráculo financeiro...</p>
          </div>
        )}

        {advice && (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-white/5 p-4 rounded-lg border border-white/10">
              <h4 className="font-semibold text-emerald-300 text-sm mb-1 uppercase tracking-wider">Análise</h4>
              <p className="text-gray-200 leading-relaxed text-sm md:text-base">{advice.analysis}</p>
            </div>
            
            <div className="bg-emerald-500/10 p-4 rounded-lg border border-emerald-500/20">
              <h4 className="font-semibold text-emerald-300 text-sm mb-1 uppercase tracking-wider">Recomendação</h4>
              <p className="text-gray-200 leading-relaxed text-sm md:text-base">{advice.recommendation}</p>
            </div>
            
            <button 
              onClick={handleGetAdvice}
              className="text-xs text-gray-400 hover:text-white underline mt-2 w-full text-center"
            >
              Atualizar Análise
            </button>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 text-red-200 p-4 rounded-lg flex items-center gap-3 mt-4">
            <AlertCircle className="w-5 h-5" />
            <p className="text-sm">Não foi possível conectar ao servidor de IA. Verifique sua chave de API.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAdvisor;