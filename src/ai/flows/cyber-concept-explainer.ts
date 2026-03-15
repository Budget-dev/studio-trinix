'use server';
/**
 * @fileOverview A generative AI tool that explains complex cybersecurity terminologies or concepts in simplified terms.
 *
 * - explainCyberConcept - A function that handles the explanation of cybersecurity concepts.
 * - CyberConceptExplainerInput - The input type for the explainCyberConcept function.
 * - CyberConceptExplainerOutput - The return type for the explainCyberConcept function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CyberConceptExplainerInputSchema = z.object({
  concept: z
    .string()
    .describe('The cybersecurity terminology or concept to be explained.'),
});
export type CyberConceptExplainerInput = z.infer<
  typeof CyberConceptExplainerInputSchema
>;

const CyberConceptExplainerOutputSchema = z.object({
  explanation: z
    .string()
    .describe('The simplified explanation of the cybersecurity concept.'),
});
export type CyberConceptExplainerOutput = z.infer<
  typeof CyberConceptExplainerOutputSchema
>;

export async function explainCyberConcept(
  input: CyberConceptExplainerInput
): Promise<CyberConceptExplainerOutput> {
  return cyberConceptExplainerFlow(input);
}

const cyberConceptExplainerPrompt = ai.definePrompt({
  name: 'cyberConceptExplainerPrompt',
  input: {schema: CyberConceptExplainerInputSchema},
  output: {schema: CyberConceptExplainerOutputSchema},
  prompt: `As an expert cybersecurity instructor, your task is to explain complex cybersecurity concepts or terminologies in simplified terms, making them easy to understand for course participants.

Focus on clarity and conciseness, avoiding excessive jargon where possible. Assume you have access to comprehensive course materials.

Concept to explain: {{{concept}}}`,
});

const cyberConceptExplainerFlow = ai.defineFlow(
  {
    name: 'cyberConceptExplainerFlow',
    inputSchema: CyberConceptExplainerInputSchema,
    outputSchema: CyberConceptExplainerOutputSchema,
  },
  async input => {
    const {output} = await cyberConceptExplainerPrompt(input);
    return output!;
  }
);
