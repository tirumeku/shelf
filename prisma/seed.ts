import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const initialBooks = [
  {
    id: "1",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    description: "A novel about the serious issues of rape and racial inequality, but it is also a story about the innocence of childhood and the journey to understanding.",
    coverImage: "https://placehold.co/300x450.png",
    review: "A timeless classic that everyone should read. The characters are unforgettable and the message is powerful.",
    isUserAdded: false,
  },
  {
    id: "2",
    title: "1984",
    author: "George Orwell",
    description: "A dystopian novel set in Airstrip One, a province of the superstate Oceania in a world of perpetual war, omnipresent government surveillance, and public manipulation.",
    coverImage: "https://placehold.co/300x450.png",
    review: "Chillingly prescient. A must-read for understanding modern-day political discourse and the nature of truth.",
    isUserAdded: false,
  },
  {
    id: "3",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    description: "A novel about the American dream, the Jazz Age, and the destructive power of wealth and illusion.",
    coverImage: "https://placehold.co/300x450.png",
    review: null,
    isUserAdded: false,
  },
  {
    id: "4",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    description: "A romantic novel of manners that charts the emotional development of the protagonist Elizabeth Bennet, who learns the error of making hasty judgments.",
    coverImage: "https://placehold.co/300x450.png",
    review: "Witty, charming, and utterly delightful. The characters are so well-drawn and the romance is timeless.",
    isUserAdded: false,
  },
  {
    id: "5",
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    description: "A story about adolescent alienation and loss of innocence, narrated by the cynical and disillusioned teenager Holden Caulfield.",
    coverImage: "https://placehold.co/300x450.png",
    review: null,
    isUserAdded: false,
  },
  {
    id: "6",
    title: "Dune",
    author: "Frank Herbert",
    description: "A landmark science fiction novel set in the distant future amidst a feudal interstellar society in which various noble houses control planetary fiefs.",
    coverImage: "https://placehold.co/300x450.png",
    review: "An epic masterpiece of science fiction. The world-building is second to none.",
    isUserAdded: false,
  },
];

async function main() {
  console.log(`Start seeding ...`)
  for (const b of initialBooks) {
    const book = await prisma.book.create({
      data: b,
    })
    console.log(`Created book with id: ${book.id}`)
  }
  console.log(`Seeding finished.`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
