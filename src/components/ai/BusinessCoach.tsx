import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/db/supabase';
import {
  MessageCircle,
  Send,
  Mic,
  MicOff,
  Bot,
  User,
  Sparkles,
  Lightbulb,
  TrendingUp,
  AlertTriangle,
  Loader2,
} from 'lucide-react';
import { toast } from 'sonner';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  suggestions?: string[];
  insight?: {
    type: 'warning' | 'opportunity' | 'info';
    text: string;
  };
}

interface BusinessCoachProps {
  userData: {
    monthlyRevenue: number;
    location?: string;
    businessType?: string;
    recentTransactions?: number;
  };
}

export function BusinessCoach({ userData }: BusinessCoachProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "Habari! I'm your FinSight Business Coach. Ask me anything about your finances, or I can suggest ways to improve your cash flow.",
      suggestions: [
        'Why is my cash flow low?',
        'How can I increase sales?',
        'Should I take a loan?',
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  async function sendMessage(content: string) {
    if (!content.trim()) return;

    const userMessage: Message = { role: 'user', content };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Call AI Business Coach Edge Function
      const { data, error } = await supabase.functions.invoke('business-coach', {
        body: {
          message: content,
          userData: {
            monthlyRevenue: userData.monthlyRevenue,
            location: userData.location,
            businessType: userData.businessType,
            recentTransactions: userData.recentTransactions,
          },
          conversationHistory: messages.slice(-4), // Last 4 messages for context
        },
      });

      if (error) {
        const errorMsg = await error?.context?.text();
        console.error('Business coach error:', errorMsg || error?.message);
        throw new Error(errorMsg || 'Failed to get response');
      }

      if (data && data.response) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: data.response,
            suggestions: data.suggestions,
            insight: data.insight,
          },
        ]);
      }
    } catch (error: any) {
      console.error('Error sending message:', error);
      toast.error('Failed to get response from AI coach');
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: "I'm having trouble connecting right now. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        await transcribeAudio(audioBlob);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      toast.success('Recording started');
    } catch (error) {
      console.error('Error starting recording:', error);
      toast.error('Failed to start recording. Please check microphone permissions.');
    }
  }

  function stopRecording() {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      toast.success('Recording stopped');
    }
  }

  async function transcribeAudio(audioBlob: Blob) {
    setLoading(true);
    try {
      // Call voice transcription Edge Function
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.webm');

      const { data, error } = await supabase.functions.invoke('voice-transcription', {
        body: formData,
      });

      if (error) {
        throw new Error('Failed to transcribe audio');
      }

      if (data && data.text) {
        setInput(data.text);
        toast.success('Transcription complete');
      }
    } catch (error) {
      console.error('Error transcribing audio:', error);
      toast.error('Failed to transcribe audio');
    } finally {
      setLoading(false);
    }
  }

  function handleSuggestionClick(suggestion: string) {
    sendMessage(suggestion);
  }

  return (
    <Card className="card-enhanced h-[600px] flex flex-col">
      <CardHeader className="border-b">
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-primary" />
          AI Business Coach
          <Badge variant="secondary" className="ml-auto">
            <Sparkles className="h-3 w-3 mr-1" />
            Powered by AI
          </Badge>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message, idx) => (
            <div key={idx} className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
              {message.role === 'assistant' && (
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Bot className="h-5 w-5 text-primary" />
                </div>
              )}

              <div
                className={`flex-1 max-w-[80%] ${message.role === 'user' ? 'flex justify-end' : ''}`}
              >
                <div
                  className={`rounded-lg p-3 ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>

                  {/* Insight Badge */}
                  {message.insight && (
                    <div
                      className={`mt-2 flex items-start gap-2 p-2 rounded text-xs ${
                        message.insight.type === 'warning'
                          ? 'bg-warning/10 text-warning'
                          : message.insight.type === 'opportunity'
                          ? 'bg-success/10 text-success'
                          : 'bg-primary/10 text-primary'
                      }`}
                    >
                      {message.insight.type === 'warning' && (
                        <AlertTriangle className="h-4 w-4 shrink-0" />
                      )}
                      {message.insight.type === 'opportunity' && (
                        <TrendingUp className="h-4 w-4 shrink-0" />
                      )}
                      {message.insight.type === 'info' && (
                        <Lightbulb className="h-4 w-4 shrink-0" />
                      )}
                      <span>{message.insight.text}</span>
                    </div>
                  )}

                  {/* Suggestions */}
                  {message.suggestions && message.suggestions.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {message.suggestions.map((suggestion, sidx) => (
                        <Button
                          key={sidx}
                          variant="outline"
                          size="sm"
                          className="w-full justify-start text-xs h-auto py-2"
                          onClick={() => handleSuggestionClick(suggestion)}
                          disabled={loading}
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {message.role === 'user' && (
                <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <User className="h-5 w-5" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Bot className="h-5 w-5 text-primary" />
              </div>
              <div className="bg-muted rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm text-muted-foreground">Thinking...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t p-4">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage(input)}
              placeholder="Ask me anything about your business..."
              disabled={loading || isRecording}
              className="flex-1"
            />
            <Button
              size="icon"
              variant={isRecording ? 'destructive' : 'outline'}
              onClick={isRecording ? stopRecording : startRecording}
              disabled={loading}
            >
              {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </Button>
            <Button onClick={() => sendMessage(input)} disabled={loading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
