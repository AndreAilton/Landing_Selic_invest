import React from 'react';
import { CalculationResult } from '../types';
import { formatCurrency } from '../utils/formatters';
import { Wallet, TrendingUp, DollarSign, TrendingDown } from 'lucide-react';

interface SummaryCardsProps {
  result: CalculationResult;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ result }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* Total Invested */}
      <div className="bg-white p-5 rounded-xl shadow-md border-l-4 border-indigo-500 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Total Investido</p>
          <p className="text-lg font-bold text-gray-800 mt-1">
            {formatCurrency(result.totalInvested)}
          </p>
        </div>
        <div className="p-2 bg-indigo-50 rounded-full">
          <Wallet className="w-5 h-5 text-indigo-500" />
        </div>
      </div>

      {/* Total Interest */}
      <div className="bg-white p-5 rounded-xl shadow-md border-l-4 border-emerald-500 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Juros Nominais</p>
          <p className="text-lg font-bold text-emerald-600 mt-1">
            {formatCurrency(result.totalInterest)}
          </p>
        </div>
        <div className="p-2 bg-emerald-50 rounded-full">
          <TrendingUp className="w-5 h-5 text-emerald-500" />
        </div>
      </div>

      {/* Final Amount */}
      <div className="bg-white p-5 rounded-xl shadow-md border-l-4 border-cyan-500 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Total Bruto</p>
          <p className="text-lg font-bold text-cyan-600 mt-1">
            {formatCurrency(result.finalAmount)}
          </p>
        </div>
        <div className="p-2 bg-cyan-50 rounded-full">
          <DollarSign className="w-5 h-5 text-cyan-500" />
        </div>
      </div>

       {/* Real Value */}
       <div className="bg-white p-5 rounded-xl shadow-md border-l-4 border-orange-500 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Poder de Compra</p>
          <p className="text-lg font-bold text-orange-600 mt-1">
            {formatCurrency(result.finalAmountReal)}
          </p>
          <p className="text-[10px] text-gray-400 mt-1">Descontando inflação</p>
        </div>
        <div className="p-2 bg-orange-50 rounded-full">
          <TrendingDown className="w-5 h-5 text-orange-500" />
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;