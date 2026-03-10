import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/db/supabase';
import { Camera, Upload, Loader2, CheckCircle, X } from 'lucide-react';
import { toast } from 'sonner';

interface SmartReceiptScannerProps {
  onTransactionExtracted: (data: {
    amount: number;
    vendor: string;
    category: string;
    description: string;
  }) => void;
}

export function SmartReceiptScanner({ onTransactionExtracted }: SmartReceiptScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [extractedData, setExtractedData] = useState<any>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size must be less than 5MB');
      return;
    }

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Process receipt
    await processReceipt(file);
  };

  const processReceipt = async (file: File) => {
    setIsScanning(true);
    try {
      // Convert to base64
      const base64 = await fileToBase64(file);

      // Call receipt scanner Edge Function
      const { data, error } = await supabase.functions.invoke('receipt-scanner', {
        body: {
          image: base64,
          mimeType: file.type,
        },
      });

      if (error) {
        const errorMsg = await error?.context?.text();
        console.error('Receipt scanner error:', errorMsg || error?.message);
        throw new Error(errorMsg || 'Failed to scan receipt');
      }

      if (data && data.success) {
        setExtractedData(data.extracted);
        toast.success('Receipt scanned successfully!');
      } else {
        throw new Error('Failed to extract data from receipt');
      }
    } catch (error: any) {
      console.error('Error processing receipt:', error);
      toast.error(error.message || 'Failed to scan receipt');
      setPreview(null);
    } finally {
      setIsScanning(false);
    }
  };

  const handleConfirm = () => {
    if (extractedData) {
      onTransactionExtracted({
        amount: extractedData.amount,
        vendor: extractedData.vendor,
        category: extractedData.category,
        description: extractedData.description,
      });
      handleReset();
      toast.success('Transaction data ready to save');
    }
  };

  const handleReset = () => {
    setPreview(null);
    setExtractedData(null);
  };

  return (
    <Card className="card-enhanced">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Camera className="h-5 w-5 text-primary" />
          Smart Receipt Scanner
          <Badge variant="secondary" className="ml-auto">
            AI-Powered
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!preview ? (
          <div className="text-center py-8">
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Camera className="h-10 w-10 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Scan Your Receipt</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Take a photo or upload an image of your receipt. AI will extract the details
              automatically.
            </p>
            <label htmlFor="receipt-upload">
              <Button asChild>
                <span className="cursor-pointer">
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Receipt
                </span>
              </Button>
            </label>
            <input
              id="receipt-upload"
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileSelect}
              className="hidden"
            />
            <p className="text-xs text-muted-foreground mt-4">
              Supports handwritten and printed receipts
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Preview */}
            <div className="relative rounded-lg overflow-hidden border">
              <img src={preview} alt="Receipt preview" className="w-full h-48 object-cover" />
              {isScanning && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
                    <p className="text-sm">Scanning receipt...</p>
                  </div>
                </div>
              )}
            </div>

            {/* Extracted Data */}
            {extractedData && (
              <div className="space-y-3 p-4 rounded-lg bg-success/5 border border-success/20">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="h-5 w-5 text-success" />
                  <span className="font-semibold text-success">Data Extracted</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount:</span>
                    <span className="font-semibold">KSh {extractedData.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vendor:</span>
                    <span className="font-semibold">{extractedData.vendor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category:</span>
                    <span className="font-semibold">{extractedData.category}</span>
                  </div>
                  {extractedData.description && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Items:</span>
                      <span className="font-semibold text-right">{extractedData.description}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-2">
              <Button onClick={handleReset} variant="outline" className="flex-1">
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
              {extractedData && (
                <Button onClick={handleConfirm} className="flex-1">
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Use This Data
                </Button>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
