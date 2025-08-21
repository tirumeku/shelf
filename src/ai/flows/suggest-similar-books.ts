// Implemented the Genkit flow for suggesting books thematically similar to a book the user likes.

'use server';

/**
 * @fileOverview Provides book suggestions based on a given book's details.
 *
 * - suggestSimilarBooks - A function that suggests books of similar theme.
 * - SuggestSimilarBooksInput - The input type for the suggestSimilarBooks function.
 * - SuggestSimilarBooksOutput - The return type for the suggestSimilarBooks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSimilarBooksInputSchema = z.object({
  title: z.string().describe('The title of the book.'),
  author: z.string().describe('The author of the book.'),
  description: z.string().describe('A short description or summary of the book.'),
});
export type SuggestSimilarBooksInput = z.infer<typeof SuggestSimilarBooksInputSchema>;

const SuggestSimilarBooksOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      title: z.string().describe('The title of the suggested book.'),
      author: z.string().describe('The author of the suggested book.'),
      description: z.string().describe('A brief description of the suggested book.'),
    })
  ).describe('A list of books thematically similar to the input book.'),
});
export type SuggestSimilarBooksOutput = z.infer<typeof SuggestSimilarBooksOutputSchema>;

export async function suggestSimilarBooks(input: SuggestSimilarBooksInput): Promise<SuggestSimilarBooksOutput> {
  return suggestSimilarBooksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSimilarBooksPrompt',
  input: {schema: SuggestSimilarBooksInputSchema},
  output: {schema: SuggestSimilarBooksOutputSchema},
  prompt: `You are a book recommendation expert. Given the details of a book, suggest other books that a reader might enjoy based on similar themes, writing styles, or subject matter.

  Book Title: {{{title}}}
  Book Author: {{{author}}}
  Book Description: {{{description}}}

  Please provide a list of 3 thematically similar books, including the title, author, and a brief description for each.`,
});

const suggestSimilarBooksFlow = ai.defineFlow(
  {
    name: 'suggestSimilarBooksFlow',
    inputSchema: SuggestSimilarBooksInputSchema,
    outputSchema: SuggestSimilarBooksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
