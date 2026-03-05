import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { AppLayout } from '@/components/layouts/AppLayout';
import { PeerComparison } from '@/components/community/PeerComparison';
import { BusinessCoach } from '@/components/ai/BusinessCoach';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getDashboardStats } from '@/db/api';
import { Skeleton } from '@/components/ui/skeleton';
import { Users, Bot } from 'lucide-react';

export default function InsightsPage() {
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [userStats, setUserStats] = useState({
    monthlyRevenue: 0,
    businessType: 'Retail',
    location: 'Nairobi',
    recentTransactions: 0,
  });

  useEffect(() => {
    if (user) {
      loadUserStats();
    }
  }, [user]);

  const loadUserStats = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await getDashboardStats(user.id);

      if (!data) {
        setLoading(false);
        return;
      }

      // Calculate monthly revenue from recent transactions
      const now = new Date();
      const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      const monthlyTransactions = data.recent_transactions.filter(
        (t) => new Date(t.created_at) >= thirtyDaysAgo
      );

      const monthlyRevenue = monthlyTransactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + Number(t.amount), 0);

      setUserStats({
        monthlyRevenue,
        businessType: 'Retail',
        location: 'Nairobi',
        recentTransactions: data.recent_transactions.length,
      });
    } catch (error) {
      console.error('Error loading user stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-48 bg-muted" />
          <Skeleton className="h-96 bg-muted" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Business Insights</h1>
          <p className="text-muted-foreground">
            Community insights and AI-powered business coaching
          </p>
        </div>

        <Tabs defaultValue="community" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="community" className="gap-2">
              <Users className="h-4 w-4" />
              Community
            </TabsTrigger>
            <TabsTrigger value="coach" className="gap-2">
              <Bot className="h-4 w-4" />
              AI Coach
            </TabsTrigger>
          </TabsList>

          <TabsContent value="community" className="space-y-6">
            <PeerComparison userStats={userStats} />
          </TabsContent>

          <TabsContent value="coach">
            <BusinessCoach userData={userStats} />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
