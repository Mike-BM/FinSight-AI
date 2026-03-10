import { supabase } from './supabase';
import type {
  Profile,
  Transaction,
  TransactionFormData,
  Prediction,
  CreditScore,
  DashboardStats,
  CashFlowData,
} from '@/types';

// Profile API
export async function getProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    console.error('Error fetching profile:', error);
    return null;
  }
  return data;
}

export async function updateProfile(
  userId: string,
  updates: Partial<Profile>
): Promise<boolean> {
  const { error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId);

  if (error) {
    console.error('Error updating profile:', error);
    return false;
  }
  return true;
}

// Transaction API
export async function getTransactions(
  userId: string,
  limit = 50,
  offset = 0
): Promise<Transaction[]> {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) {
    console.error('Error fetching transactions:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
}

export async function getTransactionsByType(
  userId: string,
  type: 'income' | 'expense' | 'all',
  limit = 50
): Promise<Transaction[]> {
  let query = supabase
    .from('transactions')
    .select('*')
    .eq('user_id', userId);

  if (type !== 'all') {
    query = query.eq('type', type);
  }

  const { data, error } = await query
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching transactions by type:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
}

export async function createTransaction(
  userId: string,
  transaction: TransactionFormData
): Promise<Transaction | null> {
  const { data, error } = await supabase
    .from('transactions')
    .insert({
      user_id: userId,
      ...transaction,
    })
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error creating transaction:', error);
    return null;
  }
  return data;
}

export async function deleteTransaction(transactionId: string): Promise<boolean> {
  const { error } = await supabase
    .from('transactions')
    .delete()
    .eq('id', transactionId);

  if (error) {
    console.error('Error deleting transaction:', error);
    return false;
  }
  return true;
}

// Get transactions for last N days
export async function getRecentTransactions(
  userId: string,
  days = 7
): Promise<Transaction[]> {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', userId)
    .gte('created_at', startDate.toISOString())
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching recent transactions:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
}

// Prediction API
export async function getLatestPrediction(
  userId: string
): Promise<Prediction | null> {
  const { data, error } = await supabase
    .from('predictions')
    .select('*')
    .eq('user_id', userId)
    .eq('prediction_type', 'cash_flow')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error('Error fetching prediction:', error);
    return null;
  }
  return data;
}

export async function createPrediction(
  userId: string,
  prediction: Omit<Prediction, 'id' | 'user_id' | 'created_at'>
): Promise<Prediction | null> {
  const { data, error } = await supabase
    .from('predictions')
    .insert({
      user_id: userId,
      ...prediction,
    })
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error creating prediction:', error);
    return null;
  }
  return data;
}

// Credit Score API
export async function getLatestCreditScore(
  userId: string
): Promise<CreditScore | null> {
  const { data, error } = await supabase
    .from('credit_scores')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error('Error fetching credit score:', error);
    return null;
  }
  return data;
}

export async function upsertCreditScore(
  userId: string,
  score: number,
  factors: any[],
  advice: string
): Promise<CreditScore | null> {
  // Check if credit score exists
  const existing = await getLatestCreditScore(userId);

  if (existing) {
    // Update existing
    const { data, error } = await supabase
      .from('credit_scores')
      .update({
        score,
        factors,
        advice,
        updated_at: new Date().toISOString(),
      })
      .eq('id', existing.id)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error updating credit score:', error);
      return null;
    }
    return data;
  }

  // Create new
  const { data, error } = await supabase
    .from('credit_scores')
    .insert({
      user_id: userId,
      score,
      factors,
      advice,
    })
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error creating credit score:', error);
    return null;
  }
  return data;
}

// Dashboard API
export async function getDashboardStats(
  userId: string
): Promise<DashboardStats | null> {
  try {
    // Get recent transactions (last 7 days)
    const recentTransactions = await getRecentTransactions(userId, 7);

    // Calculate balance from all transactions
    const allTransactions = await getTransactions(userId, 1000);
    const balance = allTransactions.reduce((acc, t) => {
      return t.type === 'income' ? acc + Number(t.amount) : acc - Number(t.amount);
    }, 0);

    // Calculate 7-day cash flow data
    const cashFlowData: CashFlowData[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];

      const dayTransactions = recentTransactions.filter(
        (t) => t.created_at.split('T')[0] === dateStr
      );

      const income = dayTransactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + Number(t.amount), 0);

      const expense = dayTransactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + Number(t.amount), 0);

      cashFlowData.push({
        date: dateStr,
        income,
        expense,
        net: income - expense,
      });
    }

    // Calculate stability score (0-100)
    // Based on: transaction consistency, positive cash flow, transaction volume
    let stabilityScore = 50; // Base score

    if (recentTransactions.length > 0) {
      const avgDailyTransactions = recentTransactions.length / 7;
      stabilityScore += Math.min(avgDailyTransactions * 5, 20); // Up to +20 for activity

      const netFlow = cashFlowData.reduce((sum, d) => sum + d.net, 0);
      if (netFlow > 0) {
        stabilityScore += 20; // +20 for positive net flow
      } else if (netFlow < 0) {
        stabilityScore -= 10; // -10 for negative net flow
      }

      // Check consistency (transactions on multiple days)
      const daysWithTransactions = new Set(
        recentTransactions.map((t) => t.created_at.split('T')[0])
      ).size;
      stabilityScore += Math.min(daysWithTransactions * 2, 10); // Up to +10 for consistency
    }

    stabilityScore = Math.max(0, Math.min(100, stabilityScore));

    // Generate alert if needed
    let alert: string | undefined;
    const netFlow = cashFlowData.reduce((sum, d) => sum + d.net, 0);
    if (netFlow < 0 && Math.abs(netFlow) > balance * 0.5) {
      alert = 'Warning: Your expenses are significantly higher than income this week.';
    } else if (balance < 0) {
      alert = 'Alert: Your account balance is negative. Consider reducing expenses.';
    }

    return {
      balance,
      stability_score: Math.round(stabilityScore),
      recent_transactions: recentTransactions.slice(0, 5),
      cash_flow_data: cashFlowData,
      alert,
    };
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return null;
  }
}
