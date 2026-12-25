import booksJson from "~/consts/books.json";
import type { Books } from "~/types/const";
import { cn } from "~/utils/cn";

export default function BooksPage() {
  const books = booksJson.sort((a, b) => {
    return Number(b.No) - Number(a.No);
  }) as Books;

  return (
    <div className={cn("mx-auto max-w-3xl px-8 pt-2 pb-8")}>
      <ul>
        {books.map((book) => (
          <li key={book.No} className={cn("wrap-break-word list-disc py-1")}>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={book.url}
              className={cn("text-blue-500 hover:underline")}
            >
              {book.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
