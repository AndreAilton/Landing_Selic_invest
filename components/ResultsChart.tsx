import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
  Line
} from 'recharts';
import { MonthlyData } from '../types';
import { formatCurrency } from '../utils/formatters';
import { BarChart3, PieChart as PieIcon } from 'lucide-react';

interface ResultsChartProps {
  data: MonthlyData[];
  summary: {
    invested: number;
    interest: number;
  };
}

const ResultsChart: React.FC<ResultsChartProps> = ({ data, summary }) => {
  const [chartType, setChartType] = useState<'area' | 'pie'>('area');

  const pieData = [
    { name: 'Valor Investido', value: summary.invested },
    { name: 'Juros Recebidos', value: summary.interest },
  ];

  const COLORS = ['#4f46e5', '#10b981'];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 shadow-xl rounded-lg text-sm z-50">
          {label !== undefined && <p className="font-bold text-gray-700 mb-2">{`Mês ${label}`}</p>}
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 mb-1">
               <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></span>
               <span className="font-medium text-gray-600">{entry.name}:</span>
               <span className="font-bold ml-auto">{formatCurrency(entry.value)}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Visualização</h2>
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setChartType('area')}
            className={`p-2 rounded-md transition-all ${chartType === 'area' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-400 hover:text-gray-600'}`}
            title="Evolução"
          >
            <BarChart3 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setChartType('pie')}
            className={`p-2 rounded-md transition-all ${chartType === 'pie' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-400 hover:text-gray-600'}`}
            title="Composição"
          >
            <PieIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-grow w-full h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="month" 
                tickFormatter={(value) => {
                  const years = Math.floor(value/12);
                  return years > 0 ? `${years}a` : `${value}m`;
                }}
                tick={{fill: '#94a3b8', fontSize: 12}}
                axisLine={false}
                tickLine={false}
                minTickGap={30}
              />
              <YAxis 
                tickFormatter={(value) => 
                  new Intl.NumberFormat('pt-BR', { notation: "compact", compactDisplay: "short" }).format(value)
                }
                tick={{fill: '#94a3b8', fontSize: 12}}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend verticalAlign="top" height={36}/>
              
              <Area 
                type="monotone" 
                dataKey="total" 
                name="Total Bruto"
                stroke="#06b6d4" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorTotal)" 
              />
              <Area 
                type="monotone" 
                dataKey="invested" 
                name="Valor Investido"
                stroke="#4f46e5" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorInvested)" 
              />
              <Line 
                type="monotone" 
                dataKey="totalReal" 
                name="Poder de Compra (Real)" 
                stroke="#f97316" 
                strokeWidth={2} 
                strokeDasharray="5 5"
                dot={false} 
              />
            </AreaChart>
          ) : (
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Legend />
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ResultsChart;