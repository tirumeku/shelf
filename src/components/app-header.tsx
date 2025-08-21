"use client";

import { BookOpen, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

type AppHeaderProps = {
  onAddBookClick: () => void;
};

export default function AppHeader({ onAddBookClick }: AppHeaderProps) {
  return (
    <header className="flex items-center justify-between border-b p-4">
      <div className="flex items-center gap-2">
        <BookOpen className="h-8 w-8 text-accent" />
        <h1 className="text-2xl font-bold font-headline tracking-tight">
          BookShelfie
        </h1>
      </div>
      <Button onClick={onAddBookClick} className="bg-accent hover:bg-accent/90">
        <Plus className="mr-2 h-4 w-4" /> Add Book
      </Button>
    </header>
  );
}
