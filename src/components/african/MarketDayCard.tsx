import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, TrendingUp, ShoppingCart, AlertCircle } from 'lucide-react';
import type { Transaction } from '@/types';

interface MarketDayCardProps {
  transactions: Transaction[];
}

export function MarketDayCard({ transactions }: MarketDayCardProps) {
  // Detect market days from transaction patterns
  const marketDayAnalysis = analyzeMarketDays(transactions);

  if (!marketDayAnalysis.hasPattern) {
    return null;
  }

  const daysUntilMarket = getDaysUntilNextMarketDay(marketDayAnalysis.marketDays);
  const nextMarketDay = getNextMarketDayName(marketDayAnalysis.marketDays);

  return (
    <Card className="card-enhanced border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Market Day Intelligence
          </CardTitle>
          <Badge variant="default" className="bg-primary">
            {daysUntilMarket === 0 ? 'Today!' : `${daysUntilMarket} days`}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Next Market Day Prediction */}
        <div className="p-4 rounded-lg bg-card border border-primary/20">
          <div className="flex items-start gap-3">
            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-lg">
                {daysUntilMarket === 0 ? "It's Market Day!" : `Next: ${nextMarketDay}`}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Expected income: KSh {marketDayAnalysis.avgMarketDayIncome.toLocaleString()} - KSh{' '}
                {(marketDayAnalysis.avgMarketDayIncome * 1.2).toLocaleString()}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{
                      width: `${Math.min(
                        100,
                        (marketDayAnalysis.avgMarketDayIncome /
                          marketDayAnalysis.avgMarketDayIncome) *
                          100
                      )}%`,
                    }}
                  />
                </div>
                <span className="text-xs font-medium text-primary">
                  +{marketDayAnalysis.marketDayBoost}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Market Pattern Insights */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Your Market Pattern:</p>
          <div className="flex flex-wrap gap-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, idx) => {
              const isMarketDay = marketDayAnalysis.marketDays.includes(idx);
              return (
                <div
                  key={day}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                    isMarketDay
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>

        {/* Restocking Suggestion */}
        {daysUntilMarket <= 2 && daysUntilMarket > 0 && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-warning/10 border border-warning/20">
            <ShoppingCart className="h-4 w-4 text-warning mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-warning">Restocking Reminder</p>
              <p className="text-xs text-muted-foreground mt-1">
                {daysUntilMarket === 1
                  ? 'Restock today for best prices before market day'
                  : 'Consider restocking tomorrow - prices typically 15% lower mid-week'}
              </p>
            </div>
          </div>
        )}

        {/* Performance Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-muted/50">
            <p className="text-xs text-muted-foreground">Market Days</p>
            <p className="text-lg font-bold text-success">
              KSh {marketDayAnalysis.avgMarketDayIncome.toLocaleString()}
            </p>
          </div>
          <div className="p-3 rounded-lg bg-muted/50">
            <p className="text-xs text-muted-foreground">Regular Days</p>
            <p className="text-lg font-bold">
              KSh {marketDayAnalysis.avgRegularDayIncome.toLocaleString()}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function analyzeMarketDays(transactions: Transaction[]): {
  hasPattern: boolean;
  marketDays: number[];
  avgMarketDayIncome: number;
  avgRegularDayIncome: number;
  marketDayBoost: number;
} {
  // Group transactions by day of week
  const dayStats: Record<number, { income: number; count: number }> = {};

  transactions
    .filter((t) => t.type === 'income')
    .forEach((t) => {
      const day = new Date(t.created_at).getDay();
      if (!dayStats[day]) {
        dayStats[day] = { income: 0, count: 0 };
      }
      dayStats[day].income += Number(t.amount);
      dayStats[day].count++;
    });

  // Calculate average income per day
  const dayAverages = Object.entries(dayStats).map(([day, stats]) => ({
    day: parseInt(day),
    avg: stats.income / stats.count,
    count: stats.count,
  }));

  if (dayAverages.length < 3) {
    return {
      hasPattern: false,
      marketDays: [],
      avgMarketDayIncome: 0,
      avgRegularDayIncome: 0,
      marketDayBoost: 0,
    };
  }

  // Sort by average income
  dayAverages.sort((a, b) => b.avg - a.avg);

  // Top 2 days are likely market days (if significantly higher)
  const topDay = dayAverages[0];
  const secondDay = dayAverages[1];
  const avgIncome = dayAverages.reduce((sum, d) => sum + d.avg, 0) / dayAverages.length;

  const marketDays: number[] = [];
  let marketDayIncome = 0;
  let marketDayCount = 0;

  // A day is a market day if it's 30% above average
  if (topDay.avg > avgIncome * 1.3) {
    marketDays.push(topDay.day);
    marketDayIncome += topDay.avg * topDay.count;
    marketDayCount += topDay.count;
  }

  if (secondDay.avg > avgIncome * 1.3) {
    marketDays.push(secondDay.day);
    marketDayIncome += secondDay.avg * secondDay.count;
    marketDayCount += secondDay.count;
  }

  const avgMarketDayIncome = marketDayCount > 0 ? marketDayIncome / marketDayCount : 0;
  const regularDays = dayAverages.filter((d) => !marketDays.includes(d.day));
  const avgRegularDayIncome =
    regularDays.length > 0
      ? regularDays.reduce((sum, d) => sum + d.avg, 0) / regularDays.length
      : 0;

  const marketDayBoost =
    avgRegularDayIncome > 0
      ? Math.round(((avgMarketDayIncome - avgRegularDayIncome) / avgRegularDayIncome) * 100)
      : 0;

  return {
    hasPattern: marketDays.length > 0,
    marketDays,
    avgMarketDayIncome: Math.round(avgMarketDayIncome),
    avgRegularDayIncome: Math.round(avgRegularDayIncome),
    marketDayBoost,
  };
}

function getDaysUntilNextMarketDay(marketDays: number[]): number {
  const today = new Date().getDay();
  const sortedDays = [...marketDays].sort((a, b) => a - b);

  for (const day of sortedDays) {
    if (day === today) return 0;
    if (day > today) return day - today;
  }

  // Next market day is next week
  return 7 - today + sortedDays[0];
}

function getNextMarketDayName(marketDays: number[]): string {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const today = new Date().getDay();
  const sortedDays = [...marketDays].sort((a, b) => a - b);

  for (const day of sortedDays) {
    if (day >= today) return days[day];
  }

  return days[sortedDays[0]];
}
