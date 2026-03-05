import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Users, Award, MapPin, ThumbsUp, Lightbulb } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';

interface PeerComparisonProps {
  userStats: {
    monthlyRevenue: number;
    businessType?: string;
    location?: string;
  };
}

export function PeerComparison({ userStats }: PeerComparisonProps) {
  // Anonymous aggregated data from similar businesses
  const peerData = {
    yourRank: 65, // percentile
    communitySize: 1247, // number of similar businesses
    averageRevenue: 45000,
    topPerformerRevenue: 120000,
    yourRevenue: userStats.monthlyRevenue,

    // Breakdown by business type
    comparison: [
      { name: 'You', value: userStats.monthlyRevenue, color: '#10b981' },
      { name: 'Average', value: 45000, color: '#64748b' },
      { name: 'Top 10%', value: 85000, color: '#f59e0b' },
      { name: 'Best', value: 120000, color: '#8b5cf6' },
    ],

    // Location-based insights
    locationInsights: {
      yourArea: userStats.location || 'Kibera Market',
      averageRent: 15000,
      yourRent: 12000,
      rentSavings: 3000,
      marketTrend: 'up 12% this month',
    },
  };

  const topTips = [
    { tip: 'I restock on Tuesdays when prices are 15% lower', likes: 234 },
    { tip: 'Offering M-Pesa cashback increased my sales by 30%', likes: 189 },
    { tip: 'Joining the buyers cooperative cut my costs by 20%', likes: 156 },
  ];

  return (
    <div className="space-y-4">
      <Card className="card-enhanced">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <CardTitle>How You Compare</CardTitle>
            </div>
            <Badge variant="outline" className="gap-1">
              <MapPin className="h-3 w-3" />
              {peerData.locationInsights.yourArea}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Rank Badge */}
          <div className="flex items-center gap-4 p-4 rounded-lg bg-success/10 border border-success/20">
            <div className="h-16 w-16 rounded-full bg-success/20 flex items-center justify-center">
              <Award className="h-8 w-8 text-success" />
            </div>
            <div className="flex-1">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-success">
                  Top {100 - peerData.yourRank}%
                </span>
                <span className="text-sm text-muted-foreground">
                  of {peerData.communitySize.toLocaleString()} similar businesses
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                You're outperforming {peerData.yourRank}% of{' '}
                {userStats.businessType || 'retail'} businesses in your area
              </p>
            </div>
          </div>

          {/* Comparison Chart */}
          <div className="space-y-2">
            <p className="text-sm font-medium">Monthly Revenue Comparison</p>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={peerData.comparison}>
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    formatter={(value: number) => `KSh ${value.toLocaleString()}`}
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {peerData.comparison.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Local Insight */}
          <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
            <Lightbulb className="h-5 w-5 text-primary mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-primary">Local Insight</p>
              <p className="text-sm text-muted-foreground mt-1">
                Businesses in {peerData.locationInsights.yourArea} with your revenue typically
                expand inventory by 20% in Q2. Consider this growth strategy.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Anonymous Tips from Top Performers */}
      <Card className="card-enhanced">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Tips from Top Performers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {topTips.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors"
              >
                <div className="flex-1">
                  <p className="text-sm italic text-muted-foreground">"{item.tip}"</p>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground shrink-0">
                  <ThumbsUp className="h-4 w-4" />
                  <span className="text-xs font-medium">{item.likes}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
