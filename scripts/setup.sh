#!/bin/bash

echo "🚀 Configurando Biblioteca Online API..."

# Verificar se o Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado. Por favor, instale o Node.js 18+"
    exit 1
fi

# Verificar se o PostgreSQL está rodando
if ! pg_isready -q; then
    echo "⚠️  PostgreSQL não está rodando. Iniciando com Docker..."
    docker-compose up -d postgres
    sleep 5
fi

# Instalar dependências
echo "📦 Instalando dependências..."
npm install

# Copiar arquivo de ambiente
if [ ! -f .env ]; then
    echo "⚙️  Configurando variáveis de ambiente..."
    cp env.example .env
    echo "✅ Arquivo .env criado. Configure as variáveis conforme necessário."
fi

# Gerar cliente Prisma
echo "🔧 Gerando cliente Prisma..."
npm run db:generate

# Executar migrações
echo "🗄️  Executando migrações do banco..."
npm run db:migrate

# Executar seed
echo "🌱 Populando banco com dados iniciais..."
npm run db:seed

echo "✅ Setup concluído!"
echo ""
echo "🎯 Para iniciar o servidor:"
echo "   npm run dev"
echo ""
echo "📖 Documentação: http://localhost:3000/api-docs"
echo "🏥 Health Check: http://localhost:3000/health"
echo ""
echo "👤 Usuários padrão:"
echo "   Admin: admin@biblioteca.com / admin123"
echo "   Member: member@biblioteca.com / member123"
