"use client";

import { useState, useEffect, useMemo } from 'react';
import type { Transaction } from '@/lib/types';
import { generateInitialTransactions, generateNewTransaction } from '@/lib/mock-data';
import DashboardHeader from '@/components/dashboard/dashboard-header';
import TransactionStream from '@/components/dashboard/transaction-stream';
import TransactionDetails from '@/components/dashboard/transaction-details';
import { useToast } from "@/hooks/use-toast"

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedTransactionId, setSelectedTransactionId] = useState<string | null>(null);
  const [metrics, setMetrics] = useState({ total: 10000, flagged: 50 });
  const { toast } = useToast()

  useEffect(() => {
    const initialData = generateInitialTransactions(50);
    setTransactions(initialData);
    if (initialData.length > 0) {
      setSelectedTransactionId(initialData[0].transaction_id);
    }

    const transactionInterval = setInterval(() => {
      setTransactions(prev => {
        const newTransaction = generateNewTransaction();
        const newTransactions = [newTransaction, ...prev];
        if (newTransactions.length > 100) {
          newTransactions.pop();
        }
        return newTransactions;
      });
      setMetrics(prev => ({
        total: prev.total + 1,
        flagged: Math.random() < 0.1 ? prev.flagged + 1 : prev.flagged,
      }));
    }, 2500);

    return () => {
      clearInterval(transactionInterval);
    };
  }, []);
  
  const selectedTransaction = useMemo(() => {
    return transactions.find(t => t.transaction_id === selectedTransactionId) ?? null;
  }, [selectedTransactionId, transactions]);

  const handleSelectTransaction = (id: string) => {
    setSelectedTransactionId(id);
  };
  
  const handleAction = (action: 'flag' | 'approve') => {
    if (!selectedTransactionId) return;
    
    toast({
      title: `Transaction ${action === 'flag' ? 'Flagged' : 'Approved'}`,
      description: `Transaction ID: ...${selectedTransactionId.slice(-6)} has been ${action === 'flag' ? 'flagged as fraud' : 'approved'}.`,
      variant: action === 'flag' ? 'destructive' : 'default',
    })
  }

  return (
    <div className="flex h-screen w-full flex-col p-4 sm:p-6 lg:p-8 gap-6 bg-background">
      <DashboardHeader metrics={metrics} />
      <main className="grid flex-1 grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 overflow-hidden">
        <div className="md:col-span-1 h-full overflow-hidden">
          <TransactionStream 
            transactions={transactions} 
            selectedTransactionId={selectedTransactionId}
            onSelectTransaction={handleSelectTransaction} 
          />
        </div>
        <div className="md:col-span-2 h-full overflow-hidden">
          <TransactionDetails 
            transaction={selectedTransaction}
            onAction={handleAction}
          />
        </div>
      </main>
    </div>
  );
}
