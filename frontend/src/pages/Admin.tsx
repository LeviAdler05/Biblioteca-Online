import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { 
  Settings, 
  BookOpen, 
  Users, 
  Library, 
  Clock, 
  BarChart3,
  Plus,
  Search,
  Filter
} from 'lucide-react';
import toast from 'react-hot-toast';

interface DashboardStats {
  totalBooks: number;
  totalUsers: number;
  activeLoans: number;
  pendingReservations: number;
}

interface RecentActivity {
  id: string;
  type: string;
  description: string;
  timestamp: string;
  user?: string;
}

const Admin: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Aqui você implementaria as chamadas para buscar dados do dashboard
      // const statsResponse = await api.get('/api/admin/stats');
      // const activityResponse = await api.get('/api/admin/activity');
      
      // Dados mockados para demonstração
      setStats({
        totalBooks: 8,
        totalUsers: 2,
        activeLoans: 0,
        pendingReservations: 0,
      });

      setRecentActivity([
        {
          id: '1',
          type: 'user_registration',
          description: 'Novo usuário registrado: João Silva',
          timestamp: new Date().toISOString(),
          user: 'joao@email.com'
        },
        {
          id: '2',
          type: 'book_added',
          description: 'Livro adicionado ao catálogo: "O Senhor dos Anéis"',
          timestamp: new Date(Date.now() - 86400000).toISOString(),
        }
      ]);
    } catch (error) {
      toast.error('Erro ao carregar dados do dashboard');
    } finally {
      setLoading(false);
    }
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
        <h1 className="text-3xl font-bold text-gray-900">Painel de Administração</h1>
        <div className="flex space-x-2">
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Adicionar Livro</span>
          </button>
        </div>
      </div>

      {/* Estatísticas */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total de Livros</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalBooks}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Usuários Registrados</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Library className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Empréstimos Ativos</p>
                <p className="text-2xl font-bold text-gray-900">{stats.activeLoans}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Reservas Pendentes</p>
                <p className="text-2xl font-bold text-gray-900">{stats.pendingReservations}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ações Rápidas */}
        <div className="lg:col-span-1">
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Ações Rápidas
            </h2>
            <div className="space-y-3">
              <button className="w-full btn-primary text-sm flex items-center justify-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>Adicionar Livro</span>
              </button>
              <button className="w-full btn-secondary text-sm flex items-center justify-center space-x-2">
                <Users className="h-4 w-4" />
                <span>Gerenciar Usuários</span>
              </button>
              <button className="w-full btn-secondary text-sm flex items-center justify-center space-x-2">
                <Library className="h-4 w-4" />
                <span>Ver Empréstimos</span>
              </button>
              <button className="w-full btn-secondary text-sm flex items-center justify-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>Ver Reservas</span>
              </button>
              <button className="w-full btn-secondary text-sm flex items-center justify-center space-x-2">
                <BarChart3 className="h-4 w-4" />
                <span>Relatórios</span>
              </button>
            </div>
          </div>

          {/* Sistema de Notificações */}
          <div className="card mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Notificações do Sistema
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-800 text-sm">
                  <strong>Sistema:</strong> Todos os serviços estão funcionando normalmente.
                </p>
              </div>
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-800 text-sm">
                  <strong>Backup:</strong> Último backup realizado com sucesso.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Atividade Recente */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                Atividade Recente
              </h2>
              <button className="btn-secondary text-sm flex items-center space-x-2">
                <Filter className="h-4 w-4" />
                <span>Filtrar</span>
              </button>
            </div>
            
            {recentActivity.length === 0 ? (
              <div className="text-center py-8">
                <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-500">Nenhuma atividade recente</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.description}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(activity.timestamp).toLocaleString('pt-BR')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Gráficos e Relatórios */}
          <div className="card mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Relatórios Rápidos
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Livros Mais Populares</h4>
                <div className="space-y-2 text-sm text-blue-800">
                  <p>1. O Senhor dos Anéis - 5 empréstimos</p>
                  <p>2. Harry Potter - 3 empréstimos</p>
                  <p>3. O Hobbit - 2 empréstimos</p>
                </div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-medium text-green-900 mb-2">Usuários Mais Ativos</h4>
                <div className="space-y-2 text-sm text-green-800">
                  <p>1. João Silva - 3 empréstimos</p>
                  <p>2. Maria Santos - 2 empréstimos</p>
                  <p>3. Pedro Costa - 1 empréstimo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Configurações do Sistema */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Configurações do Sistema
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Empréstimos</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Prazo padrão: 14 dias</p>
              <p>• Multa por atraso: R$ 1,00/dia</p>
              <p>• Limite por usuário: 3 livros</p>
            </div>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Reservas</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Prazo de retirada: 24 horas</p>
              <p>• Limite por usuário: 2 reservas</p>
              <p>• Renovação automática: Desabilitada</p>
            </div>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Notificações</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Email de vencimento: 2 dias antes</p>
              <p>• Notificação de reserva: Imediata</p>
              <p>• Relatórios automáticos: Semanal</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
