import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, Calendar, TrendingDown, TrendingUp, CloudRain } from 'lucide-react';

interface SeasonalAlertsProps {
  currentMonth: number;
}

export function SeasonalAlerts({ currentMonth }: SeasonalAlertsProps) {
  const alerts = getSeasonalAlerts(currentMonth);

  if (alerts.length === 0) {
    return null;
  }

  return (
    <Card className="card-enhanced">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Seasonal Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.map((alert, idx) => (
          <Alert
            key={idx}
            className={`${
              alert.type === 'warning'
                ? 'border-warning/50 bg-warning/5'
                : alert.type === 'opportunity'
                ? 'border-success/50 bg-success/5'
                : 'border-primary/50 bg-primary/5'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
                  alert.type === 'warning'
                    ? 'bg-warning/20'
                    : alert.type === 'opportunity'
                    ? 'bg-success/20'
                    : 'bg-primary/20'
                }`}
              >
                {alert.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-sm">{alert.title}</p>
                  <Badge variant="outline" className="text-xs">
                    {alert.season}
                  </Badge>
                </div>
                <AlertDescription className="text-xs">{alert.description}</AlertDescription>
                {alert.action && (
                  <p className="text-xs font-medium text-primary mt-2">
                    💡 {alert.action}
                  </p>
                )}
              </div>
            </div>
          </Alert>
        ))}
      </CardContent>
    </Card>
  );
}

interface SeasonalAlert {
  type: 'warning' | 'opportunity' | 'info';
  season: string;
  title: string;
  description: string;
  action?: string;
  icon: React.ReactNode;
}

function getSeasonalAlerts(month: number): SeasonalAlert[] {
  const alerts: SeasonalAlert[] = [];

  // School Fees Seasons (January, May, September)
  if ([0, 4, 8].includes(month)) {
    alerts.push({
      type: 'warning',
      season: 'School Fees',
      title: 'School Fees Season Starting',
      description:
        'Your expenses typically rise 40% during school fees months. Plan ahead to avoid cash shortfalls.',
      action: 'Set aside KSh 15,000 now to cover the increase',
      icon: <AlertTriangle className="h-5 w-5 text-warning" />,
    });
  }

  // Pre-school fees preparation (December, April, August)
  if ([11, 3, 7].includes(month)) {
    alerts.push({
      type: 'info',
      season: 'Preparation',
      title: 'School Fees Coming Next Month',
      description: 'Start building your buffer now. Businesses in your area save 20% extra this month.',
      action: 'Reduce non-essential expenses by 15%',
      icon: <Calendar className="h-5 w-5 text-primary" />,
    });
  }

  // Harvest Season (October-November for most of Kenya)
  if ([9, 10].includes(month)) {
    alerts.push({
      type: 'opportunity',
      season: 'Harvest',
      title: 'Harvest Season Opportunity',
      description:
        'Farmers have more cash now. Retail businesses see 25% sales increase during harvest months.',
      action: 'Stock up on popular items - demand is high',
      icon: <TrendingUp className="h-5 w-5 text-success" />,
    });
  }

  // Rainy Season (March-May, October-December)
  if ([2, 3, 4, 9, 10, 11].includes(month)) {
    alerts.push({
      type: 'warning',
      season: 'Rainy Season',
      title: 'Rainy Season Transport Costs',
      description:
        'Transport costs typically increase 20-30% during rainy season. Factor this into your pricing.',
      action: 'Negotiate bulk delivery rates with suppliers',
      icon: <CloudRain className="h-5 w-5 text-primary" />,
    });
  }

  // Holiday Season (December)
  if (month === 11) {
    alerts.push({
      type: 'opportunity',
      season: 'Holidays',
      title: 'Holiday Sales Peak',
      description:
        'December is the highest sales month for most businesses. Stock levels should be 50% higher than normal.',
      action: 'Order inventory early to avoid stockouts',
      icon: <TrendingUp className="h-5 w-5 text-success" />,
    });
  }

  // Slow Season (February-March)
  if ([1, 2].includes(month)) {
    alerts.push({
      type: 'warning',
      season: 'Slow Period',
      title: 'Slow Season Ahead',
      description:
        'Sales typically drop 15-20% in Feb-March. Build cash reserves now to weather the slow period.',
      action: 'Focus on customer retention and promotions',
      icon: <TrendingDown className="h-5 w-5 text-warning" />,
    });
  }

  return alerts;
}
