import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Sparkles, Zap, Crown } from 'lucide-react';
import { toast } from 'sonner';

interface ProTierUpgradeProps {
  currentPlan?: 'free' | 'pro' | 'business';
  transactionCount?: number;
  limitReached?: boolean;
}

export function ProTierUpgrade({
  currentPlan = 'free',
  transactionCount = 0,
  limitReached = false,
}: ProTierUpgradeProps) {
  if (currentPlan !== 'free') {
    return null;
  }

  const handleUpgrade = (tier: 'pro' | 'business') => {
    // Mock upgrade - in production, integrate with payment gateway
    toast.success(`Upgrade to ${tier.toUpperCase()} initiated! Redirecting to payment...`);
  };

  return (
    <Card className="card-enhanced border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Upgrade to Pro
          </CardTitle>
          {limitReached && (
            <Badge variant="destructive" className="animate-pulse">
              Limit Reached
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Free Tier Status */}
        <div className="p-3 rounded-lg bg-muted/50 border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Free Plan</span>
            <Badge variant="outline">Current</Badge>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Transactions</span>
              <span className="font-medium">
                {transactionCount}/50 this month
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  transactionCount >= 50
                    ? 'bg-destructive'
                    : transactionCount >= 40
                    ? 'bg-warning'
                    : 'bg-primary'
                }`}
                style={{ width: `${Math.min(100, (transactionCount / 50) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Pro Tier */}
        <div className="p-4 rounded-lg border-2 border-primary bg-card hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              <span className="font-bold text-lg">Pro</span>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">KSh 500</div>
              <div className="text-xs text-muted-foreground">/month</div>
            </div>
          </div>

          <ul className="space-y-2 mb-4">
            {[
              'Unlimited transactions',
              'AI predictions (7-day & 30-day)',
              'Credit scoring',
              'M-Pesa auto-sync',
              'Multi-currency support',
              'Priority support',
            ].map((feature, idx) => (
              <li key={idx} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-success shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <Button onClick={() => handleUpgrade('pro')} className="w-full">
            <Sparkles className="mr-2 h-4 w-4" />
            Upgrade to Pro
          </Button>
        </div>

        {/* Business Tier */}
        <div className="p-4 rounded-lg border border-warning/50 bg-gradient-to-br from-warning/5 to-warning/10">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-warning" />
              <span className="font-bold text-lg">Business</span>
              <Badge variant="outline" className="text-xs">
                Best Value
              </Badge>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">KSh 2,000</div>
              <div className="text-xs text-muted-foreground">/month</div>
            </div>
          </div>

          <ul className="space-y-2 mb-4">
            {[
              'Everything in Pro',
              'Multiple business locations',
              'Team access (5 users)',
              'Advanced analytics',
              'API access',
              'Custom reports',
            ].map((feature, idx) => (
              <li key={idx} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-warning shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <Button
            onClick={() => handleUpgrade('business')}
            variant="outline"
            className="w-full border-warning text-warning hover:bg-warning/10"
          >
            <Crown className="mr-2 h-4 w-4" />
            Upgrade to Business
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="text-center pt-2">
          <p className="text-xs text-muted-foreground">
            ✓ Cancel anytime • ✓ 7-day money-back guarantee • ✓ Secure payment
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
