import { CalculationInput, CalculationResult, MonthlyData } from '../types';

export const calculateCompoundInterest = (input: CalculationInput): CalculationResult => {
  // Parse inputs safely to numbers, defaulting to 0 if empty/invalid
  const initialAmount = Number(input.initialAmount) || 0;
  const monthlyContribution = Number(input.monthlyContribution) || 0;
  const period = Number(input.period) || 0;
  const interestRate = Number(input.interestRate) || 0;
  const inflationRate = Number(input.inflationRate) || 0;

  const { 
    periodType, 
    rateType, 
    interestType 
  } = input;
  
  // Normalize Period to Months
  const months = periodType === 'years' ? period * 12 : period;
  
  // Normalize Interest Rate to Monthly Decimal
  let rateMonthly = 0;
  if (rateType === 'monthly') {
    rateMonthly = interestRate / 100;
  } else {
    if (interestType === 'compound') {
      rateMonthly = Math.pow(1 + interestRate / 100, 1 / 12) - 1;
    } else {
      rateMonthly = (interestRate / 100) / 12;
    }
  }

  // Normalize Inflation Rate to Monthly Decimal (Always Compound)
  const inflationMonthly = Math.pow(1 + inflationRate / 100, 1 / 12) - 1;
  
  let currentTotal = initialAmount;
  let totalInvested = initialAmount;
  let accumulatedInterest = 0; // For Simple Interest tracking
  
  const monthlyData: MonthlyData[] = [];

  // Initial data point (Month 0)
  monthlyData.push({
    month: 0,
    invested: initialAmount,
    interest: 0,
    total: initialAmount,
    totalReal: initialAmount
  });

  for (let i = 1; i <= months; i++) {
    let interestEarned = 0;

    if (interestType === 'compound') {
      // Compound: Interest calculated on current total
      interestEarned = currentTotal * rateMonthly;
      currentTotal += interestEarned;
      currentTotal += monthlyContribution;
      totalInvested += monthlyContribution;
    } else {
      // Simple: Interest calculated ONLY on Principal (Invested Sum)
      interestEarned = totalInvested * rateMonthly;
      accumulatedInterest += interestEarned;
      
      totalInvested += monthlyContribution;
      currentTotal = totalInvested + accumulatedInterest;
    }

    // Calculate Real Value (Deflating current total)
    // Formula: Real = Nominal / (1 + inflation)^period
    const inflationFactor = Math.pow(1 + inflationMonthly, i);
    const totalReal = currentTotal / inflationFactor;
    
    monthlyData.push({
      month: i,
      invested: parseFloat(totalInvested.toFixed(2)),
      interest: parseFloat((currentTotal - totalInvested).toFixed(2)),
      total: parseFloat(currentTotal.toFixed(2)),
      totalReal: parseFloat(totalReal.toFixed(2))
    });
  }

  const finalResult = monthlyData[monthlyData.length - 1];

  return {
    totalInvested: parseFloat(totalInvested.toFixed(2)),
    totalInterest: parseFloat((currentTotal - totalInvested).toFixed(2)),
    finalAmount: parseFloat(currentTotal.toFixed(2)),
    finalAmountReal: finalResult.totalReal,
    monthlyData
  };
};