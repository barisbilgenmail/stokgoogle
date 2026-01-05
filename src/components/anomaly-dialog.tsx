'use client';

import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Anomaly } from '@/lib/types';

interface AnomalyDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  anomalies: Anomaly[];
  isChecking: boolean;
}

const severityColors: Record<Anomaly['severity'], 'destructive' | 'secondary' | 'outline'> = {
  high: 'destructive',
  medium: 'secondary',
  low: 'outline',
};

export function AnomalyDialog({ isOpen, onOpenChange, anomalies, isChecking }: AnomalyDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Anomaly Detection Report</DialogTitle>
          <DialogDescription>
            AI-powered insights into your inventory changes.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-4 py-4">
            {isChecking ? (
              <div className="flex flex-col items-center justify-center gap-4 py-8">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p className="text-muted-foreground">Analyzing inventory data...</p>
              </div>
            ) : anomalies.length > 0 ? (
              anomalies.map((anomaly, index) => (
                <div key={index} className="flex gap-4 items-start p-4 bg-muted/50 rounded-lg">
                  <AlertCircle className="h-6 w-6 text-destructive mt-1 shrink-0" />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold">Anomaly Detected</h4>
                      <Badge variant={severityColors[anomaly.severity]}>{anomaly.severity}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <strong>Item ID:</strong> {anomaly.itemId}
                    </p>
                    <p className="text-sm">{anomaly.explanation}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center gap-4 py-8">
                <CheckCircle className="h-10 w-10 text-green-500" />
                <p className="font-medium">No Anomalies Found</p>
                <p className="text-sm text-muted-foreground text-center">Your inventory levels appear to be stable.</p>
              </div>
            )}
          </div>
        </ScrollArea>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
