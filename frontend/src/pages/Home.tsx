import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BookOpen, Library, Calendar, Users, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: BookOpen,
      title: 'Catálogo Completo',
      description: 'Explore milhares de livros em nosso acervo digital',
      href: '/books',
    },
    {
      icon: Library,
      title: 'Empréstimos Fáceis',
      description: 'Empreste e devolva livros com apenas alguns cliques',
      href: user ? '/loans' : '/login',
    },
    {
      icon: Calendar,
      title: 'Sistema de Reservas',
      description: 'Reserve livros que estão emprestados',
      href: user ? '/reservations' : '/login',
    },
    {
      icon: Users,
      title: 'Perfil Personalizado',
      description: 'Acompanhe seu histórico de leitura',
      href: user ? '/profile' : '/login',
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
          Bem-vindo à{' '}
          <span className="text-primary-600">Biblioteca Online</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Descubra um mundo de conhecimento através dos nossos livros. 
          Empreste, leia e explore nosso vasto acervo digital.
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            to="/books"
            className="btn-primary text-lg px-8 py-3"
          >
            Explorar Livros
          </Link>
          {!user && (
            <Link
              to="/register"
              className="btn-secondary text-lg px-8 py-3"
            >
              Criar Conta
            </Link>
          )}
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link
              key={feature.title}
              to={feature.href}
              className="card hover:shadow-lg transition-shadow duration-200 group"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-primary-100 rounded-lg">
                  <Icon className="h-6 w-6 text-primary-600" />
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-primary-600 transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Stats Section */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Nossos Números
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600">8+</div>
            <div className="text-gray-600">Livros Disponíveis</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600">2</div>
            <div className="text-gray-600">Usuários Ativos</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600">24/7</div>
            <div className="text-gray-600">Disponível</div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      {!user && (
        <div className="bg-primary-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">
            Comece sua jornada de leitura hoje!
          </h2>
          <p className="text-primary-100 mb-6">
            Crie sua conta gratuita e tenha acesso a todo nosso acervo.
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/register"
              className="bg-white text-primary-600 font-medium py-2 px-6 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Criar Conta
            </Link>
            <Link
              to="/login"
              className="border border-white text-white font-medium py-2 px-6 rounded-lg hover:bg-white hover:text-primary-600 transition-colors"
            >
              Fazer Login
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
