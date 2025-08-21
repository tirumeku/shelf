"use client";

import * as React from "react";
import type { Book } from "@/lib/types";
import { initialBooks } from "@/lib/data";
import AppHeader from "@/components/app-header";
import BookCard from "@/components/book-card";
import AddBookDialog from "@/components/add-book-dialog";
import BookDetailsSheet from "@/components/book-details-sheet";

export default function Home() {
  const [books, setBooks] = React.useState<Book[]>(initialBooks);
  const [isAddBookDialogOpen, setAddBookDialogOpen] = React.useState(false);
  const [selectedBook, setSelectedBook] = React.useState<Book | null>(null);

  const handleAddBook = (newBookData: Omit<Book, "id" | "coverImage">) => {
    const newBook: Book = {
      ...newBookData,
      id: Date.now().toString(),
      coverImage: `https://placehold.co/300x450.png`,
      isUserAdded: true,
    };
    setBooks((prevBooks) => [newBook, ...prevBooks]);
    setAddBookDialogOpen(false);
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader onAddBookClick={() => setAddBookDialogOpen(true)} />
      <main className="flex-1 p-4 md:p-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onClick={() => setSelectedBook(book)}
            />
          ))}
        </div>
      </main>

      <AddBookDialog
        isOpen={isAddBookDialogOpen}
        onOpenChange={setAddBookDialogOpen}
        onBookAdded={handleAddBook}
      />

      <BookDetailsSheet
        book={selectedBook}
        isOpen={!!selectedBook}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setSelectedBook(null);
          }
        }}
      />
    </div>
  );
}
