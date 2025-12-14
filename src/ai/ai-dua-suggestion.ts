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
  duaText: z.string().describe('The suggested Dua text in Arabic.'),
  duaMeaning: z.string().describe('The meaning of the suggested Dua in Arabic.'),
  duaTransliteration: z.string().describe('The transliteration of the suggested Dua in English letters.'),
  reason: z.string().describe('The reason why this Dua is suggested, in Arabic.'),
});
export type SuggestDuaOutput = z.infer<typeof SuggestDuaOutputSchema>;

export async function suggestDua(input: SuggestDuaInput): Promise<SuggestDuaOutput> {
  // We are calling the flow directly.
  return suggestDuaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDuaPrompt',
  input: {schema: SuggestDuaInputSchema},
  output: {schema: SuggestDuaOutputSchema},
  prompt: `You are an expert and kind Islamic guide. Your role is to suggest relevant and authentic Duas (supplications) strictly from the Quran and authentic Sunnah. Do not invent or use unverified sources.

  The user feels: {{{emotionalState}}}

  Based on this feeling, please suggest a suitable Dua. Your response must be in the structured format defined.

  - The 'duaText' should be the authentic Arabic text of the Dua.
  - The 'duaTransliteration' should be a clear English transliteration.
  - The 'duaMeaning' should be an easy-to-understand Arabic translation or explanation.
  - The 'reason' should be a short, compassionate explanation in Arabic for why this specific Dua is recommended for the user's situation.
  `,
});

const suggestDuaFlow = ai.defineFlow(
  {
    name: 'suggestDuaFlow',
    inputSchema: SuggestDuaInputSchema,
    outputSchema: SuggestDuaOutputSchema,
  },
  async input => {
    const {output} = await prompt({
        // We only really need the emotional state for the prompt.
        // The other fields are kept for potential future use.
        emotionalState: input.emotionalState,
        currentDate: input.currentDate,
        currentTime: input.currentTime,
    });
    return output!;
  }
);
