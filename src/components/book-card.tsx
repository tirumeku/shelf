"use client";

import Image from "next/image";
import type { Book } from "@/lib/types";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type BookCardProps = {
  book: Book;
  onClick: () => void;
};

export default function BookCard({ book, onClick }: BookCardProps) {
  return (
    <Card
      onClick={onClick}
      className="group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      aria-label={`View details for ${book.title}`}
    >
      <CardContent className="p-0">
        <div className="aspect-[2/3] w-full overflow-hidden">
          <Image
            src={book.coverImage}
            alt={`Cover of ${book.title}`}
            width={300}
            height={450}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint="book cover"
          />
        </div>
      </CardContent>
      <CardHeader className="p-4">
        <CardTitle className="truncate text-base font-bold">{book.title}</CardTitle>
        <CardDescription className="truncate text-sm">{book.author}</CardDescription>
      </CardHeader>
    </Card>
  );
}
