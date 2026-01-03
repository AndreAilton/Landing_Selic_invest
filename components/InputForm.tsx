import React from 'react';
import { CalculationInput } from '../types';
import { DollarSign, TrendingUp, PiggyBank, Percent, Clock, TrendingDown } from 'lucide-react';

interface InputFormProps {
  inputs: CalculationInput;
  setInputs: React.Dispatch<React.SetStateAction<CalculationInput>>;
}

const InputForm: React.FC<InputFormProps> = ({ inputs, setInputs }) => {
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Check if it's one of the numeric fields
    if (['initialAmount', 'monthlyContribution', 'period', 'interestRate', 'inflationRate'].includes(name)) {
      setInputs(prev => ({
        ...prev,
        [name]: value === '' ? '' : value // Allow empty string or raw value
      }));
    } else {
      setInputs(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-accent" />
        Configuração
      </h2>
      
      <div className="space-y-5">
        
        {/* Interest Type Toggle */}
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setInputs(prev => ({ ...prev, interestType: 'compound' }))}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              inputs.interestType === 'compound' 
                ? 'bg-white text-emerald-600 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Juros Compostos
          </button>
          <button
            onClick={() => setInputs(prev => ({ ...prev, interestType: 'simple' }))}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              inputs.interestType === 'simple' 
                ? 'bg-white text-emerald-600 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Juros Simples
          </button>
        </div>

        {/* Initial Amount */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Valor Inicial</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <DollarSign className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="number"
              name="initialAmount"
              value={inputs.initialAmount}
              onChange={handleChange}
              className="pl-10 block w-full rounded-lg border-gray-300 bg-gray-50 border focus:border-accent focus:ring-accent sm:text-sm p-3 transition-colors outline-none"
              placeholder="0.00"
            />
          </div>
        </div>

        {/* Monthly Contribution */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Aporte Mensal</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <PiggyBank className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="number"
              name="monthlyContribution"
              value={inputs.monthlyContribution}
              onChange={handleChange}
              className="pl-10 block w-full rounded-lg border-gray-300 bg-gray-50 border focus:border-accent focus:ring-accent sm:text-sm p-3 transition-colors outline-none"
              placeholder="0.00"
            />
          </div>
        </div>

        {/* Interest Rate */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Taxa de Juros</label>
            <select 
              name="rateType" 
              value={inputs.rateType} 
              onChange={handleChange}
              className="text-xs border-none bg-transparent text-emerald-600 font-bold focus:ring-0 cursor-pointer text-right outline-none"
            >
              <option value="annual">% Anual</option>
              <option value="monthly">% Mensal</option>
            </select>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Percent className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="number"
              name="interestRate"
              value={inputs.interestRate}
              onChange={handleChange}
              step="0.01"
              className="pl-10 block w-full rounded-lg border-gray-300 bg-gray-50 border focus:border-accent focus:ring-accent sm:text-sm p-3 transition-colors outline-none"
              placeholder="10.75"
            />
          </div>
        </div>

         {/* Inflation Rate */}
         <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Inflação Anual (IPCA)</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <TrendingDown className="h-4 w-4 text-orange-400" />
            </div>
            <input
              type="number"
              name="inflationRate"
              value={inputs.inflationRate}
              onChange={handleChange}
              step="0.01"
              className="pl-10 block w-full rounded-lg border-gray-300 bg-gray-50 border focus:border-accent focus:ring-accent sm:text-sm p-3 transition-colors outline-none"
              placeholder="4.50"
            />
          </div>
        </div>

        {/* Period */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Período</label>
             <select 
              name="periodType" 
              value={inputs.periodType} 
              onChange={handleChange}
              className="text-xs border-none bg-transparent text-emerald-600 font-bold focus:ring-0 cursor-pointer text-right outline-none"
            >
              <option value="years">Anos</option>
              <option value="months">Meses</option>
            </select>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Clock className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="number"
              name="period"
              value={inputs.period}
              onChange={handleChange}
              className="pl-10 block w-full rounded-lg border-gray-300 bg-gray-50 border focus:border-accent focus:ring-accent sm:text-sm p-3 transition-colors outline-none"
            />
          </div>
          <input 
            type="range" 
            name="period"
            min="1" 
            max={inputs.periodType === 'years' ? "50" : "600"} 
            value={Number(inputs.period) || 1} 
            onChange={handleChange}
            className="w-full mt-3 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>
      </div>
    </div>
  );
};

export default InputForm;