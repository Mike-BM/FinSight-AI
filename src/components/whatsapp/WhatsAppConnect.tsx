import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  MessageCircle,
  CheckCircle2,
  Bell,
  TrendingUp,
  AlertTriangle,
  Smartphone,
  Calendar,
  DollarSign,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';

interface WhatsAppFeature {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  default: boolean;
}

const WHATSAPP_FEATURES: WhatsAppFeature[] = [
  {
    id: 'daily_summary',
    title: 'Daily Summary',
    description: "Get your day's transactions every evening at 6 PM",
    icon: TrendingUp,
    default: true,
  },
  {
    id: 'low_balance_alert',
    title: 'Low Balance Alert',
    description: 'Warn me when balance drops below KSh 10,000',
    icon: AlertTriangle,
    default: true,
  },
  {
    id: 'prediction_ready',
    title: 'Prediction Ready',
    description: 'Notify when new AI predictions are available',
    icon: Sparkles,
    default: true,
  },
  {
    id: 'payment_reminder',
    title: 'Payment Reminders',
    description: 'Remind me 2 days before recurring payments',
    icon: Calendar,
    default: true,
  },
  {
    id: 'market_day_alert',
    title: 'Market Day Alert',
    description: 'Remind me the day before market day',
    icon: Bell,
    default: false,
  },
  {
    id: 'achievement_unlock',
    title: 'Achievement Unlocked',
    description: 'Celebrate when you unlock new achievements',
    icon: CheckCircle2,
    default: false,
  },
];

export function WhatsAppConnect() {
  const [isConnected, setIsConnected] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [preferences, setPreferences] = useState<Record<string, boolean>>(
    WHATSAPP_FEATURES.reduce((acc, feature) => {
      acc[feature.id] = feature.default;
      return acc;
    }, {} as Record<string, boolean>)
  );

  const handleConnect = () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }

    // Mock WhatsApp connection
    toast.success('WhatsApp connected! You will receive a confirmation message shortly.');
    setIsConnected(true);
  };

  const handleDisconnect = () => {
    toast.info('WhatsApp notifications disabled');
    setIsConnected(false);
  };

  const togglePreference = (id: string) => {
    setPreferences((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
    toast.success('Notification preferences updated');
  };

  return (
    <Card className="card-enhanced">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-success" />
            WhatsApp Notifications
          </CardTitle>
          {isConnected ? (
            <Badge variant="default" className="bg-success gap-1">
              <CheckCircle2 className="h-3 w-3" />
              Connected
            </Badge>
          ) : (
            <Badge variant="outline">Not Connected</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {!isConnected ? (
          <>
            {/* Connection Setup */}
            <div className="text-center py-4">
              <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-8 w-8 text-success" />
              </div>
              <h3 className="font-semibold mb-2">Stay Updated via WhatsApp</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get instant alerts about your business finances directly on WhatsApp - Africa's #1
                messaging platform
              </p>
            </div>

            {/* Phone Number Input */}
            <div className="space-y-2">
              <Label htmlFor="whatsapp-phone">WhatsApp Phone Number</Label>
              <div className="flex gap-2">
                <div className="flex items-center gap-2 px-3 py-2 border rounded-md bg-muted">
                  <span className="text-sm font-medium">+254</span>
                </div>
                <Input
                  id="whatsapp-phone"
                  type="tel"
                  placeholder="712345678"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="flex-1"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                We'll send a confirmation code to verify your number
              </p>
            </div>

            {/* Benefits */}
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-xs font-medium mb-2">Why WhatsApp?</p>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-success mt-0.5">✓</span>
                  <span>Instant notifications - no app needed</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-0.5">✓</span>
                  <span>Works on 2G networks</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-0.5">✓</span>
                  <span>Free - no SMS charges</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-0.5">✓</span>
                  <span>Reply to add transactions via chat</span>
                </li>
              </ul>
            </div>

            <Button onClick={handleConnect} className="w-full bg-success hover:bg-success/90">
              <MessageCircle className="mr-2 h-4 w-4" />
              Connect WhatsApp
            </Button>
          </>
        ) : (
          <>
            {/* Connected State */}
            <div className="flex items-start gap-3 p-4 rounded-lg bg-success/5 border border-success/20">
              <div className="h-12 w-12 rounded-full bg-success/20 flex items-center justify-center shrink-0">
                <CheckCircle2 className="h-6 w-6 text-success" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">WhatsApp Connected</p>
                <p className="text-sm text-muted-foreground mt-1">+254 {phoneNumber}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Last message sent: 2 hours ago
                </p>
              </div>
            </div>

            {/* Notification Preferences */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Notification Preferences</h3>
                <Badge variant="outline" className="text-xs">
                  {Object.values(preferences).filter(Boolean).length} active
                </Badge>
              </div>

              <div className="space-y-3">
                {WHATSAPP_FEATURES.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={feature.id}
                      className="flex items-start gap-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors"
                    >
                      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-medium text-sm">{feature.title}</p>
                          <Switch
                            checked={preferences[feature.id]}
                            onCheckedChange={() => togglePreference(feature.id)}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Test Message */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => toast.success('Test message sent to WhatsApp!')}
              >
                Send Test Message
              </Button>
              <Button variant="ghost" onClick={handleDisconnect}>
                Disconnect
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
