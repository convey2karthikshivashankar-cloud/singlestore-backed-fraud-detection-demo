"use client";

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Transaction, SimilarTransaction } from "@/lib/types";
import { AlertTriangle, ShieldCheck, FileJson, AlertCircle, Bot, CheckCircle, ShieldAlert, Flag } from "lucide-react";
import { format } from "date-fns";
import { analyzeTransaction, AnalyzeTransactionOutput } from '@/ai/flows/analyze-transaction-flow';
import { Skeleton } from '../ui/skeleton';

interface TransactionDetailsProps {
  transaction: Transaction | null;
  onAction: (action: 'flag' | 'approve') => void;
}

const RiskGauge = ({ score }: { score: number }) => {
  const percentage = score * 100;
  const color = percentage > 80 ? 'hsl(var(--destructive))' : percentage > 50 ? '#f59e0b' : 'hsl(var(--accent))';
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative w-40 h-40">
      <svg className="w-full h-full" viewBox="0 0 120 120">
        <circle
          className="text-secondary"
          strokeWidth="10"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="60"
          cy="60"
        />
        <circle
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          stroke={color}
          fill="transparent"
          r={radius}
          cx="60"
          cy="60"
          className="transform-gpu -rotate-90 origin-center transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold" style={{ color }}>{percentage.toFixed(0)}</span>
        <span className="text-sm text-muted-foreground">Risk Score</span>
      </div>
    </div>
  );
};

const ActionBadge = ({ action }: { action: AnalyzeTransactionOutput['recommended_action'] }) => {
  const badgeMap = {
    approve: {
      variant: "default",
      className: "bg-accent/20 text-accent-foreground hover:bg-accent/30",
      icon: <CheckCircle className="text-accent" />,
      text: "Recommended: Approve"
    },
    flag: {
      variant: "destructive",
      className: "text-base",
      icon: <ShieldAlert />,
      text: "Recommended: Flag"
    },
    review: {
      variant: "secondary",
      className: "text-base",
      icon: <AlertTriangle className="text-yellow-500" />,
      text: "Recommended: Review"
    },
  };

  const { variant, className, icon, text } = badgeMap[action] || badgeMap.review;

  return (
    <Badge variant={variant as any} className={`${className} p-2 px-4 flex items-center gap-2`}>
      {icon} {text}
    </Badge>
  );
};


const TransactionDetails = ({ transaction, onAction }: TransactionDetailsProps) => {
  const [analysis, setAnalysis] = useState<AnalyzeTransactionOutput | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    const analyze = async () => {
      if (!transaction) {
        setAnalysis(null);
        return;
      }
      setIsAnalyzing(true);
      setAnalysis(null);
      try {
        const result = await analyzeTransaction(transaction);
        setAnalysis(result);
      } catch (error) {
        console.error("Error analyzing transaction:", error);
      } finally {
        setIsAnalyzing(false);
      }
    };

    analyze();
  }, [transaction]);
  
  if (!transaction) {
    return (
      <Card className="h-full flex items-center justify-center">
        <div className="text-center text-muted-foreground">
            <p>Select a transaction to see details</p>
        </div>
      </Card>
    );
  }

  const { risk_score } = transaction;

  return (
    <Card className="h-full flex flex-col">
       <CardHeader>
        <CardTitle>Transaction Details & Analysis</CardTitle>
        <CardDescription>ID: {transaction.transaction_id}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-hidden">
        <ScrollArea className="h-full pr-4">
          <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Key Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between"><span>User ID:</span><span className="font-mono">{transaction.user_id}</span></div>
                    <div className="flex justify-between"><span>Amount:</span><span className="font-bold">${transaction.amount.toLocaleString()}</span></div>
                    <div className="flex justify-between"><span>Timestamp:</span><span>{format(new Date(transaction.timestamp), 'PPpp')}</span></div>
                    <div className="flex justify-between"><span>Location:</span><span>{transaction.location}</span></div>
                </CardContent>
            </Card>

            <Accordion type="single" collapsible defaultValue="ai-analysis">
              <AccordionItem value="ai-analysis">
                <AccordionTrigger>
                  <div className="flex items-center gap-2">
                    <Bot className="w-4 h-4" /> AI Analysis
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {isAnalyzing ? (
                    <div className="space-y-2 p-2">
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Analyzing transaction...
                      </p>
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  ) : analysis ? (
                    <div className="space-y-2 text-sm p-2 bg-secondary/30 rounded-md">
                      <p><span className="font-semibold text-foreground">Summary:</span> {analysis.summary}</p>
                      <p><span className="font-semibold text-foreground">Reasoning:</span> {analysis.reasoning}</p>
                    </div>
                  ) : (
                    <div className="text-center text-muted-foreground p-4">
                      <p>No analysis available for this transaction.</p>
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="device-info">
                <AccordionTrigger>
                    <div className="flex items-center gap-2">
                        <FileJson className="w-4 h-4"/> Device Info
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                  <pre className="bg-secondary/50 p-4 rounded-md text-xs overflow-auto">
                    {JSON.stringify(transaction.device_info, null, 2)}
                  </pre>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Similar Transactions (Vector Search)</CardTitle>
                </CardHeader>
                 <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Transaction ID</TableHead>
                                <TableHead>Fraud</TableHead>
                                <TableHead className="text-right">Score</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {transaction.similar_transactions.map((st: SimilarTransaction) => (
                                <TableRow key={st.transaction_id}>
                                    <TableCell className="font-mono text-xs">...{st.transaction_id.slice(-6)}</TableCell>
                                    <TableCell>
                                        {st.is_fraudulent && <AlertCircle className="w-4 h-4 text-destructive"/>}
                                    </TableCell>
                                    <TableCell className="text-right font-mono text-xs">{st.similarity_score.toFixed(4)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
          </div>
        </ScrollArea>
        <div className="flex flex-col items-center justify-center gap-6 p-6 bg-secondary/30 rounded-lg">
            <RiskGauge score={risk_score} />
            {isAnalyzing ? (
                 <Badge variant="secondary" className="text-base p-2 px-4 flex items-center gap-2"><Bot className="animate-pulse" /> Awaiting Analysis...</Badge>
            ) : analysis ? (
              <ActionBadge action={analysis.recommended_action} />
            ) : (
                <Badge variant="secondary" className="text-base p-2 px-4 flex items-center gap-2"><AlertCircle/> Analysis Unavailable</Badge>
            )}

            <div className="flex flex-col gap-4 w-full mt-auto">
              {analysis?.recommended_action === 'flag' && (
                <Button variant="destructive" className="w-full" onClick={() => onAction('flag')}>
                  <Flag className="mr-2 h-4 w-4" /> Flag as Fraud
                </Button>
              )}
              {analysis?.recommended_action === 'approve' && (
                <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent/10 hover:text-accent" onClick={() => onAction('approve')}>
                  <ShieldCheck className="mr-2 h-4 w-4" /> Approve Transaction
                </Button>
              )}
            </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TransactionDetails;

    