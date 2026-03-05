import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface UserData {
  monthlyRevenue: number;
  location?: string;
  businessType?: string;
  recentTransactions?: number;
}

interface Message {
  role: string;
  content: string;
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

    const { message, userData, conversationHistory } = await req.json();

    if (!message) {
      throw new Error('Message is required');
    }

    // Build context-aware prompt
    const systemPrompt = buildSystemPrompt(userData);
    const conversationContext = buildConversationContext(conversationHistory);

    // Call Gemini API
    const apiKey = Deno.env.get('INTEGRATIONS_API_KEY');
    if (!apiKey) {
      throw new Error('Missing INTEGRATIONS_API_KEY');
    }

    const prompt = `${systemPrompt}

${conversationContext}

User Question: ${message}

Provide a helpful, actionable response in a friendly, conversational tone. If relevant, include:
1. A clear answer to their question
2. Specific recommendations based on their data
3. 2-3 follow-up question suggestions
4. An insight (if applicable) in the format: INSIGHT_TYPE: insight text (where TYPE is warning, opportunity, or info)

Keep responses concise (2-3 paragraphs max).`;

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

    // Parse response for suggestions and insights
    const parsed = parseAIResponse(fullText);

    return new Response(
      JSON.stringify({
        response: parsed.response,
        suggestions: parsed.suggestions,
        insight: parsed.insight,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error: any) {
    console.error('Error in business-coach:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

function buildSystemPrompt(userData: UserData): string {
  return `You are a friendly, knowledgeable business coach for African SMEs, specifically helping businesses in Kenya. 

User's Business Context:
- Monthly Revenue: KSh ${userData.monthlyRevenue?.toLocaleString() || 'Unknown'}
- Location: ${userData.location || 'Kenya'}
- Business Type: ${userData.businessType || 'Retail'}
- Recent Transactions: ${userData.recentTransactions || 0}

Your expertise includes:
- Cash flow management for small businesses
- M-Pesa and mobile money optimization
- Local market insights (market days, seasonal trends)
- Inventory management strategies
- Credit and loan guidance
- Growth strategies for African markets

Always provide practical, actionable advice tailored to the Kenyan business environment.`;
}

function buildConversationContext(history: Message[]): string {
  if (!history || history.length === 0) return '';

  return (
    'Recent Conversation:\n' +
    history
      .map((msg) => `${msg.role === 'user' ? 'User' : 'Coach'}: ${msg.content}`)
      .join('\n')
  );
}

function parseAIResponse(text: string): {
  response: string;
  suggestions: string[];
  insight?: { type: 'warning' | 'opportunity' | 'info'; text: string };
} {
  let response = text;
  const suggestions: string[] = [];
  let insight: { type: 'warning' | 'opportunity' | 'info'; text: string } | undefined;

  // Extract insight if present
  const insightMatch = text.match(/INSIGHT_(WARNING|OPPORTUNITY|INFO):\s*(.+?)(?:\n|$)/i);
  if (insightMatch) {
    const type = insightMatch[1].toLowerCase() as 'warning' | 'opportunity' | 'info';
    insight = { type, text: insightMatch[2].trim() };
    response = response.replace(insightMatch[0], '').trim();
  }

  // Extract suggestions (look for questions at the end)
  const lines = response.split('\n');
  const questionLines = lines.filter((line) => line.trim().endsWith('?'));
  if (questionLines.length > 0) {
    suggestions.push(...questionLines.slice(-3).map((q) => q.trim()));
  }

  // Default suggestions if none found
  if (suggestions.length === 0) {
    suggestions.push(
      'How can I improve my cash flow?',
      'What are my biggest expenses?',
      'Should I expand my business?'
    );
  }

  return { response, suggestions: suggestions.slice(0, 3), insight };
}
