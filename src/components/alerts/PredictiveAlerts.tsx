import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, TrendingDown, Calendar, DollarSign, Bell } from 'lucide-react';
import type { Transaction } from '@/types';

interface PredictiveAlertsProps {
  transactions: Transaction[];
  balance: number;
}

export function PredictiveAlerts({ transactions, balance }: PredictiveAlertsProps) {
  const alerts = generatePredictiveAlerts(transactions, balance);

  if (alerts.length === 0) {
    return null;
  }

  return (
    <Card className="card-enhanced border-warning/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-warning" />
          Predictive Alerts
          <Badge variant="outline" className="ml-auto text-warning border-warning">
            {alerts.length} Alert{alerts.length > 1 ? 's' : ''}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.map((alert, idx) => (
          <Alert
            key={idx}
            className={`${
              alert.severity === 'high'
                ? 'border-destructive/50 bg-destructive/5'
                : 'border-warning/50 bg-warning/5'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
                  alert.severity === 'high' ? 'bg-destructive/20' : 'bg-warning/20'
                }`}
              >
                {alert.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-sm">{alert.title}</p>
                  {alert.daysAway !== undefined && (
                    <Badge variant="outline" className="text-xs">
                      {alert.daysAway === 0
                        ? 'Today'
                        : alert.daysAway === 1
                        ? 'Tomorrow'
                        : `${alert.daysAway} days`}
                    </Badge>
                  )}
                </div>
                <AlertDescription className="text-xs">{alert.description}</AlertDescription>
                {alert.action && (
                  <Button variant="outline" size="sm" className="mt-2 h-7 text-xs">
                    {alert.action}
                  </Button>
                )}
              </div>
            </div>
          </Alert>
        ))}
      </CardContent>
    </Card>
  );
}

interface PredictiveAlert {
  severity: 'high' | 'medium';
  title: string;
  description: string;
  action?: string;
  daysAway?: number;
  icon: React.ReactNode;
}

function generatePredictiveAlerts(
  transactions: Transaction[],
  balance: number
): PredictiveAlert[] {
  const alerts: PredictiveAlert[] = [];

  // Calculate daily burn rate
  const last7Days = transactions.filter(
    (t) => new Date(t.created_at) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  );
  const expenses7Days = last7Days
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const dailyBurnRate = expenses7Days / 7;

  // Alert 1: Cash shortfall prediction
  if (dailyBurnRate > 0) {
    const daysUntilZero = Math.floor(balance / dailyBurnRate);
    if (daysUntilZero <= 7 && daysUntilZero > 0) {
      alerts.push({
        severity: daysUntilZero <= 3 ? 'high' : 'medium',
        title: 'Cash Shortfall Predicted',
        description: `At your current spending rate (KSh ${dailyBurnRate.toLocaleString()}/day), you'll run out of cash in ${daysUntilZero} days.`,
        action: 'View Options',
        daysAway: daysUntilZero,
        icon: <AlertTriangle className="h-5 w-5 text-destructive" />,
      });
    }
  }

  // Alert 2: Recurring payment detection
  const recurringPayments = detectRecurringPayments(transactions);
  const today = new Date();
  recurringPayments.forEach((payment) => {
    const daysUntilDue = Math.ceil(
      (payment.nextDueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (daysUntilDue <= 5 && daysUntilDue >= 0) {
      const shortfall = payment.amount - balance;
      if (shortfall > 0) {
        alerts.push({
          severity: 'high',
          title: `${payment.category} Payment Due`,
          description: `Your ${payment.category.toLowerCase()} payment of KSh ${payment.amount.toLocaleString()} is due soon. You have a KSh ${shortfall.toLocaleString()} shortfall.`,
          action: 'Get Credit',
          daysAway: daysUntilDue,
          icon: <DollarSign className="h-5 w-5 text-warning" />,
        });
      }
    }
  });

  // Alert 3: Unusual spending pattern
  const last30Days = transactions.filter(
    (t) => new Date(t.created_at) >= new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
  );
  const expenses30Days = last30Days
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const avgMonthlyExpense = expenses30Days;

  const thisWeekExpenses = last7Days
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const expectedWeeklyExpense = avgMonthlyExpense / 4;

  if (thisWeekExpenses > expectedWeeklyExpense * 1.5) {
    alerts.push({
      severity: 'medium',
      title: 'Spending Above Normal',
      description: `Your expenses this week (KSh ${thisWeekExpenses.toLocaleString()}) are 50% higher than usual. Review your spending.`,
      action: 'View Breakdown',
      icon: <TrendingDown className="h-5 w-5 text-warning" />,
    });
  }

  // Alert 4: Slow sales period
  const income7Days = last7Days
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const income30Days = last30Days
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const avgWeeklyIncome = income30Days / 4;

  if (income7Days < avgWeeklyIncome * 0.7 && avgWeeklyIncome > 0) {
    alerts.push({
      severity: 'medium',
      title: 'Sales Below Average',
      description: `Your income this week is 30% below average. Consider promotions or reaching out to customers.`,
      action: 'Get Tips',
      icon: <TrendingDown className="h-5 w-5 text-warning" />,
    });
  }

  return alerts.slice(0, 3); // Show max 3 alerts
}

function detectRecurringPayments(transactions: Transaction[]): Array<{
  category: string;
  amount: number;
  nextDueDate: Date;
}> {
  // Group expenses by category
  const categoryGroups: Record<string, Transaction[]> = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      if (!categoryGroups[t.category]) {
        categoryGroups[t.category] = [];
      }
      categoryGroups[t.category].push(t);
    });

  const recurring: Array<{ category: string; amount: number; nextDueDate: Date }> = [];

  // Detect monthly patterns (Rent, Utilities)
  ['Rent', 'Utilities'].forEach((category) => {
    const txns = categoryGroups[category] || [];
    if (txns.length >= 2) {
      // Sort by date
      txns.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());

      // Get last transaction
      const lastTxn = txns[txns.length - 1];
      const lastDate = new Date(lastTxn.created_at);
      const avgAmount =
        txns.reduce((sum, t) => sum + Number(t.amount), 0) / txns.length;

      // Predict next due date (30 days from last)
      const nextDueDate = new Date(lastDate);
      nextDueDate.setDate(nextDueDate.getDate() + 30);

      recurring.push({
        category,
        amount: Math.round(avgAmount),
        nextDueDate,
      });
    }
  });

  return recurring;
}
