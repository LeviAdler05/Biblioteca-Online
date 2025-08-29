import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { 
  Library, 
  Calendar, 
  BookOpen, 
  RefreshCw, 
  CheckCircle,
  AlertTriangle,
  Clock
} from 'lucide-react';
import toast from 'react-hot-toast';

interface Loan {
  id: string;
  startDate: string;
  dueDate: string;
  returnDate: string | null;
  fineCents: number;
  book: {
    id: string;
    title: string;
    authors: string;
    thumbnail: string | null;
  };
}

const Loans: React.FC = () => {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/loans/my');
      setLoans(response.data.data);
    } catch (error) {
      toast.error('Erro ao carregar empréstimos');
    } finally {
      setLoading(false);
    }
  };

  const handleReturn = async (loanId: string) => {
    try {
      await api.patch(`/api/loans/${loanId}/return`);
      toast.success('Livro devolvido com sucesso!');
      fetchLoans();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erro ao devolver livro');
    }
  };

  const handleRenew = async (loanId: string) => {
    try {
      await api.post(`/api/loans/${loanId}/renew`);
      toast.success('Empréstimo renovado com sucesso!');
      fetchLoans();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erro ao renovar empréstimo');
    }
  };

  const getLoanStatus = (loan: Loan) => {
    const now = new Date();
    const dueDate = new Date(loan.dueDate);
    
    if (loan.returnDate) {
      return { status: 'returned', label: 'Devolvido', color: 'text-green-600' };
    }
    
    if (now > dueDate) {
      return { status: 'overdue', label: 'Atrasado', color: 'text-red-600' };
    }
    
    if (now.getTime() > dueDate.getTime() - 2 * 24 * 60 * 60 * 1000) { // 2 dias antes
      return { status: 'due-soon', label: 'Vence em breve', color: 'text-orange-600' };
    }
    
    return { status: 'active', label: 'Ativo', color: 'text-green-600' };
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(cents / 100);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Meus Empréstimos</h1>
        <button
          onClick={fetchLoans}
          className="btn-secondary flex items-center space-x-2"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Atualizar</span>
        </button>
      </div>

      {loans.length === 0 ? (
        <div className="text-center py-12">
          <Library className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Nenhum empréstimo encontrado</h3>
          <p className="mt-1 text-sm text-gray-500">
            Você ainda não tem empréstimos ativos.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loans.map((loan) => {
            const status = getLoanStatus(loan);
            
            return (
              <div key={loan.id} className="card hover:shadow-lg transition-shadow duration-200">
                {/* Imagem do Livro */}
                <div className="aspect-[3/4] mb-4 overflow-hidden rounded-lg bg-gray-200">
                  {loan.book.thumbnail ? (
                    <img
                      src={loan.book.thumbnail}
                      alt={loan.book.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <BookOpen className="h-12 w-12 text-gray-400" />
                    </div>
                  )}
                </div>

                {/* Informações do Empréstimo */}
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold text-gray-900 line-clamp-2">
                      {loan.book.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {loan.book.authors}
                    </p>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Emprestado em:</span>
                      <span className="font-medium">{formatDate(loan.startDate)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Data de devolução:</span>
                      <span className="font-medium">{formatDate(loan.dueDate)}</span>
                    </div>
                    {loan.returnDate && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Devolvido em:</span>
                        <span className="font-medium">{formatDate(loan.returnDate)}</span>
                      </div>
                    )}
                    {loan.fineCents > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Multa:</span>
                        <span className="font-medium text-red-600">
                          {formatCurrency(loan.fineCents)}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Status */}
                  <div className={`flex items-center space-x-2 ${status.color}`}>
                    {status.status === 'returned' && <CheckCircle className="h-4 w-4" />}
                    {status.status === 'overdue' && <AlertTriangle className="h-4 w-4" />}
                    {status.status === 'due-soon' && <Clock className="h-4 w-4" />}
                    {status.status === 'active' && <Calendar className="h-4 w-4" />}
                    <span className="text-sm font-medium">{status.label}</span>
                  </div>

                  {/* Ações */}
                  {!loan.returnDate && (
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => handleReturn(loan.id)}
                        className="flex-1 btn-primary text-sm"
                      >
                        Devolver
                      </button>
                      {status.status !== 'overdue' && (
                        <button
                          onClick={() => handleRenew(loan.id)}
                          className="flex-1 btn-secondary text-sm"
                        >
                          Renovar
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Estatísticas */}
      {loans.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Resumo</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-600">
                {loans.filter(loan => !loan.returnDate).length}
              </div>
              <div className="text-sm text-gray-600">Empréstimos Ativos</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {loans.filter(loan => getLoanStatus(loan).status === 'overdue').length}
              </div>
              <div className="text-sm text-gray-600">Atrasados</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {loans.filter(loan => loan.returnDate).length}
              </div>
              <div className="text-sm text-gray-600">Devolvidos</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Loans;
