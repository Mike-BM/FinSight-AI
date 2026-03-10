import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Smartphone, CheckCircle, RefreshCw, Link as LinkIcon } from 'lucide-react';
import { toast } from 'sonner';

interface MpesaConnectCardProps {
  isConnected?: boolean;
  phoneNumber?: string;
}

export function MpesaConnectCard({ isConnected = false, phoneNumber }: MpesaConnectCardProps) {
  const handleConnect = () => {
    // Mock connection - in production, this would integrate with M-Pesa API
    toast.success('M-Pesa connection initiated! Check your phone for confirmation.');
  };

  const handleSync = () => {
    toast.info('Syncing M-Pesa transactions...');
    setTimeout(() => {
      toast.success('3 new transactions imported from M-Pesa');
    }, 2000);
  };

  return (
    <Card className="card-enhanced border-success/20 bg-gradient-to-br from-success/5 to-success/10">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-5 w-5 text-success" />
            M-Pesa Integration
          </CardTitle>
          {isConnected ? (
            <Badge variant="default" className="bg-success gap-1">
              <CheckCircle className="h-3 w-3" />
              Connected
            </Badge>
          ) : (
            <Badge variant="outline">Not Connected</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {isConnected ? (
          <>
            {/* Connected State */}
            <div className="flex items-start gap-3 p-4 rounded-lg bg-card border border-success/20">
              <div className="h-12 w-12 rounded-full bg-success/20 flex items-center justify-center shrink-0">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">M-Pesa Connected</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Auto-import transactions from {phoneNumber || '254***1234'}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Last synced: 2 hours ago • 45 transactions imported this month
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button onClick={handleSync} variant="outline" className="flex-1" size="sm">
                <RefreshCw className="mr-2 h-4 w-4" />
                Sync Now
              </Button>
              <Button variant="ghost" size="sm">
                Manage
              </Button>
            </div>

            {/* Benefits */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">Benefits:</p>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <CheckCircle className="h-3 w-3 text-success" />
                  <span>Automatic transaction recording</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <CheckCircle className="h-3 w-3 text-success" />
                  <span>Improved credit score accuracy</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <CheckCircle className="h-3 w-3 text-success" />
                  <span>Real-time cash flow tracking</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Not Connected State */}
            <div className="text-center py-4">
              <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-8 w-8 text-success" />
              </div>
              <h3 className="font-semibold mb-2">Connect Your M-Pesa</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Automatically import transactions and improve your credit score
              </p>
              <Button onClick={handleConnect} className="w-full bg-success hover:bg-success/90">
                <LinkIcon className="mr-2 h-4 w-4" />
                Connect M-Pesa
              </Button>
            </div>

            {/* Why Connect */}
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-xs font-medium mb-2">Why connect?</p>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-success mt-0.5">✓</span>
                  <span>Save time - no manual entry needed</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-0.5">✓</span>
                  <span>Better AI predictions with complete data</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-0.5">✓</span>
                  <span>Qualify for higher credit limits</span>
                </li>
              </ul>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
