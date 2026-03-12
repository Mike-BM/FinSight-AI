import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { AppLayout } from '@/components/layouts/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { supabase } from '@/db/supabase';
import { formatCurrency } from '@/lib/currency';
import { useTranslation } from '@/lib/i18n';
import type { DailyPrediction } from '@/types';
import { TrendingUp, AlertTriangle, Sparkles, Calendar, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function PredictionsPage() {
  const { user, profile } = useAuth();
  const [predictions, setPredictions] = useState<DailyPrediction[]>([]);
  const [confidence, setConfidence] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const t = useTranslation(profile?.language || 'en');

  const handleGenerateForecast = async () => {
    if (!user) return;
    if (loading) return; // Prevent double-clicks

    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('ai-predictions', {
        method: 'POST',
      });

      if (error) {
        const errorMsg = await error?.context?.text();
        console.error('AI predictions error:', errorMsg || error?.message);
        throw new Error(errorMsg || error?.message || 'Failed to generate forecast');
      }

      if (data && data.predictions) {
        setPredictions(data.predictions);
        setConfidence(data.overall_confidence || 0);
        toast.success(t.forecast_generated || 'Forecast generated successfully!');
      } else {
        throw new Error('No prediction data received');
      }
    } catch (error: any) {
      console.error('Error generating forecast:', error);
      toast.error(error.message || 'Failed to generate forecast. Please try again.');
    } finally {
      setLoading(false); // ALWAYS reset, even on error
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{t.predictions_title}</h1>
            <p className="text-muted-foreground">AI-powered cash flow forecasting</p>
          </div>
          <Button onClick={handleGenerateForecast} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                {t.generate_forecast}
              </>
            )}
          </Button>
        </div>

        {predictions.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <TrendingUp className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Predictions Yet</h3>
              <p className="text-muted-foreground text-center max-w-md mb-4">
                Generate AI-powered forecasts based on your transaction history to predict future
                cash flow and identify potential risks.
              </p>
              <Button onClick={handleGenerateForecast} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Your First Forecast
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  {t.forecast_7days}
                </CardTitle>
                <CardDescription>
                  Overall Confidence: {confidence}%
                  <Progress value={confidence} className="mt-2" />
                </CardDescription>
              </CardHeader>
            </Card>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {predictions.map((prediction, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Calendar className="h-4 w-4" />
                      {new Date(prediction.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{t.predicted_income}</span>
                        <span className="font-semibold text-success">
                          {formatCurrency(prediction.predicted_income, 'KES')}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{t.predicted_expense}</span>
                        <span className="font-semibold text-destructive">
                          {formatCurrency(prediction.predicted_expense, 'KES')}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm pt-2 border-t">
                        <span className="font-medium">Net Flow</span>
                        <span
                          className={`font-bold ${
                            prediction.net_flow >= 0 ? 'text-success' : 'text-destructive'
                          }`}
                        >
                          {prediction.net_flow >= 0 ? '+' : ''}
                          {formatCurrency(Math.abs(prediction.net_flow), 'KES')}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs text-muted-foreground">{t.confidence}</span>
                      <Badge variant={prediction.confidence >= 70 ? 'default' : 'secondary'}>
                        {prediction.confidence}%
                      </Badge>
                    </div>

                    {prediction.alert && (
                      <Alert variant="destructive" className="mt-2">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertDescription className="text-xs">{prediction.alert}</AlertDescription>
                      </Alert>
                    )}

                    <p className="text-xs text-muted-foreground pt-2 border-t">
                      {prediction.explanation}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}
