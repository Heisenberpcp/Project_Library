export interface Book {
  id: number;
  title: string;
  subtitle: string;
  author: string;
  posterUrl: string;
  genres: string[];
  description: string;
  details: {
    publisher: string;
    publishedDate: string;
    pages: number;
    language: string;
    isbn: string;
    format: string;
  };
}