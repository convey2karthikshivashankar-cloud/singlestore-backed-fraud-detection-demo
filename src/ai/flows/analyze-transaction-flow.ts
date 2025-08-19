'use server';
/**
 * @fileOverview An AI flow for analyzing financial transactions for fraud.
 *
 * - analyzeTransaction - A function that handles the transaction analysis process.
 * - AnalyzeTransactionInput - The input type for the analyzeTransaction function.
 * - AnalyzeTransactionOutput - The return type for the analyzeTransaction function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import type { Transaction } from '@/lib/types';

// We can reuse the Transaction type from the main app, but we select only the fields the AI needs.
const AnalyzeTransactionInputSchema = z.object({
  amount: z.number(),
  location: z.string(),
  timestamp: z.string(),
  risk_score: z.number(),
  device_info: z.object({
    type: z.string(),
    os: z.string(),
    browser: z.string(),
    ip_address: z.string(),
  }),
  similar_transactions: z.array(z.object({
    is_fraudulent: z.boolean(),
    similarity_score: z.number(),
  })),
});

export type AnalyzeTransactionInput = z.infer<typeof AnalyzeTransactionInputSchema>;

const AnalyzeTransactionOutputSchema = z.object({
  summary: z.string().describe('A one-sentence summary of the fraud risk assessment.'),
  reasoning: z.string().describe('A detailed explanation of the factors contributing to the risk assessment.'),
  recommended_action: z.enum(['approve', 'flag', 'review']).describe('The recommended action for this transaction.'),
});
export type AnalyzeTransactionOutput = z.infer<typeof AnalyzeTransactionOutputSchema>;

export async function analyzeTransaction(input: Transaction): Promise<AnalyzeTransactionOutput> {
  // Map the full Transaction object to the input schema the AI expects
  const mappedInput: AnalyzeTransactionInput = {
    amount: input.amount,
    location: input.location,
    timestamp: input.timestamp,
    risk_score: input.risk_score,
    device_info: input.device_info,
    similar_transactions: input.similar_transactions,
  };
  return analyzeTransactionFlow(mappedInput);
}

const prompt = ai.definePrompt({
  name: 'analyzeTransactionPrompt',
  input: { schema: AnalyzeTransactionInputSchema },
  output: { schema: AnalyzeTransactionOutputSchema },
  prompt: `You are a fraud detection expert for a financial services company. Analyze the following transaction data to determine if it is likely to be fraudulent.

Provide a concise summary, a detailed reasoning for your conclusion, and a recommended action.

Consider the following factors:
- Transaction amount
- Time of day and location
- Device information (e.g., unusual OS/browser combination, suspicious IP)
- Comparison with similar past transactions (high similarity to known fraudulent transactions is a strong indicator).

Transaction Data:
- Amount: {{{amount}}}
- Location: {{{location}}}
- Timestamp: {{{timestamp}}}
- Device: {{{device_info.os}}} ({{{device_info.type}}}) running {{{device_info.browser}}} from IP {{{device_info.ip_address}}}
- Initial Risk Score: {{{risk_score}}}

Similar Past Transactions (Vector Search Results):
{{#each similar_transactions}}
- Similarity: {{this.similarity_score}}, Known Fraudulent: {{this.is_fraudulent}}
{{/each}}
`,
});

const analyzeTransactionFlow = ai.defineFlow(
  {
    name: 'analyzeTransactionFlow',
    inputSchema: AnalyzeTransactionInputSchema,
    outputSchema: AnalyzeTransactionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
