"use client";

import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Transaction } from "@/lib/types";
import RiskIndicator from "./risk-indicator";
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface TransactionStreamProps {
  transactions: Transaction[];
  selectedTransactionId: string | null;
  onSelectTransaction: (id: string) => void;
}

const TransactionStream = ({ transactions, selectedTransactionId, onSelectTransaction }: TransactionStreamProps) => {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const firstItemRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (transactions.length > 0 && transactions[0].is_new) {
        firstItemRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [transactions]);


  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Live Transaction Feed</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full" ref={scrollAreaRef}>
          <div className="p-6 pt-0">
            {transactions.map((t, index) => (
              <button
                key={t.transaction_id}
                ref={index === 0 ? firstItemRef : null}
                onClick={() => onSelectTransaction(t.transaction_id)}
                className={cn(
                  "w-full text-left p-3 rounded-lg transition-colors mb-2 flex flex-col",
                  t.transaction_id === selectedTransactionId ? "bg-primary/10" : "hover:bg-secondary/50",
                  t.is_new && "animate-in fade-in-0 slide-in-from-top-4 duration-500"
                )}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-mono text-xs text-muted-foreground">...{t.transaction_id.slice(-12)}</span>
                  <span className="font-bold text-lg">${t.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2">
                    <RiskIndicator score={t.risk_score} />
                    <span className="text-muted-foreground">{t.location}</span>
                  </div>
                   <span className="text-muted-foreground text-xs">{format(new Date(t.timestamp), 'HH:mm:ss')}</span>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default TransactionStream;
