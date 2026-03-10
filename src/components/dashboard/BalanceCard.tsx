import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';
import type { Language } from '@/lib/i18n';

interface BalanceCardProps {
  balance: number;
  language?: Language;
}

export function BalanceCard({ balance, language = 'en' }: BalanceCardProps) {
  const t = useTranslation(language);
  const isPositive = balance >= 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{t.current_balance}</CardTitle>
        {isPositive ? (
          <TrendingUp className="h-4 w-4 text-success" />
        ) : (
          <TrendingDown className="h-4 w-4 text-destructive" />
        )}
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-bold ${isPositive ? 'text-success' : 'text-destructive'}`}>
          {balance >= 0 ? '+' : ''}
          {balance.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
          })}
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          {isPositive ? 'Positive balance' : 'Negative balance'}
        </p>
      </CardContent>
    </Card>
  );
}
