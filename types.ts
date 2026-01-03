export type PeriodType = 'years' | 'months';
export type RateType = 'annual' | 'monthly';
export type InterestType = 'compound' | 'simple';

export interface CalculationInput {
  initialAmount: number | string;
  monthlyContribution: number | string;
  period: number | string;
  periodType: PeriodType;
  interestRate: number | string;
  inflationRate: number | string;
  rateType: RateType;
  interestType: InterestType;
}

export interface MonthlyData {
  month: number;
  invested: number;
  interest: number;
  total: number;
  totalReal: number;
}

export interface CalculationResult {
  totalInvested: number;
  totalInterest: number;
  finalAmount: number;
  finalAmountReal: number;
  monthlyData: MonthlyData[];
}

export interface InvestmentAdvice {
  analysis: string;
  recommendation: string;
}