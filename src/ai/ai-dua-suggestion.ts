// src/ai/ai-dua-suggestion.ts
'use server';
/**
 * @fileOverview Provides AI-powered Dua (supplication) suggestions based on the current context.
 *
 * - suggestDua - A function that suggests a Dua based on the current time, date, or emotional state.
 * - SuggestDuaInput - The input type for the suggestDua function.
 * - SuggestDuaOutput - The return type for the suggestDua function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDuaInputSchema = z.object({
  currentTime: z.string().describe('The current time.'),
  currentDate: z.string().describe('The current date.'),
  emotionalState: z.string().describe('The user\'s current emotional state.'),
});
export type SuggestDuaInput = z.infer<typeof SuggestDuaInputSchema>;

const SuggestDuaOutputSchema = z.object({
  duaText: z.string().describe('The suggested Dua text.'),
  duaMeaning: z.string().describe('The meaning of the suggested Dua.'),
  duaTransliteration: z.string().describe('The transliteration of the suggested Dua.'),
  reason: z.string().describe('The reason why this Dua is suggested.'),
});
export type SuggestDuaOutput = z.infer<typeof SuggestDuaOutputSchema>;

export async function suggestDua(input: SuggestDuaInput): Promise<SuggestDuaOutput> {
  return suggestDuaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDuaPrompt',
  input: {schema: SuggestDuaInputSchema},
  output: {schema: SuggestDuaOutputSchema},
  prompt: `You are a knowledgeable Islamic guide who suggests relevant Duas (supplications) based on the user's current context.

  Suggest a Dua based on the following information:

  Current Time: {{{currentTime}}}
  Current Date: {{{currentDate}}}
  Emotional State: {{{emotionalState}}}

  Provide the Dua text, its meaning, its transliteration, and the reason for suggesting it.
  `,
});

const suggestDuaFlow = ai.defineFlow(
  {
    name: 'suggestDuaFlow',
    inputSchema: SuggestDuaInputSchema,
    outputSchema: SuggestDuaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
