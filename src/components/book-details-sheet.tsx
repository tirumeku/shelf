"use client";

import * as React from "react";
import Image from "next/image";
import { Loader2, Wand2 } from "lucide-react";
import type { Book, SimilarBooksSuggestion } from "@/lib/types";
import { getSimilarBooks } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

type BookDetailsSheetProps = {
  book: Book | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export default function BookDetailsSheet({ book, isOpen, onOpenChange }: BookDetailsSheetProps) {
  const [suggestions, setSuggestions] = React.useState<SimilarBooksSuggestion>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const { toast } = useToast();

  React.useEffect(() => {
    // Reset suggestions when a new book is selected
    if (isOpen) {
      setSuggestions([]);
    }
  }, [isOpen, book]);

  const handleGetSuggestions = async () => {
    if (!book) return;
    setIsLoading(true);
    setSuggestions([]);
    
    const result = await getSimilarBooks({
      title: book.title,
      author: book.author,
      description: book.description,
    });
    
    if (result.success && result.suggestions) {
      setSuggestions(result.suggestions);
    } else {
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: result.error || "Could not fetch suggestions.",
      });
    }
    
    setIsLoading(false);
  };

  if (!book) return null;

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg">
        <ScrollArea className="h-full pr-6 -mr-6">
          <SheetHeader className="text-left">
             <div className="relative aspect-[2/3] w-full max-w-sm mx-auto rounded-lg overflow-hidden shadow-2xl mb-6">
               <Image
                src={book.coverImage}
                alt={`Cover of ${book.title}`}
                fill
                className="object-cover"
                data-ai-hint="book cover"
              />
            </div>
            <SheetTitle className="text-2xl font-headline">{book.title}</SheetTitle>
            <SheetDescription className="text-lg">{book.author}</SheetDescription>
            {book.isUserAdded && <Badge variant="outline" className="w-fit">Your addition</Badge>}
          </SheetHeader>
          <div className="py-6 space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground">{book.description}</p>
            </div>
            {book.review && (
              <div>
                <h3 className="font-semibold mb-2">Your Review</h3>
                <p className="text-muted-foreground italic">"{book.review}"</p>
              </div>
            )}
            <Separator />
            <div className="space-y-4">
              <h3 className="text-xl font-semibold font-headline">Find Similar Reads</h3>
              <Button onClick={handleGetSuggestions} disabled={isLoading} className="bg-accent hover:bg-accent/90">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Suggest Books
              </Button>

              {suggestions.length > 0 && (
                <div className="space-y-4 pt-4">
                  {suggestions.map((s, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle className="text-base">{s.title}</CardTitle>
                        <CardDescription>{s.author}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{s.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
