import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { 
  Clock, 
  Calendar, 
  BookOpen, 
  RefreshCw, 
  CheckCircle,
  AlertTriangle,
  XCircle,
  Trash2
} from 'lucide-react';
import toast from 'react-hot-toast';

interface Reservation {
  id: string;
  status: string;
  position: number;
  createdAt: string;
  book: {
    id: string;
    title: string;
    authors: string;
    thumbnail: string | null;
  };
}

const Reservations: React.FC = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/reservations/my');
      setReservations(response.data.data);
    } catch (error) {
      toast.error('Erro ao carregar reservas');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (reservationId: string) => {
    try {
      await api.delete(`/api/reservations/${reservationId}`);
      toast.success('Reserva cancelada com sucesso!');
      fetchReservations();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erro ao cancelar reserva');
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'PENDING':
        return {
          label: 'Aguardando',
          color: 'text-blue-600',
          icon: Clock,
          description: 'Aguardando disponibilidade'
        };
      case 'NOTIFIED':
        return {
          label: 'Notificado',
          color: 'text-green-600',
          icon: CheckCircle,
          description: 'Livro disponível para retirada'
        };
      case 'EXPIRED':
        return {
          label: 'Expirada',
          color: 'text-red-600',
          icon: XCircle,
          description: 'Prazo de retirada expirado'
        };
      case 'CANCELLED':
        return {
          label: 'Cancelada',
          color: 'text-gray-600',
          icon: Trash2,
          description: 'Reserva cancelada'
        };
      default:
        return {
          label: 'Desconhecido',
          color: 'text-gray-600',
          icon: AlertTriangle,
          description: 'Status desconhecido'
        };
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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
        <h1 className="text-3xl font-bold text-gray-900">Minhas Reservas</h1>
        <button
          onClick={fetchReservations}
          className="btn-secondary flex items-center space-x-2"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Atualizar</span>
        </button>
      </div>

      {reservations.length === 0 ? (
        <div className="text-center py-12">
          <Clock className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Nenhuma reserva encontrada</h3>
          <p className="mt-1 text-sm text-gray-500">
            Você ainda não tem reservas ativas.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reservations.map((reservation) => {
            const statusInfo = getStatusInfo(reservation.status);
            const StatusIcon = statusInfo.icon;
            
            return (
              <div key={reservation.id} className="card hover:shadow-lg transition-shadow duration-200">
                {/* Imagem do Livro */}
                <div className="aspect-[3/4] mb-4 overflow-hidden rounded-lg bg-gray-200">
                  {reservation.book.thumbnail ? (
                    <img
                      src={reservation.book.thumbnail}
                      alt={reservation.book.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <BookOpen className="h-12 w-12 text-gray-400" />
                    </div>
                  )}
                </div>

                {/* Informações da Reserva */}
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold text-gray-900 line-clamp-2">
                      {reservation.book.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {reservation.book.authors}
                    </p>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Reservado em:</span>
                      <span className="font-medium">{formatDate(reservation.createdAt)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Posição na fila:</span>
                      <span className="font-medium">#{reservation.position}</span>
                    </div>
                  </div>

                  {/* Status */}
                  <div className={`flex items-center space-x-2 ${statusInfo.color}`}>
                    <StatusIcon className="h-4 w-4" />
                    <span className="text-sm font-medium">{statusInfo.label}</span>
                  </div>
                  
                  <p className="text-xs text-gray-500">
                    {statusInfo.description}
                  </p>

                  {/* Ações */}
                  {reservation.status === 'PENDING' && (
                    <button
                      onClick={() => handleCancel(reservation.id)}
                      className="w-full btn-secondary text-sm flex items-center justify-center space-x-2"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Cancelar Reserva</span>
                    </button>
                  )}

                  {reservation.status === 'NOTIFIED' && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <p className="text-green-800 text-sm font-medium">
                        ⚠️ Atenção: Você tem 24 horas para retirar o livro!
                      </p>
                    </div>
                  )}

                  {reservation.status === 'EXPIRED' && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <p className="text-red-800 text-sm">
                        Prazo de retirada expirado. A reserva foi cancelada automaticamente.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Estatísticas */}
      {reservations.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Resumo</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {reservations.filter(r => r.status === 'PENDING').length}
              </div>
              <div className="text-sm text-gray-600">Aguardando</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {reservations.filter(r => r.status === 'NOTIFIED').length}
              </div>
              <div className="text-sm text-gray-600">Notificadas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {reservations.filter(r => r.status === 'EXPIRED').length}
              </div>
              <div className="text-sm text-gray-600">Expiradas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600">
                {reservations.filter(r => r.status === 'CANCELLED').length}
              </div>
              <div className="text-sm text-gray-600">Canceladas</div>
            </div>
          </div>
        </div>
      )}

      {/* Informações sobre o sistema */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">
          Como funciona o sistema de reservas?
        </h3>
        <div className="space-y-2 text-sm text-blue-800">
          <p>• <strong>Aguardando:</strong> Você está na fila de espera. Quando o livro ficar disponível, você será notificado.</p>
          <p>• <strong>Notificado:</strong> O livro está disponível! Você tem 24 horas para retirá-lo na biblioteca.</p>
          <p>• <strong>Expirada:</strong> O prazo de 24 horas expirou e a reserva foi cancelada automaticamente.</p>
          <p>• <strong>Cancelada:</strong> A reserva foi cancelada manualmente ou expirou.</p>
        </div>
      </div>
    </div>
  );
};

export default Reservations;
