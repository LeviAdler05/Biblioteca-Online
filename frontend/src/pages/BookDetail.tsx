import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { 
  BookOpen, 
  User, 
  Calendar, 
  ArrowLeft, 
  Library, 
  Clock,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

interface Book {
  id: string;
  title: string;
  authors: string;
  description: string | null;
  thumbnail: string | null;
  copiesTotal: number;
  copiesAvailable: number;
  isbn13: string | null;
}

const BookDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchBook();
    }
  }, [id]);

  const fetchBook = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/api/books/${id}`);
      setBook(response.data.data);
    } catch (error) {
      toast.error('Erro ao carregar detalhes do livro');
      navigate('/books');
    } finally {
      setLoading(false);
    }
  };

  const handleBorrow = async () => {
    if (!user) {
      toast.error('Você precisa estar logado para emprestar livros');
      navigate('/login');
      return;
    }

    try {
      setActionLoading(true);
      await api.post('/api/loans', { bookId: id });
      toast.success('Livro emprestado com sucesso!');
      fetchBook(); // Recarregar dados do livro
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erro ao emprestar livro');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReserve = async () => {
    if (!user) {
      toast.error('Você precisa estar logado para reservar livros');
      navigate('/login');
      return;
    }

    try {
      setActionLoading(true);
      await api.post('/api/reservations', { bookId: id });
      toast.success('Livro reservado com sucesso!');
      fetchBook(); // Recarregar dados do livro
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erro ao reservar livro');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="mx-auto h-12 w-12 text-red-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">Livro não encontrado</h3>
        <p className="mt-1 text-sm text-gray-500">
          O livro que você está procurando não existe.
        </p>
        <button
          onClick={() => navigate('/books')}
          className="mt-4 btn-primary"
        >
          Voltar ao Catálogo
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/books')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Voltar ao Catálogo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Imagem do Livro */}
        <div className="lg:col-span-1">
          <div className="aspect-[3/4] overflow-hidden rounded-lg bg-gray-200 shadow-lg">
            {book.thumbnail ? (
              <img
                src={book.thumbnail}
                alt={book.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <BookOpen className="h-24 w-24 text-gray-400" />
              </div>
            )}
          </div>
        </div>

        {/* Informações do Livro */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {book.title}
            </h1>
            <p className="text-lg text-gray-600 flex items-center">
              <User className="h-5 w-5 mr-2" />
              {book.authors}
            </p>
          </div>

          {book.description && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Sinopse
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {book.description}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Disponibilidade
              </h3>
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-gray-500" />
                <span className="text-gray-700">
                  {book.copiesAvailable} de {book.copiesTotal} cópias disponíveis
                </span>
              </div>
              {book.copiesAvailable > 0 ? (
                <div className="flex items-center mt-2 text-green-600">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  <span className="text-sm">Disponível para empréstimo</span>
                </div>
              ) : (
                <div className="flex items-center mt-2 text-orange-600">
                  <Clock className="h-4 w-4 mr-1" />
                  <span className="text-sm">Disponível para reserva</span>
                </div>
              )}
            </div>

            {book.isbn13 && (
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Informações Técnicas
                </h3>
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">ISBN-13:</span> {book.isbn13}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Ações */}
          <div className="flex flex-col sm:flex-row gap-4">
            {book.copiesAvailable > 0 ? (
              <button
                onClick={handleBorrow}
                disabled={actionLoading || !user}
                className="flex-1 btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Library className="h-5 w-5" />
                <span>
                  {actionLoading ? 'Emprestando...' : 'Emprestar Livro'}
                </span>
              </button>
            ) : (
              <button
                onClick={handleReserve}
                disabled={actionLoading || !user}
                className="flex-1 btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Clock className="h-5 w-5" />
                <span>
                  {actionLoading ? 'Reservando...' : 'Reservar Livro'}
                </span>
              </button>
            )}

            {!user && (
              <button
                onClick={() => navigate('/login')}
                className="flex-1 btn-secondary"
              >
                Fazer Login para Emprestar
              </button>
            )}
          </div>

          {!user && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-800 text-sm">
                <strong>Dica:</strong> Faça login para poder emprestar e reservar livros.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
