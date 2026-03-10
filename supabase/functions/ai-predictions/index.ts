import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface Transaction {
  amount: number;
  type: 'income' | 'expense';
  category: string;
  created_at: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('Missing authorization header');
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );

    // Get authenticated user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();
    if (userError || !user) {
      throw new Error('Unauthorized');
    }

    // Get last 90 days of transactions
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

    const { data: transactions, error: txError } = await supabase
      .from('transactions')
      .select('amount, type, category, created_at')
      .eq('user_id', user.id)
      .gte('created_at', ninetyDaysAgo.toISOString())
      .order('created_at', { ascending: true });

    if (txError) {
      throw new Error(`Failed to fetch transactions: ${txError.message}`);
    }

    if (!transactions || transactions.length === 0) {
      return new Response(
        JSON.stringify({
          error: 'Not enough transaction history. Please add more transactions.',
        }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Prepare transaction summary for AI
    const summary = prepareTransactionSummary(transactions);

    // Call Gemini API for predictions
    const apiKey = Deno.env.get('INTEGRATIONS_API_KEY');
    if (!apiKey) {
      throw new Error('Missing INTEGRATIONS_API_KEY');
    }

    const prompt = `You are a financial analyst for African SMEs. Analyze the following transaction history and generate a 7-day cash flow forecast.

Transaction Summary (Last 90 days):
${summary}

Generate a JSON response with the following structure:
{
  "predictions": [
    {
      "date": "YYYY-MM-DD",
      "predicted_income": number,
      "predicted_expense": number,
      "net_flow": number,
      "confidence": number (0-100),
      "alert": "optional warning message",
      "explanation": "brief explanation of prediction"
    }
  ],
  "overall_confidence": number (0-100)
}

Provide predictions for the next 7 days starting from tomorrow. Base predictions on historical patterns, trends, and seasonality. Include alerts for potential cash flow issues.`;

    const geminiResponse = await fetch(
      'https://app-9zl6sbmag1z5-api-VaOwP8E7dJqa.gateway.appmedo.com/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Gateway-Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    if (!geminiResponse.ok) {
      throw new Error(`Gemini API error: ${geminiResponse.statusText}`);
    }

    // Parse SSE response
    const reader = geminiResponse.body?.getReader();
    const decoder = new TextDecoder();
    let fullText = '';

    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
                fullText += data.candidates[0].content.parts[0].text;
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }
    }

    // Extract JSON from response
    let jsonMatch = fullText.match(/```json\s*([\s\S]*?)\s*```/);
    if (!jsonMatch) {
      jsonMatch = fullText.match(/\{[\s\S]*\}/);
    }
    
    if (!jsonMatch) {
      console.error('Failed to extract JSON from AI response:', fullText);
      throw new Error('Failed to parse AI response - no valid JSON found');
    }

    const jsonText = jsonMatch[1] || jsonMatch[0];
    let aiResponse;
    
    try {
      aiResponse = JSON.parse(jsonText);
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Attempted to parse:', jsonText);
      throw new Error(`Failed to parse AI response: ${parseError.message}`);
    }

    // Save prediction to database
    const { error: saveError } = await supabase.from('predictions').insert({
      user_id: user.id,
      prediction_type: 'cash_flow',
      prediction_data: aiResponse.predictions,
      confidence: aiResponse.overall_confidence,
    });

    if (saveError) {
      console.error('Failed to save prediction:', saveError);
    }

    return new Response(JSON.stringify(aiResponse), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in ai-predictions:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

function prepareTransactionSummary(transactions: Transaction[]): string {
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const avgDailyIncome = totalIncome / 90;
  const avgDailyExpense = totalExpense / 90;

  // Category breakdown
  const categoryMap = new Map<string, number>();
  transactions.forEach((t) => {
    const current = categoryMap.get(t.category) || 0;
    categoryMap.set(
      t.category,
      t.type === 'income' ? current + Number(t.amount) : current - Number(t.amount)
    );
  });

  const categories = Array.from(categoryMap.entries())
    .map(([cat, amount]) => `${cat}: ${amount.toFixed(2)}`)
    .join(', ');

  return `
Total Transactions: ${transactions.length}
Total Income: ${totalIncome.toFixed(2)}
Total Expense: ${totalExpense.toFixed(2)}
Net Flow: ${(totalIncome - totalExpense).toFixed(2)}
Average Daily Income: ${avgDailyIncome.toFixed(2)}
Average Daily Expense: ${avgDailyExpense.toFixed(2)}
Categories: ${categories}
  `.trim();
}
