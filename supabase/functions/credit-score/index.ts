import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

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

    // Get all transactions
    const { data: transactions, error: txError } = await supabase
      .from('transactions')
      .select('amount, type, category, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true });

    if (txError) {
      throw new Error(`Failed to fetch transactions: ${txError.message}`);
    }

    if (!transactions || transactions.length < 5) {
      return new Response(
        JSON.stringify({
          error: 'Not enough transaction history. Please add at least 5 transactions.',
        }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Calculate basic metrics
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const totalExpense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const netFlow = totalIncome - totalExpense;
    const transactionCount = transactions.length;
    const daysActive = Math.max(
      1,
      Math.ceil(
        (new Date().getTime() - new Date(transactions[0].created_at).getTime()) /
          (1000 * 60 * 60 * 24)
      )
    );

    // Call Gemini API for credit score analysis
    const apiKey = Deno.env.get('INTEGRATIONS_API_KEY');
    if (!apiKey) {
      throw new Error('Missing INTEGRATIONS_API_KEY');
    }

    const prompt = `You are a credit analyst for African SMEs. Analyze the following business transaction data and calculate a credit score (0-100).

Business Metrics:
- Total Transactions: ${transactionCount}
- Days Active: ${daysActive}
- Total Income: ${totalIncome.toFixed(2)}
- Total Expense: ${totalExpense.toFixed(2)}
- Net Cash Flow: ${netFlow.toFixed(2)}
- Average Daily Income: ${(totalIncome / daysActive).toFixed(2)}
- Average Daily Expense: ${(totalExpense / daysActive).toFixed(2)}

Generate a JSON response with the following structure:
{
  "score": number (0-100),
  "factors": [
    {
      "name": "factor name",
      "impact": "positive" | "negative" | "neutral",
      "description": "brief description"
    }
  ],
  "advice": "detailed advice on how to improve credit score"
}

Consider factors like:
- Cash flow consistency
- Income vs expense ratio
- Transaction volume and frequency
- Business growth trends
- Financial stability`;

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

    // Save or update credit score in database
    const { data: existingScore } = await supabase
      .from('credit_scores')
      .select('id')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (existingScore) {
      await supabase
        .from('credit_scores')
        .update({
          score: aiResponse.score,
          factors: aiResponse.factors,
          advice: aiResponse.advice,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existingScore.id);
    } else {
      await supabase.from('credit_scores').insert({
        user_id: user.id,
        score: aiResponse.score,
        factors: aiResponse.factors,
        advice: aiResponse.advice,
      });
    }

    return new Response(JSON.stringify(aiResponse), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in credit-score:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
