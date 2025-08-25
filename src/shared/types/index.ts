export interface JWTPayload {
  userId: string;
  email: string;
  role: string;
}

export interface AuthenticatedRequest extends Request {
  user?: JWTPayload;
}

export interface GoogleBooksResponse {
  items?: Array<{
    id: string;
    volumeInfo: {
      title: string;
      authors?: string[];
      description?: string;
      imageLinks?: {
        thumbnail?: string;
      };
      industryIdentifiers?: Array<{
        type: string;
        identifier: string;
      }>;
    };
  }>;
}

export interface BookWithAvailability {
  id: string;
  isbn13: string | null;
  title: string;
  authors: string;
  description: string | null;
  thumbnail: string | null;
  copiesTotal: number;
  copiesAvailable: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface LoanWithDetails {
  id: string;
  userId: string;
  bookId: string;
  startDate: Date;
  dueDate: Date;
  returnDate: Date | null;
  fineCents: number;
  createdAt: Date;
  updatedAt: Date;
  user: {
    id: string;
    name: string;
    email: string;
  };
  book: {
    id: string;
    title: string;
    authors: string;
  };
}

export interface ReservationWithDetails {
  id: string;
  userId: string;
  bookId: string;
  status: string;
  position: number;
  createdAt: Date;
  updatedAt: Date;
  user: {
    id: string;
    name: string;
    email: string;
  };
  book: {
    id: string;
    title: string;
    authors: string;
  };
}
