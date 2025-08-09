'use server';

/**
 * @fileOverview AI-powered data analysis flow to understand user behavior, identify trends, and provide recommendations for improvement.
 *
 * - analyzeUserBehavior - A function that orchestrates the user behavior analysis process.
 * - AnalyzeUserBehaviorInput - The input type for the analyzeUserBehavior function.
 * - AnalyzeUserBehaviorOutput - The return type for the analyzeUserBehavior function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUserBehaviorInputSchema = z.object({
  userActionsData: z
    .string()
    .describe(
      'A string containing the aggregated data of user actions, interactions, and engagement metrics on the platform.'
    ),
});
export type AnalyzeUserBehaviorInput = z.infer<typeof AnalyzeUserBehaviorInputSchema>;

const AnalyzeUserBehaviorOutputSchema = z.object({
  trendAnalysis: z
    .string()
    .describe('An analysis of the trends observed in user behavior data.'),
  recommendations: z
    .string()
    .describe(
      'Specific recommendations on how to improve the user experience and platform engagement based on the trend analysis.'
    ),
});
export type AnalyzeUserBehaviorOutput = z.infer<typeof AnalyzeUserBehaviorOutputSchema>;

export async function analyzeUserBehavior(
  input: AnalyzeUserBehaviorInput
): Promise<AnalyzeUserBehaviorOutput> {
  return analyzeUserBehaviorFlow(input);
}

const analyzeUserBehaviorPrompt = ai.definePrompt({
  name: 'analyzeUserBehaviorPrompt',
  input: {schema: AnalyzeUserBehaviorInputSchema},
  output: {schema: AnalyzeUserBehaviorOutputSchema},
  prompt: `You are an expert in user behavior analysis for online platforms. Analyze the provided user actions data to identify key trends and provide actionable recommendations to improve user experience and platform engagement.

User Actions Data: {{{userActionsData}}}

Analyze the data and provide:
1. A trend analysis summarizing the key patterns and insights observed.
2. Recommendations on how to improve the user experience and platform engagement based on the trend analysis.
`,
});

const analyzeUserBehaviorFlow = ai.defineFlow(
  {
    name: 'analyzeUserBehaviorFlow',
    inputSchema: AnalyzeUserBehaviorInputSchema,
    outputSchema: AnalyzeUserBehaviorOutputSchema,
  },
  async input => {
    const {output} = await analyzeUserBehaviorPrompt(input);
    return output!;
  }
);
