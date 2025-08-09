'use server';

/**
 * @fileOverview Implements a smart job search flow using AI to provide relevant job suggestions based on user intent.
 *
 * - smartJobSearch - A function that handles the smart job search process.
 * - SmartJobSearchInput - The input type for the smartJobSearch function.
 * - SmartJobSearchOutput - The return type for the smartJobSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartJobSearchInputSchema = z.object({
  keywords: z
    .string()
    .describe('Keywords describing the desired job, e.g., software engineer, data analyst'),
  location: z.string().describe('The preferred location for the job, e.g., Riyadh, Jeddah'),
});
export type SmartJobSearchInput = z.infer<typeof SmartJobSearchInputSchema>;

const SmartJobSearchOutputSchema = z.object({
  jobSuggestions: z
    .array(z.string())
    .describe('A list of job suggestions based on the keywords and location.'),
  reasoning: z
    .string()
    .describe('The AI’s reasoning for the job suggestions provided.'),
});
export type SmartJobSearchOutput = z.infer<typeof SmartJobSearchOutputSchema>;

export async function smartJobSearch(input: SmartJobSearchInput): Promise<SmartJobSearchOutput> {
  return smartJobSearchFlow(input);
}

const smartJobSearchPrompt = ai.definePrompt({
  name: 'smartJobSearchPrompt',
  input: {schema: SmartJobSearchInputSchema},
  output: {schema: SmartJobSearchOutputSchema},
  prompt: `You are a job search expert. A user is looking for a job with the following keywords: {{{keywords}}} in the following location: {{{location}}}.

  Suggest a list of relevant job titles and a short explanation of why you are suggesting these jobs.  Return the job suggestions in the jobSuggestions field.
  In the reasoning field, explain your reasoning for the job suggestions.
  `,
});

const smartJobSearchFlow = ai.defineFlow(
  {
    name: 'smartJobSearchFlow',
    inputSchema: SmartJobSearchInputSchema,
    outputSchema: SmartJobSearchOutputSchema,
  },
  async input => {
    const {output} = await smartJobSearchPrompt(input);
    return output!;
  }
);
