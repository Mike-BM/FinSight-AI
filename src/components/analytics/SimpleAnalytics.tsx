import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Users, Sparkles, Award } from 'lucide-react';

export function SimpleAnalytics() {
  // Mock stats - in production, these would come from database
  const stats = {
    totalUsers: 1247,
    totalTransactions: 45600,
    predictionsGenerated: 8900,
    avgCreditScore: 68,
  };

  return (
    <div className="grid gap-4 md:grid-cols-4">
      <Card className="card-enhanced border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Active Businesses</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="card-enhanced border-success/20 bg-gradient-to-br from-success/5 to-success/10">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-success/20 flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.totalTransactions.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Transactions Tracked</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="card-enhanced border-warning/20 bg-gradient-to-br from-warning/5 to-warning/10">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-warning/20 flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.predictionsGenerated.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">AI Predictions</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="card-enhanced border-secondary/20 bg-gradient-to-br from-secondary/5 to-secondary/10">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center">
              <Award className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.avgCreditScore}</p>
              <p className="text-xs text-muted-foreground">Avg Credit Score</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
