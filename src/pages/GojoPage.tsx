import { AppLayout } from '@/components/layouts/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Handshake, TrendingUp, RefreshCw, Brain, Clock } from 'lucide-react';

const GOJO_PRINCIPLES = [
  {
    title: 'Communal Trust',
    description:
      'We show peer comparisons so you know you are not alone. "You earn more than 65% of similar businesses in your area."',
    icon: Users,
    color: 'emerald',
    example: 'Anonymous benchmarking against 1,247 similar businesses',
  },
  {
    title: 'Relationship First',
    description:
      'Our AI knows your name and speaks your language. "Habari Brian! I noticed your Saturday sales are up 30%."',
    icon: Handshake,
    color: 'blue',
    example: 'Conversational AI coach in English, Swahili, and French',
  },
  {
    title: 'Graduated Access',
    description:
      'Prove yourself, earn more. Credit limits grow with your transaction history, not collateral you do not have.',
    icon: TrendingUp,
    color: 'purple',
    example: 'Credit score based on behavior, not assets',
  },
  {
    title: 'Physical-Digital Bridge',
    description:
      'Voice input for cash sales. Photo receipts. Works offline. Respects the cash economy reality.',
    icon: RefreshCw,
    color: 'orange',
    example: 'Smart receipt scanner + offline-first design',
  },
  {
    title: 'Collective Wisdom',
    description:
      'Learn from 1,200+ businesses like yours. Anonymous tips from top performers, local market trends.',
    icon: Brain,
    color: 'teal',
    example: '"Businesses in Kibera restock on Tuesdays for 15% savings"',
  },
  {
    title: 'Flexible & Patient',
    description:
      'No rigid monthly budgets. We understand market days, harvest seasons, school fees, irregular income.',
    icon: Clock,
    color: 'amber',
    example: 'Seasonal alerts for school fees, harvest, rainy season',
  },
];

export default function GojoPage() {
  return (
    <AppLayout>
      <div className="space-y-8 max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-4">
          <Badge variant="outline" className="text-lg px-4 py-2">
            The Gojo Factor
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold gradient-text">
            Built for African Businesses
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            How we built trust and usability for African SMEs using principles from Ethiopian
            communal finance traditions
          </p>
        </div>

        {/* What is Gojo */}
        <Card className="card-enhanced border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">What is Gojo?</h2>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Gojo</strong> (ጎጆ) is an Ethiopian tradition
                where neighbors gather in a circle to help build each other's homes. Everyone
                contributes labor, and the community rotates to help each member. It's built on{' '}
                <strong className="text-foreground">trust, collective wisdom, and graduated
                reciprocity</strong>.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                FinSight AI applies these same principles to financial technology - creating a
                system where businesses grow together, learn from each other, and build trust
                through consistent behavior rather than collateral.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Principles Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {GOJO_PRINCIPLES.map((principle, idx) => {
            const Icon = principle.icon;
            return (
              <Card
                key={idx}
                className="card-enhanced hover:shadow-lg transition-all duration-300 fade-in"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div
                      className={`h-14 w-14 rounded-full bg-${principle.color}-500/10 flex items-center justify-center shrink-0`}
                    >
                      <Icon className={`h-7 w-7 text-${principle.color}-500`} />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{principle.title}</CardTitle>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="p-3 rounded-lg bg-muted/50 border">
                    <p className="text-xs font-medium text-muted-foreground mb-1">
                      In FinSight AI:
                    </p>
                    <p className="text-sm">{principle.example}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Why It Matters */}
        <Card className="card-enhanced">
          <CardHeader>
            <CardTitle className="text-2xl">Why This Matters for Africa</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                <h3 className="font-semibold text-success mb-2">44 Million SMEs</h3>
                <p className="text-sm text-muted-foreground">
                  Africa has 44 million small businesses, but only 17% have access to formal credit
                </p>
              </div>
              <div className="p-4 rounded-lg bg-warning/5 border border-warning/20">
                <h3 className="font-semibold text-warning mb-2">70% Cash Economy</h3>
                <p className="text-sm text-muted-foreground">
                  Most transactions are cash-based, making traditional credit scoring impossible
                </p>
              </div>
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <h3 className="font-semibold text-primary mb-2">Trust Gap</h3>
                <p className="text-sm text-muted-foreground">
                  Banks require collateral that 83% of SMEs don't have, creating a trust barrier
                </p>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h3 className="font-semibold mb-3">The Gojo Solution:</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm">
                  <span className="text-success mt-0.5">✓</span>
                  <span>
                    <strong>Build trust through behavior:</strong> Track M-Pesa, cash, and voice
                    transactions to create credit history
                  </span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <span className="text-success mt-0.5">✓</span>
                  <span>
                    <strong>Learn from the community:</strong> Anonymous insights from 1,200+
                    similar businesses
                  </span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <span className="text-success mt-0.5">✓</span>
                  <span>
                    <strong>Respect local context:</strong> Market days, seasonal patterns, offline
                    capability
                  </span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <span className="text-success mt-0.5">✓</span>
                  <span>
                    <strong>Grow together:</strong> As you prove reliability, your credit access
                    increases
                  </span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center py-8">
          <p className="text-lg text-muted-foreground mb-4">
            FinSight AI: The financial brain for Africa's 44 million SMEs
          </p>
          <p className="text-sm text-muted-foreground">
            Built with Gojo principles • Powered by AI • Designed for Africa
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
