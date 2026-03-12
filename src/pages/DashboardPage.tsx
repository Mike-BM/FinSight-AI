import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { AppLayout } from '@/components/layouts/AppLayout';
import { CashFlowChart } from '@/components/dashboard/CashFlowChart';
import { MarketDayCard } from '@/components/african/MarketDayCard';
import { MpesaConnectCard } from '@/components/african/MpesaConnectCard';
import { SeasonalAlerts } from '@/components/african/SeasonalAlerts';
import { PredictiveAlerts } from '@/components/alerts/PredictiveAlerts';
import { ProTierUpgrade } from '@/components/monetization/ProTierUpgrade';
import { SimpleAnalytics } from '@/components/analytics/SimpleAnalytics';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { getDashboardStats } from '@/db/api';
import { checkAndSeedDemoData } from '@/lib/seed-demo-data';
import { calculateStabilityScore } from '@/lib/stabilityScore';
import { formatCurrency, formatCurrencyCompact } from '@/lib/currency';
import { useTranslation } from '@/lib/i18n';
import type { DashboardStats } from '@/types';
import {
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Wallet,
  Smartphone,
  AlertCircle,
  Info,
  Lightbulb,
} from 'lucide-react';
import { toast } from 'sonner';

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const t = useTranslation(profile?.language || 'en');

  useEffect(() => {
    if (user) {
      loadDashboard();
    }
  }, [user]);

  const loadDashboard = async () => {
    if (!user) return;
    setLoading(true);
    try {
      // Check and seed demo data if needed
      const seeded = await checkAndSeedDemoData(user.id);
      if (seeded) {
        toast.success('Demo data loaded successfully!');
      }

      const data = await getDashboardStats(user.id);
      setStats(data);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSeedDemoData = async () => {
    if (!user) return;
    setSeeding(true);
    try {
      const { seedDemoData } = await import('@/lib/seed-demo-data');
      await seedDemoData(user.id);
      toast.success('Demo data added successfully!');
      await loadDashboard();
    } catch (error) {
      console.error('Error seeding demo data:', error);
      toast.error('Failed to add demo data');
    } finally {
      setSeeding(false);
    }
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-48 bg-muted" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-32 bg-muted" />
            <Skeleton className="h-32 bg-muted" />
            <Skeleton className="h-32 bg-muted" />
          </div>
          <Skeleton className="h-96 bg-muted" />
        </div>
      </AppLayout>
    );
  }

  if (!stats) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-96">
          <p className="text-muted-foreground">Failed to load dashboard data</p>
        </div>
      </AppLayout>
    );
  }

  // Calculate realistic stability score
  const stabilityResult = calculateStabilityScore(stats.recent_transactions);
  const balanceTrend = stats.cash_flow_data.reduce((sum, d) => sum + d.net, 0);
  const balanceTrendPercent = stats.balance > 0 ? (balanceTrend / stats.balance) * 100 : 0;

  // Calculate cash vs mobile money breakdown
  const cashTransactions = stats.recent_transactions.filter((t) => t.is_cash);
  const cashPercentage =
    stats.recent_transactions.length > 0
      ? Math.round((cashTransactions.length / stats.recent_transactions.length) * 100)
      : 50;
  const mobileMoneyPercentage = 100 - cashPercentage;

  // Generate dynamic insights
  const insights: Array<{
    type: 'success' | 'warning' | 'info';
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    message: string;
  }> = [];
  
  if (stats.recent_transactions.length < 10) {
    insights.push({
      type: 'info',
      icon: Lightbulb,
      title: 'Building Your Profile',
      message: `Add ${10 - stats.recent_transactions.length} more transactions for accurate AI predictions`,
    });
  } else {
    insights.push({
      type: 'success',
      icon: Sparkles,
      title: 'AI Ready',
      message: `Analyzed ${stats.recent_transactions.length} transactions. Ready to generate predictions.`,
    });
  }

  // Check for revenue trends
  const lastWeek = stats.recent_transactions.filter((t) => {
    const daysDiff =
      (new Date().getTime() - new Date(t.created_at).getTime()) / (1000 * 60 * 60 * 24);
    return daysDiff <= 7 && t.type === 'income';
  });
  const prevWeek = stats.recent_transactions.filter((t) => {
    const daysDiff =
      (new Date().getTime() - new Date(t.created_at).getTime()) / (1000 * 60 * 60 * 24);
    return daysDiff > 7 && daysDiff <= 14 && t.type === 'income';
  });

  const lastWeekTotal = lastWeek.reduce((sum, t) => sum + t.amount, 0);
  const prevWeekTotal = prevWeek.reduce((sum, t) => sum + t.amount, 0);

  if (prevWeekTotal > 0) {
    const change = ((lastWeekTotal - prevWeekTotal) / prevWeekTotal) * 100;
    if (change > 20) {
      insights.push({
        type: 'success',
        icon: TrendingUp,
        title: 'Revenue Surge',
        message: `Income up ${change.toFixed(1)}% vs last week. Great momentum!`,
      });
    } else if (change < -20) {
      insights.push({
        type: 'warning',
        icon: AlertCircle,
        title: 'Revenue Drop',
        message: `Income down ${Math.abs(change).toFixed(1)}% vs last week.`,
      });
    }
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold gradient-text">{t.dashboard_title}</h1>
            <p className="text-muted-foreground">Welcome back! Here's your business overview.</p>
          </div>
          {stats.recent_transactions.length < 5 && (
            <Button onClick={handleSeedDemoData} disabled={seeding} variant="outline">
              <Sparkles className="mr-2 h-4 w-4" />
              {seeding ? 'Adding...' : 'Add Demo Data'}
            </Button>
          )}
        </div>

        {/* Analytics Overview */}
        <SimpleAnalytics />

        {/* Alerts */}
        {stats.alert && (
          <div className="space-y-2">
            <div className="flex items-start gap-3 p-4 rounded-lg border border-warning/50 bg-warning/10">
              <AlertCircle className="h-5 w-5 text-warning mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-warning">{stats.alert}</p>
              </div>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Enhanced Balance Card */}
          <Card className="card-enhanced">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t.current_balance}</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-baseline gap-2">
                  <span
                    className={`text-3xl font-bold ${
                      stats.balance >= 0 ? 'text-success' : 'text-destructive'
                    }`}
                  >
                    {stats.balance >= 0 ? '+' : ''}
                    {formatCurrency(stats.balance, 'KES')}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  {balanceTrend >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-success" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-destructive" />
                  )}
                  <span className={balanceTrend >= 0 ? 'text-success' : 'text-destructive'}>
                    {Math.abs(balanceTrendPercent).toFixed(1)}%
                  </span>
                  <span className="text-muted-foreground">vs last week</span>
                </div>
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Cash</span>
                    <span className="font-medium">{cashPercentage}%</span>
                  </div>
                  <Progress value={cashPercentage} className="h-1.5" />
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Mobile Money</span>
                    <span className="font-medium">{mobileMoneyPercentage}%</span>
                  </div>
                  <Progress value={mobileMoneyPercentage} className="h-1.5" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Stability Score */}
          <Card className="card-enhanced">
            <CardHeader>
              <CardTitle className="text-sm font-medium">{t.stability_score}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-center">
                <div className="score-circle">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                    <circle
                      className="text-muted stroke-current"
                      strokeWidth="10"
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                    />
                    <circle
                      className={`${
                        stabilityResult.score >= 70
                          ? 'text-success'
                          : stabilityResult.score >= 40
                          ? 'text-warning'
                          : 'text-destructive'
                      } stroke-current transition-all duration-1000`}
                      strokeWidth="10"
                      strokeLinecap="round"
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      strokeDasharray={`${(stabilityResult.score / 100) * 251.2} 251.2`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="score-number">{stabilityResult.score}</span>
                    <span className="text-xs text-muted-foreground">/100</span>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-center">
                  <Badge
                    variant={stabilityResult.score >= 70 ? 'default' : 'secondary'}
                    className={
                      stabilityResult.score >= 70
                        ? 'bg-success/10 text-success'
                        : stabilityResult.score >= 40
                        ? 'bg-warning/10 text-warning'
                        : 'bg-destructive/10 text-destructive'
                    }
                  >
                    {stabilityResult.label}
                  </Badge>
                </div>
                <p className="text-xs text-center text-muted-foreground">
                  Based on transaction patterns and cash flow consistency
                </p>
                <div className="space-y-1 pt-2">
                  {stabilityResult.factors.map((factor, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs">
                      <div
                        className={`h-1.5 w-1.5 rounded-full ${
                          factor.positive ? 'bg-success' : 'bg-warning'
                        }`}
                      />
                      <span className="text-muted-foreground">
                        {factor.label}: {factor.score}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Insights Card */}
          <Card className="card-enhanced">
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                AI Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {insights.slice(0, 2).map((insight, idx) => {
                const Icon = insight.icon;
                return (
                  <div key={idx} className="flex items-start gap-2">
                    <Icon
                      className={`h-4 w-4 mt-0.5 ${
                        insight.type === 'success'
                          ? 'text-success'
                          : insight.type === 'warning'
                          ? 'text-warning'
                          : 'text-primary'
                      }`}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{insight.title}</p>
                      <p className="text-xs text-muted-foreground">{insight.message}</p>
                    </div>
                  </div>
                );
              })}
              <div className="space-y-2 pt-2">
                <Button className="w-full" size="sm" asChild>
                  <a href="/predictions">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    View 7-Day Forecast
                  </a>
                </Button>
                <Button className="w-full" size="sm" variant="outline" asChild>
                  <a href="/predictions">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Check Credit Score
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Cash Flow Chart - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-4">
            <CashFlowChart data={stats.cash_flow_data} language={profile?.language} />
            
            {/* African-Specific Features Row */}
            <div className="grid gap-4 md:grid-cols-2">
              <MarketDayCard transactions={stats.recent_transactions} />
              <MpesaConnectCard isConnected={false} />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Predictive Alerts */}
            <PredictiveAlerts
              transactions={stats.recent_transactions}
              balance={stats.balance}
            />

            {/* Seasonal Alerts */}
            <SeasonalAlerts currentMonth={new Date().getMonth()} />

            {/* Pro Tier Upgrade */}
            <ProTierUpgrade
              currentPlan="free"
              transactionCount={stats.recent_transactions.length}
              limitReached={stats.recent_transactions.length >= 50}
            />
            
            {/* Recent Transactions */}
            <Card className="card-enhanced">
              <CardHeader>
                <CardTitle>{t.recent_transactions}</CardTitle>
              </CardHeader>
              <CardContent>
              {stats.recent_transactions.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground text-sm mb-4">No recent transactions</p>
                  <Button onClick={handleSeedDemoData} disabled={seeding} size="sm">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Add Demo Data
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {stats.recent_transactions.slice(0, 5).map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-start justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div
                          className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
                            transaction.type === 'income' ? 'bg-success/10' : 'bg-destructive/10'
                          }`}
                        >
                          {transaction.type === 'income' ? (
                            <ArrowUpRight className="h-5 w-5 text-success" />
                          ) : (
                            <ArrowDownRight className="h-5 w-5 text-destructive" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{transaction.category}</p>
                          <p className="text-xs text-muted-foreground truncate">
                            {transaction.description || 'No description'}
                          </p>
                          <div className="flex items-center gap-1.5 mt-1">
                            {transaction.is_cash ? (
                              <Wallet className="h-3 w-3 text-muted-foreground" />
                            ) : (
                              <Smartphone className="h-3 w-3 text-muted-foreground" />
                            )}
                            <span className="text-xs text-muted-foreground">
                              {transaction.is_cash ? 'Cash' : 'M-Pesa'}
                            </span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">
                              {new Date(transaction.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0 ml-2">
                        <p
                          className={`font-semibold text-sm ${
                            transaction.type === 'income' ? 'text-success' : 'text-destructive'
                          }`}
                        >
                          {transaction.type === 'income' ? '+' : '-'}
                          {formatCurrencyCompact(transaction.amount, 'KES')}
                        </p>
                      </div>
                    </div>
                  ))}
                  <Button variant="ghost" className="w-full text-sm" asChild>
                    <a href="/transactions">View All Transactions →</a>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
