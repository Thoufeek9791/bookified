import BookCard from "./BookCard";
import { sampleBooks } from "@/lib/constants";

export default function BookGrid() {
  return (
    <div className="wrapper flex flex-col gap-9 mt-9">
      <h2 className="section-title">Recent Books</h2>
      <div className="library-books-grid">
        {sampleBooks.map((book) => (
          <BookCard
            key={book.id}
            title={book.title}
            author={book.author}
            coverImage={book.coverURL}
          />
        ))}
      </div>
    </div>
  );
}
