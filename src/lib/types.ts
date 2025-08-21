import type { SuggestSimilarBooksOutput } from "@/ai/flows/suggest-similar-books";

export type Book = {
  id: string;
  title: string;
  author: string;
  description: string;
  review?: string;
  coverImage: string;
  isUserAdded?: boolean;
};

export type SimilarBooksSuggestion = SuggestSimilarBooksOutput["suggestions"];
