import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useTranslation } from '@/lib/i18n';
import type { Language } from '@/lib/i18n';

interface StabilityScoreProps {
  score: number;
  language?: Language;
}

export function StabilityScore({ score, language = 'en' }: StabilityScoreProps) {
  const t = useTranslation(language);

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-success';
    if (score >= 40) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 70) return 'Excellent';
    if (score >= 40) return 'Good';
    return 'Needs Improvement';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">{t.stability_score}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-center">
          <div className="relative h-32 w-32">
            <svg className="h-full w-full" viewBox="0 0 100 100">
              <circle
                className="text-muted stroke-current"
                strokeWidth="10"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
              />
              <circle
                className={`${getScoreColor(score)} stroke-current`}
                strokeWidth="10"
                strokeLinecap="round"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                strokeDasharray={`${(score / 100) * 251.2} 251.2`}
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-3xl font-bold ${getScoreColor(score)}`}>{score}</span>
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <Progress value={score} className="h-2" />
          <p className="text-center text-sm font-medium">{getScoreLabel(score)}</p>
          <p className="text-center text-xs text-muted-foreground">
            Based on transaction patterns and cash flow
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
