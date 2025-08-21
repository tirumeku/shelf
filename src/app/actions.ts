'use server';

import { suggestSimilarBooks, type SuggestSimilarBooksInput } from '@/ai/flows/suggest-similar-books';

export async function getSimilarBooks(input: SuggestSimilarBooksInput) {
  try {
    const result = await suggestSimilarBooks(input);
    if (!result || !result.suggestions) {
       return { success: false, error: "AI failed to provide suggestions." };
    }
    return { success: true, suggestions: result.suggestions };
  } catch (error) {
    console.error("Error getting similar books:", error);
    return { success: false, error: "Failed to get suggestions. Please try again." };
  }
}
