// src/ai/flows/personalized-guidance.ts
'use server';

/**
 * @fileOverview A personalized guidance AI agent.
 *
 * - personalizedGuidance - A function that handles the personalized guidance process.
 * - PersonalizedGuidanceInput - The input type for the personalizedGuidance function.
 * - PersonalizedGuidanceOutput - The return type for the personalizedGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedGuidanceInputSchema = z.object({
  situation: z.string().describe('The user\u0027s specific situation and questions related to self-advocacy, legal rights, or personal development in India.'),
});
export type PersonalizedGuidanceInput = z.infer<typeof PersonalizedGuidanceInputSchema>;

const PersonalizedGuidanceOutputSchema = z.object({
  guidance: z.string().describe('Personalized guidance based on the user\u0027s situation in India.'),
  relevantResources: z.array(z.string()).describe('A list of relevant resources in India that can help the user.'),
});
export type PersonalizedGuidanceOutput = z.infer<typeof PersonalizedGuidanceOutputSchema>;

export async function personalizedGuidance(input: PersonalizedGuidanceInput): Promise<PersonalizedGuidanceOutput> {
  return personalizedGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedGuidancePrompt',
  input: {schema: PersonalizedGuidanceInputSchema},
  output: {schema: PersonalizedGuidanceOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized guidance to transgender individuals in India based on their specific situation.

  Situation: {{{situation}}}

  Please provide personalized guidance and a list of relevant resources within India that can help the user. The resources should be specific to India.`,
});

const personalizedGuidanceFlow = ai.defineFlow(
  {
    name: 'personalizedGuidanceFlow',
    inputSchema: PersonalizedGuidanceInputSchema,
    outputSchema: PersonalizedGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
