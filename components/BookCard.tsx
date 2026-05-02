import Image from "next/image";
import type { BookCardProps } from "@/lib/types";

export default function BookCard({ title, author, coverImage }: BookCardProps) {
  return (
    <div className="flex flex-col gap-5 w-full cursor-pointer group">
      <div className="book-card-cover-wrapper transition-transform duration-300 group-hover:-translate-y-2">
        <Image
          src={coverImage}
          alt={title}
          width={138}
          height={200}
          className="book-card-cover"
          unoptimized
        />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="book-card-title">{title}</h3>
        <p className="book-card-author">{author}</p>
      </div>
    </div>
  );
}
