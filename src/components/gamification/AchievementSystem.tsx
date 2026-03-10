import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Trophy,
  Target,
  Flame,
  Star,
  Zap,
  Shield,
  TrendingUp,
  Wallet,
  Calendar,
  Award,
  Lock,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  points: number;
  condition: (stats: UserStats) => boolean;
}

interface UserStats {
  transactionCount: number;
  streakDays: number;
  savingsRate: number;
  predictionsGenerated: number;
  creditScore: number;
  marketDaySales: number;
}

interface AchievementSystemProps {
  userStats: UserStats;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_log',
    title: 'First Steps',
    description: 'Log your first transaction',
    icon: Wallet,
    color: 'emerald',
    points: 10,
    condition: (stats) => stats.transactionCount >= 1,
  },
  {
    id: 'week_streak',
    title: 'Consistent Trader',
    description: 'Log transactions for 7 days straight',
    icon: Flame,
    color: 'orange',
    points: 50,
    condition: (stats) => stats.streakDays >= 7,
  },
  {
    id: 'savings_goal',
    title: 'Smart Saver',
    description: 'Save 20% of income for one month',
    icon: Target,
    color: 'blue',
    points: 100,
    condition: (stats) => stats.savingsRate >= 20,
  },
  {
    id: 'predictions_master',
    title: 'Future Planner',
    description: 'Generate 10 AI predictions',
    icon: Zap,
    color: 'purple',
    points: 75,
    condition: (stats) => stats.predictionsGenerated >= 10,
  },
  {
    id: 'credit_builder',
    title: 'Credit Builder',
    description: 'Reach credit score of 70+',
    icon: Shield,
    color: 'teal',
    points: 150,
    condition: (stats) => stats.creditScore >= 70,
  },
  {
    id: 'market_master',
    title: 'Market Master',
    description: 'Track 20 market day sales',
    icon: TrendingUp,
    color: 'amber',
    points: 100,
    condition: (stats) => stats.marketDaySales >= 20,
  },
];

export function AchievementSystem({ userStats }: AchievementSystemProps) {
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [showCelebration, setShowCelebration] = useState<Achievement | null>(null);
  const [totalPoints, setTotalPoints] = useState(0);

  useEffect(() => {
    const newlyUnlocked = ACHIEVEMENTS.filter((ach) => {
      const isUnlocked = ach.condition(userStats);
      const wasPreviouslyUnlocked = unlocked.includes(ach.id);

      if (isUnlocked && !wasPreviouslyUnlocked) {
        // Trigger celebration
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#f59e0b', '#3b82f6', '#8b5cf6'],
        });
        setShowCelebration(ach);
        setTimeout(() => setShowCelebration(null), 5000);
      }

      return isUnlocked;
    });

    setUnlocked(newlyUnlocked.map((a) => a.id));
    setTotalPoints(newlyUnlocked.reduce((sum, a) => sum + a.points, 0));
  }, [userStats, unlocked]);

  const currentLevel = Math.floor(totalPoints / 100);
  const pointsToNextLevel = 100 - (totalPoints % 100);
  const levelProgress = (totalPoints % 100);

  return (
    <div className="space-y-6">
      {/* Points Header */}
      <Card className="card-enhanced border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-14 w-14 rounded-full bg-primary/20 flex items-center justify-center">
                <Trophy className="h-7 w-7 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold">{totalPoints} Points</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Level {currentLevel + 1}: {getLevelName(currentLevel)}
                </p>
              </div>
            </div>
            <Badge variant="outline" className="text-lg px-4 py-2">
              <Star className="h-4 w-4 mr-1" />
              {unlocked.length}/{ACHIEVEMENTS.length}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress to Level {currentLevel + 2}</span>
              <span className="font-medium">{levelProgress}/100</span>
            </div>
            <Progress value={levelProgress} className="h-3" />
            <p className="text-xs text-muted-foreground text-center">
              {pointsToNextLevel} points to next level
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Achievement Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((achievement) => {
          const isUnlocked = unlocked.includes(achievement.id);
          const Icon = achievement.icon;

          return (
            <Card
              key={achievement.id}
              className={`card-enhanced transition-all duration-300 ${
                isUnlocked
                  ? 'border-primary/50 bg-gradient-to-br from-primary/5 to-primary/10 scale-in'
                  : 'opacity-60 grayscale'
              }`}
            >
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <div
                    className={`h-12 w-12 rounded-full flex items-center justify-center shrink-0 ${
                      isUnlocked
                        ? `bg-${achievement.color}-500/20`
                        : 'bg-muted'
                    }`}
                  >
                    {isUnlocked ? (
                      <Icon className={`h-6 w-6 text-${achievement.color}-500`} />
                    ) : (
                      <Lock className="h-6 w-6 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{achievement.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {achievement.description}
                    </p>
                    {isUnlocked ? (
                      <Badge variant="default" className="mt-2 bg-success">
                        <Award className="h-3 w-3 mr-1" />
                        +{achievement.points} pts
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="mt-2">
                        {achievement.points} pts
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Celebration Modal */}
      {showCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
          <Card className="w-full max-w-md mx-4 border-primary shadow-2xl bounce-in">
            <CardContent className="pt-6 text-center">
              <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Achievement Unlocked!</h2>
              <h3 className="text-xl font-semibold text-primary mb-2">
                {showCelebration.title}
              </h3>
              <p className="text-muted-foreground mb-4">{showCelebration.description}</p>
              <Badge variant="default" className="text-lg px-6 py-2 bg-success">
                <Star className="h-5 w-5 mr-2" />
                +{showCelebration.points} Points
              </Badge>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function getLevelName(level: number): string {
  const levels = [
    'Beginner Trader',
    'Emerging Entrepreneur',
    'Growing Business',
    'Market Leader',
    'Business Mogul',
    'Industry Titan',
  ];
  return levels[level] || 'Legend';
}
