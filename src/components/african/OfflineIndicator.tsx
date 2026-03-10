import { useEffect, useState } from 'react';
import { WifiOff, Wifi } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(true);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    // Check initial status
    setIsOnline(navigator.onLine);

    // Listen for online/offline events
    const handleOnline = () => {
      setIsOnline(true);
      // In production, trigger sync here
      if (pendingCount > 0) {
        setTimeout(() => {
          setPendingCount(0);
        }, 2000);
      }
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [pendingCount]);

  // Mock pending count for demo
  useEffect(() => {
    if (!isOnline) {
      const interval = setInterval(() => {
        setPendingCount((prev) => prev + 1);
      }, 10000); // Increment every 10 seconds when offline

      return () => clearInterval(interval);
    }
  }, [isOnline]);

  if (isOnline) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-5">
      <Badge
        variant="outline"
        className="bg-warning/90 text-warning-foreground border-warning px-4 py-2 shadow-lg"
      >
        <WifiOff className="mr-2 h-4 w-4" />
        <span className="font-medium">You're offline</span>
        {pendingCount > 0 && (
          <>
            <span className="mx-2">•</span>
            <span className="text-xs">{pendingCount} pending</span>
          </>
        )}
      </Badge>
    </div>
  );
}
