import React, { useState, useEffect } from 'react';
import { CalculationInput, CalculationResult } from './types';
import { calculateCompoundInterest } from './services/calculationService';
import InputForm from './components/InputForm';
import ResultsChart from './components/ResultsChart';
import SummaryCards from './components/SummaryCards';
import { Rocket, Calculator, Info } from 'lucide-react';

const App: React.FC = () => {
  const [inputs, setInputs] = useState<CalculationInput>({
    initialAmount: 1000,
    monthlyContribution: 500,
    period: 10,
    periodType: 'years',
    interestRate: 10.75, // Default visual enquanto carrega
    inflationRate: 4.5, // Default visual enquanto carrega
    rateType: 'annual',
    interestType: 'compound'
  });

  const [result, setResult] = useState<CalculationResult>({
    totalInvested: 0,
    totalInterest: 0,
    finalAmount: 0,
    finalAmountReal: 0,
    monthlyData: [],
  });

  const [isLoadingRates, setIsLoadingRates] = useState(false);

  // Fetch Economic Data (Selic & IPCA)
  useEffect(() => {
    const fetchRates = async () => {
      setIsLoadingRates(true);
      try {
        // 1. Fetch Selic
        let selicVal = 0;
        try {
          // Tentativa 1: BrasilAPI (Mais estável para Selic)
          const response = await fetch('https://brasilapi.com.br/api/taxas/v1/selic');
          if (response.ok) {
            const data = await response.json();
            if (data.valor) selicVal = Number(data.valor);
          } else {
             throw new Error("BrasilAPI falhou");
          }
        } catch (e) {
          // Tentativa 2: BCB (Série 432 - Meta Selic)
          const bcbResponse = await fetch('https://api.bcb.gov.br/dados/serie/bcdata.sgs.432/dados/ultimos/1?formato=json');
          if (bcbResponse.ok) {
            const bcbData = await bcbResponse.json();
            if (bcbData?.[0]?.valor) selicVal = Number(bcbData[0].valor);
          }
        }

        // 2. Fetch IPCA (Série 13522 - IPCA Acumulado 12 meses)
        let ipcaVal = 0;
        try {
           const ipcaResponse = await fetch('https://api.bcb.gov.br/dados/serie/bcdata.sgs.13522/dados/ultimos/1?formato=json');
           if (ipcaResponse.ok) {
             const ipcaData = await ipcaResponse.json();
             // Formato: [{ data: "dd/mm/aaaa", valor: "4.50" }]
             if (ipcaData?.[0]?.valor) ipcaVal = Number(ipcaData[0].valor);
           }
        } catch (e) {
          console.error("Erro ao buscar IPCA:", e);
        }

        // Update State (Preserve user edits if they happened very fast, but usually overrides on load)
        setInputs(prev => ({
          ...prev,
          interestRate: selicVal || prev.interestRate,
          inflationRate: ipcaVal || prev.inflationRate
        }));

      } catch (error) {
        console.error("Erro geral ao buscar taxas:", error);
      } finally {
        setIsLoadingRates(false);
      }
    };

    fetchRates();
  }, []);

  useEffect(() => {
    const calcResult = calculateCompoundInterest(inputs);
    setResult(calcResult);
  }, [inputs]);

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 pb-12">
      {/* Hero / Header */}
      <div className="bg-primary text-white pt-12 pb-24 px-4 sm:px-6 lg:px-8 shadow-2xl relative overflow-hidden">
         {/* Abstract BG Shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-accent rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-indigo-600 rounded-full opacity-20 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm">
                <Calculator className="w-6 h-6 text-accent" />
              </div>
              <span className="font-semibold tracking-wider text-gray-300 text-sm uppercase">SelicCalc Pro</span>
            </div>
            {isLoadingRates && (
               <span className="text-xs text-emerald-400 animate-pulse bg-white/10 px-3 py-1 rounded-full">Atualizando Taxas (BCB)...</span>
            )}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Simulador de <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Investimentos</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            Calcule o retorno de seus investimentos com base na Taxa Selic e IPCA atualizados automaticamente. 
            Compare juros simples e compostos e veja o poder de compra real.
          </p>
        </div>
      </div>

      {/* Main Content Content - Overlapping the Hero */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        
        <SummaryCards result={result} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Inputs */}
          <div className="lg:col-span-1 space-y-6">
            <InputForm inputs={inputs} setInputs={setInputs} />
            
            <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-lg flex items-center justify-between overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="font-bold text-lg mb-1">Comece agora</h3>
                <p className="text-indigo-200 text-sm">O tempo é o melhor amigo dos juros.</p>
              </div>
              <Rocket className="w-12 h-12 text-indigo-400 opacity-50 relative z-10" />
              <div className="absolute -right-4 -bottom-10 w-32 h-32 bg-indigo-500 rounded-full opacity-50 blur-2xl"></div>
            </div>
            
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-xs text-gray-500 flex gap-2">
              <Info className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
              <p>
                Dados oficiais carregados automaticamente: <br/>
                <strong>Selic</strong> (Banco Central/BrasilAPI) e <br/>
                <strong>IPCA 12m</strong> (Banco Central - Série 13522).
              </p>
            </div>
          </div>

          {/* Right Column: Chart */}
          <div className="lg:col-span-2">
            <ResultsChart 
              data={result.monthlyData} 
              summary={{ invested: result.totalInvested, interest: result.totalInterest }} 
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;