'use server';
/**
 * @fileOverview A simple flow that uses the Gemini Flash model.
 *
 * - simpleFlow - A function that takes a prompt and returns a generated response.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit/zod';

export const simpleFlow = ai.defineFlow(
  {
    name: 'simpleFlow',
    inputSchema: z.string(),
    outputSchema: z.string(),
  },
  async (prompt) => {
    const {text} = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      prompt: prompt,
    });

    return text;
  }
);
