import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { AppLayout } from '@/components/layouts/AppLayout';
import { AchievementSystem } from '@/components/gamification/AchievementSystem';
import { WhatsAppConnect } from '@/components/whatsapp/WhatsAppConnect';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getDashboardStats } from '@/db/api';
import { Skeleton } from '@/components/ui/skeleton';
import { Trophy, MessageCircle } from 'lucide-react';

export default function GamificationPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [userStats, setUserStats] = useState({
    transactionCount: 0,
    streakDays: 0,
    savingsRate: 0,
    predictionsGenerated: 0,
    creditScore: 0,
    marketDaySales: 0,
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

      // Calculate stats from dashboard data
      const transactionCount = data.recent_transactions.length;

      // Calculate streak (simplified - count consecutive days with transactions)
      const streakDays = calculateStreak(data.recent_transactions);

      // Calculate savings rate
      const income = data.recent_transactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + Number(t.amount), 0);
      const expenses = data.recent_transactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + Number(t.amount), 0);
      const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;

      // Mock other stats (in production, these would come from database)
      const predictionsGenerated = 0; // Track in predictions table
      const creditScore = 72; // From credit score calculation
      const marketDaySales = transactionCount; // Count market day transactions

      setUserStats({
        transactionCount,
        streakDays,
        savingsRate: Math.round(savingsRate),
        predictionsGenerated,
        creditScore,
        marketDaySales,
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
          <h1 className="text-3xl font-bold gradient-text">Rewards & Engagement</h1>
          <p className="text-muted-foreground">
            Unlock achievements and stay connected with WhatsApp notifications
          </p>
        </div>

        <Tabs defaultValue="achievements" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="achievements" className="gap-2">
              <Trophy className="h-4 w-4" />
              Achievements
            </TabsTrigger>
            <TabsTrigger value="whatsapp" className="gap-2">
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </TabsTrigger>
          </TabsList>

          <TabsContent value="achievements">
            <AchievementSystem userStats={userStats} />
          </TabsContent>

          <TabsContent value="whatsapp">
            <WhatsAppConnect />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}

function calculateStreak(transactions: any[]): number {
  if (transactions.length === 0) return 0;

  // Sort transactions by date
  const sorted = [...transactions].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (let i = 0; i < sorted.length; i++) {
    const txnDate = new Date(sorted[i].created_at);
    txnDate.setHours(0, 0, 0, 0);

    const daysDiff = Math.floor(
      (currentDate.getTime() - txnDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysDiff === streak) {
      streak++;
    } else if (daysDiff > streak) {
      break;
    }
  }

  return streak;
}
