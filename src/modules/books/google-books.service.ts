import axios from 'axios';
import { env } from '../../config/env';
import { GoogleBooksResponse } from '../../shared/types';
import { isISBN13 } from '../../shared/utils';
import { BadRequestError } from '../../shared/errors';

export class GoogleBooksService {
  private baseUrl = 'https://www.googleapis.com/books/v1';

  async searchByISBN(isbn: string) {
    if (!isISBN13(isbn)) {
      throw new BadRequestError('ISBN-13 inválido');
    }

    try {
      const response = await axios.get<GoogleBooksResponse>(
        `${this.baseUrl}/volumes`,
        {
          params: {
            q: `isbn:${isbn}`,
            key: env.GOOGLE_BOOKS_API_KEY,
          },
        }
      );

      if (!response.data.items || response.data.items.length === 0) {
        return null;
      }

      const book = response.data.items[0];
      const volumeInfo = book.volumeInfo;

      // Encontrar ISBN-13
      const isbn13 = volumeInfo.industryIdentifiers?.find(
        (identifier) => identifier.type === 'ISBN_13'
      )?.identifier;

      return {
        isbn13: isbn13 || isbn,
        title: volumeInfo.title,
        authors: volumeInfo.authors || ['Autor desconhecido'],
        description: volumeInfo.description || null,
        thumbnail: volumeInfo.imageLinks?.thumbnail || null,
      };
    } catch (error) {
      console.error('Erro ao buscar livro no Google Books:', error);
      return null;
    }
  }

  async searchByTitle(title: string) {
    try {
      const response = await axios.get<GoogleBooksResponse>(
        `${this.baseUrl}/volumes`,
        {
          params: {
            q: `intitle:${encodeURIComponent(title)}`,
            key: env.GOOGLE_BOOKS_API_KEY,
            maxResults: 5,
          },
        }
      );

      if (!response.data.items || response.data.items.length === 0) {
        return [];
      }

      return response.data.items.map((item) => {
        const volumeInfo = item.volumeInfo;
        const isbn13 = volumeInfo.industryIdentifiers?.find(
          (identifier) => identifier.type === 'ISBN_13'
        )?.identifier;

        return {
          isbn13: isbn13 || null,
          title: volumeInfo.title,
          authors: volumeInfo.authors || ['Autor desconhecido'],
          description: volumeInfo.description || null,
          thumbnail: volumeInfo.imageLinks?.thumbnail || null,
        };
      });
    } catch (error) {
      console.error('Erro ao buscar livros no Google Books:', error);
      return [];
    }
  }
}
