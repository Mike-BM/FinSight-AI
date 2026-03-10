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

    const { image, mimeType } = await req.json();

    if (!image) {
      throw new Error('Image is required');
    }

    // Call Gemini API for receipt analysis
    const apiKey = Deno.env.get('INTEGRATIONS_API_KEY');
    if (!apiKey) {
      throw new Error('Missing INTEGRATIONS_API_KEY');
    }

    const prompt = `Analyze this receipt image and extract the following information in JSON format:
{
  "amount": <total amount as number>,
  "vendor": "<vendor/shop name>",
  "category": "<expense category: Food, Transport, Inventory, Utilities, Rent, Supplies, or Other>",
  "description": "<brief description of items purchased>",
  "date": "<transaction date if visible, format: YYYY-MM-DD>"
}

Rules:
- Extract the TOTAL amount (not individual items)
- If currency is not KES, convert to KES
- Vendor name should be the shop/business name
- Category must be one of: Food, Transport, Inventory, Utilities, Rent, Supplies, Other
- Description should list main items (max 50 chars)
- If date not visible, use null

Return ONLY the JSON object, no other text.`;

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
              parts: [
                { text: prompt },
                {
                  inlineData: {
                    mimeType: mimeType || 'image/jpeg',
                    data: image,
                  },
                },
              ],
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
    const extracted = extractJSON(fullText);

    if (!extracted || !extracted.amount) {
      throw new Error('Failed to extract receipt data');
    }

    // Validate and clean data
    const cleanedData = {
      amount: parseFloat(extracted.amount) || 0,
      vendor: extracted.vendor || 'Unknown Vendor',
      category: validateCategory(extracted.category),
      description: extracted.description || '',
      date: extracted.date || null,
    };

    return new Response(
      JSON.stringify({
        success: true,
        extracted: cleanedData,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error: any) {
    console.error('Error in receipt-scanner:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

function extractJSON(text: string): any {
  try {
    // Try direct JSON parse
    return JSON.parse(text);
  } catch {
    // Try to find JSON in markdown code blocks
    const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[1]);
      } catch {
        // Continue to next method
      }
    }

    // Try to find JSON object in text
    const objectMatch = text.match(/\{[\s\S]*\}/);
    if (objectMatch) {
      try {
        return JSON.parse(objectMatch[0]);
      } catch {
        // Continue to next method
      }
    }

    return null;
  }
}

function validateCategory(category: string): string {
  const validCategories = [
    'Food',
    'Transport',
    'Inventory',
    'Utilities',
    'Rent',
    'Supplies',
    'Other',
  ];
  const normalized = category?.charAt(0).toUpperCase() + category?.slice(1).toLowerCase();
  return validCategories.includes(normalized) ? normalized : 'Other';
}
