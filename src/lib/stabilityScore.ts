import type { Transaction } from '@/types';

interface StabilityScoreResult {
  score: number;
  label: string;
  color: string;
  factors: Array<{
    label: string;
    score: number;
    positive: boolean;
  }>;
  details: {
    consistency: number;
    growth: number;
    expenseRatio: number;
    activeDays: number;
  };
}

export function calculateStabilityScore(transactions: Transaction[]): StabilityScoreResult {
  // Not enough data
  if (transactions.length < 10) {
    return {
      score: 50,
      label: 'Building History',
      color: 'amber',
      factors: [
        { label: 'Transaction history', score: 30, positive: false },
        { label: 'Need more data', score: 50, positive: false },
      ],
      details: {
        consistency: 0,
        growth: 0,
        expenseRatio: 0,
        activeDays: 0,
      },
    };
  }

  const now = new Date();
  
  // Filter transactions by time periods
  const last30Days = transactions.filter((t) => {
    const daysDiff = (now.getTime() - new Date(t.created_at).getTime()) / (1000 * 60 * 60 * 24);
    return daysDiff <= 30;
  });

  const last90Days = transactions.filter((t) => {
    const daysDiff = (now.getTime() - new Date(t.created_at).getTime()) / (1000 * 60 * 60 * 24);
    return daysDiff <= 90;
  });

  // Component 1: Consistency Score (30%)
  const dailyTotals: Record<string, number> = {};
  last30Days.forEach((t) => {
    const date = t.created_at.split('T')[0];
    if (!dailyTotals[date]) dailyTotals[date] = 0;
    dailyTotals[date] += t.type === 'income' ? t.amount : -t.amount;
  });

  const values = Object.values(dailyTotals);
  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((sum, val) => sum + Math.pow(val - avg, 2), 0) / values.length;
  const stdDev = Math.sqrt(variance);
  const coefficientOfVariation = Math.abs(avg) > 0 ? (stdDev / Math.abs(avg)) : 1;
  const consistencyScore = Math.max(0, Math.min(100, 100 - coefficientOfVariation * 50));

  // Component 2: Growth Trend (25%)
  const firstHalf = last90Days.slice(0, Math.floor(last90Days.length / 2));
  const secondHalf = last90Days.slice(Math.floor(last90Days.length / 2));

  const firstAvg =
    firstHalf.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0) / 45;
  const secondAvg =
    secondHalf.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0) / 45;

  const growthRate = firstAvg > 0 ? ((secondAvg - firstAvg) / firstAvg) * 100 : 0;
  const growthScore = Math.min(100, Math.max(0, 50 + growthRate));

  // Component 3: Expense Ratio (25%)
  const totalIncome = last30Days
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = last30Days
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  const expenseRatio = totalIncome > 0 ? totalExpense / totalIncome : 1;
  const expenseScore = Math.max(0, Math.min(100, 100 - (expenseRatio - 0.5) * 100));

  // Component 4: Transaction Frequency (20%)
  const uniqueDays = Object.keys(dailyTotals).length;
  const frequencyScore = Math.min(100, (uniqueDays / 30) * 100);

  // Weighted total (capped at 95 for realism)
  const rawScore =
    consistencyScore * 0.3 + growthScore * 0.25 + expenseScore * 0.25 + frequencyScore * 0.2;

  // Cap at 95 for realism - no business is perfect
  const finalScore = Math.min(95, Math.round(rawScore));

  return {
    score: finalScore,
    label: getScoreLabel(finalScore),
    color: getScoreColor(finalScore),
    factors: [
      {
        label: 'Revenue consistency',
        score: Math.round(consistencyScore),
        positive: consistencyScore > 60,
      },
      { label: 'Growth trend', score: Math.round(growthScore), positive: growthScore > 50 },
      { label: 'Expense control', score: Math.round(expenseScore), positive: expenseScore > 70 },
      {
        label: 'Activity frequency',
        score: Math.round(frequencyScore),
        positive: frequencyScore > 50,
      },
    ],
    details: {
      consistency: Math.round(consistencyScore),
      growth: Math.round(growthScore),
      expenseRatio: Math.round(expenseRatio * 100),
      activeDays: uniqueDays,
    },
  };
}

function getScoreLabel(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 65) return 'Good';
  if (score >= 50) return 'Fair';
  if (score >= 35) return 'Needs Attention';
  return 'Critical';
}

function getScoreColor(score: number): string {
  if (score >= 80) return 'emerald';
  if (score >= 65) return 'teal';
  if (score >= 50) return 'amber';
  if (score >= 35) return 'orange';
  return 'rose';
}
