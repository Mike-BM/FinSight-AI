// User and Profile types
export type UserRole = 'user' | 'admin';

export interface Profile {
  id: string;
  phone: string | null;
  name: string | null;
  language: 'en' | 'sw' | 'fr';
  role: UserRole;
  created_at: string;
  updated_at: string;
}

// Transaction types
export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  user_id: string;
  amount: number;
  type: TransactionType;
  category: string;
  description: string | null;
  is_cash: boolean;
  created_at: string;
}

export interface TransactionFormData {
  amount: number;
  type: TransactionType;
  category: string;
  description?: string;
  is_cash: boolean;
}

// Prediction types
export type PredictionType = 'cash_flow' | 'risk';

export interface DailyPrediction {
  date: string;
  predicted_income: number;
  predicted_expense: number;
  net_flow: number;
  confidence: number;
  alert?: string;
  explanation: string;
}

export interface Prediction {
  id: string;
  user_id: string;
  prediction_type: PredictionType;
  prediction_data: DailyPrediction[];
  confidence: number;
  created_at: string;
}

// Credit Score types
export interface CreditScoreFactor {
  name: string;
  impact: 'positive' | 'negative' | 'neutral';
  description: string;
}

export interface CreditScore {
  id: string;
  user_id: string;
  score: number;
  factors: CreditScoreFactor[];
  advice: string;
  updated_at: string;
}

// Dashboard types
export interface DashboardStats {
  balance: number;
  stability_score: number;
  recent_transactions: Transaction[];
  cash_flow_data: CashFlowData[];
  alert?: string;
}

export interface CashFlowData {
  date: string;
  income: number;
  expense: number;
  net: number;
}
