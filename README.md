# 📚 Biblioteca Online - Sistema Completo

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5.0+-purple.svg)](https://www.prisma.io/)
[![Express](https://img.shields.io/badge/Express-4.18+-black.svg)](https://expressjs.com/)

> **Sistema completo de gerenciamento de biblioteca online com backend Node.js/TypeScript e frontend JavaScript modular**

## 🎯 **Visão Geral**

A **Biblioteca Online** é um sistema completo para gerenciamento de bibliotecas digitais, desenvolvido com tecnologias modernas e arquitetura escalável. O sistema permite gerenciar livros, empréstimos, reservas e usuários com diferentes níveis de acesso (ADMIN e MEMBER).

### ✨ **Características Principais**

- 🔐 **Sistema de Autenticação JWT** com controle de roles
- 📖 **Gerenciamento de Livros** (CRUD completo)
- 🌐 **Integração com Google Books API** para busca online
- 📊 **Dashboard com Métricas** em tempo real
- 📱 **Interface Responsiva** e moderna
- 🚀 **Arquitetura Modular** no frontend
- 🗄️ **Banco de Dados SQLite** com Prisma ORM
- 📝 **Validação de Dados** e tratamento de erros
- 🔍 **Sistema de Busca Avançado** (local + online)

## 🏗️ **Arquitetura do Sistema**

### **Backend (Node.js + TypeScript)**
```
src/
├── modules/           # Módulos da aplicação
│   ├── auth/         # Autenticação e autorização
│   ├── books/        # Gerenciamento de livros
│   ├── loans/        # Sistema de empréstimos
│   ├── reservations/ # Sistema de reservas
│   └── users/        # Gerenciamento de usuários
├── shared/           # Código compartilhado
│   ├── middlewares/  # Middlewares Express
│   ├── errors/       # Tratamento de erros
│   ├── types/        # Tipos TypeScript
│   └── utils/        # Utilitários
└── config/           # Configurações
    ├── prisma.ts     # Configuração do banco
    ├── env.ts        # Variáveis de ambiente
    └── logger.ts     # Sistema de logs
```

### **Frontend (JavaScript Modular)**
```
frontend/
├── public/
│   ├── app.js        # Aplicação principal
│   ├── api.js        # Comunicação com backend
│   ├── ui.js         # Interface do usuário
│   └── state.js      # Gerenciamento de estado
├── biblioteca.html   # Página principal
└── README.md         # Documentação do frontend
```

## 🚀 **Como Executar**

### **Pré-requisitos**
- Node.js 18+ 
- npm ou yarn
- Git

### **1. Clone o Repositório**
```bash
git clone https://github.com/seu-usuario/biblioteca-online.git
cd biblioteca-online
```

### **2. Instale as Dependências**
```bash
npm install
```

### **3. Configure o Banco de Dados**
```bash
# Gera o cliente Prisma
npx prisma generate

# Executa as migrações
npx prisma migrate dev

# (Opcional) Popula o banco com dados de teste
npm run db:seed
```

### **4. Configure as Variáveis de Ambiente**
Crie um arquivo `.env` na raiz do projeto:
```env
# JWT
JWT_SECRET=sua-chave-secreta-super-segura-aqui
JWT_EXPIRES_IN=24h

# Banco de Dados
DATABASE_URL="file:./dev.db"

# Servidor
PORT=3000
NODE_ENV=development
```

### **5. Inicie o Backend**
```bash
npm run dev
```

### **6. Inicie o Frontend**
Em outro terminal:
```bash
cd frontend
python -m http.server 8000
# ou
npx serve public
```

### **7. Acesse a Aplicação**
- **Frontend**: http://localhost:8000/biblioteca.html
- **Backend API**: http://localhost:3000
- **Documentação**: http://localhost:3000/api-docs
- **Health Check**: http://localhost:3000/health

## 🔑 **Credenciais de Teste**

### **Usuário Administrador**
- **Email**: `admin@biblioteca.com`
- **Senha**: `admin123`
- **Role**: `ADMIN`

### **Usuário Membro**
- **Email**: `member@biblioteca.com`
- **Senha**: `member123`
- **Role**: `MEMBER`

## 📖 **Funcionalidades**

### **👤 Sistema de Usuários**
- ✅ **Registro** de novos usuários
- ✅ **Login/Logout** com JWT
- ✅ **Controle de Acesso** baseado em roles
- ✅ **Perfil do usuário** editável

### **📚 Gerenciamento de Livros**
- ✅ **Criar** novos livros (ADMIN)
- ✅ **Editar** informações dos livros (ADMIN)
- ✅ **Atualizar** estoque (ADMIN)
- ✅ **Excluir** livros (ADMIN)
- ✅ **Buscar** livros por título, autor ou ISBN
- ✅ **Visualizar** detalhes completos dos livros

### **🌐 Livros Online (Google Books)**
- ✅ **Busca** em tempo real no Google Books
- ✅ **Exibição** de capas e informações detalhadas
- ✅ **Links de compra** quando disponíveis
- ✅ **Metadados** completos (páginas, editora, ano)

### **📋 Sistema de Empréstimos**
- ✅ **Emprestar** livros disponíveis
- ✅ **Renovar** empréstimos ativos
- ✅ **Devolver** livros emprestados
- ✅ **Histórico** de empréstimos
- ✅ **Controle** de datas de devolução

### **⏰ Sistema de Reservas**
- ✅ **Reservar** livros indisponíveis
- ✅ **Fila de espera** automática
- ✅ **Cancelar** reservas
- ✅ **Notificações** de disponibilidade

### **📊 Dashboard e Métricas**
- ✅ **Estatísticas** em tempo real
- ✅ **Total de livros** e disponibilidade
- ✅ **Empréstimos ativos** e atrasados
- ✅ **Reservas pendentes**

## 🛠️ **Tecnologias Utilizadas**

### **Backend**
- **Node.js** - Runtime JavaScript
- **TypeScript** - Linguagem tipada
- **Express.js** - Framework web
- **Prisma** - ORM moderno
- **SQLite** - Banco de dados
- **JWT** - Autenticação
- **bcryptjs** - Hash de senhas
- **cors** - Cross-origin requests

### **Frontend**
- **JavaScript ES6+** - Linguagem moderna
- **Módulos ES6** - Arquitetura modular
- **HTML5** - Estrutura semântica
- **CSS3** - Estilos responsivos
- **Font Awesome** - Ícones
- **Fetch API** - Requisições HTTP

### **Ferramentas de Desenvolvimento**
- **ts-node-dev** - Hot reload para TypeScript
- **ESLint** - Linting de código
- **Prettier** - Formatação de código
- **Jest** - Testes unitários

## 🔌 **API Endpoints**

### **Autenticação**
```
POST   /api/auth/register    # Registrar usuário
POST   /api/auth/login       # Fazer login
GET    /api/auth/me          # Obter perfil
PATCH  /api/auth/profile     # Atualizar perfil
```

### **Livros**
```
GET    /api/books            # Listar livros
GET    /api/books/:id        # Obter livro específico
POST   /api/books            # Criar livro (ADMIN)
PATCH  /api/books/:id        # Atualizar livro (ADMIN)
DELETE /api/books/:id        # Excluir livro (ADMIN)
PATCH  /api/books/:id/stock  # Atualizar estoque (ADMIN)
GET    /api/books/metrics    # Obter métricas
GET    /api/books/search/google # Buscar no Google Books
```

### **Empréstimos**
```
GET    /api/loans            # Listar empréstimos
POST   /api/loans            # Criar empréstimo
PATCH  /api/loans/:id/return # Devolver livro
PATCH  /api/loans/:id/renew  # Renovar empréstimo
```

### **Reservas**
```
GET    /api/reservations     # Listar reservas
POST   /api/reservations     # Criar reserva
DELETE /api/reservations/:id # Cancelar reserva
```

## 🎨 **Interface do Usuário**

### **Design Responsivo**
- **Mobile First** - Otimizado para dispositivos móveis
- **Grid System** - Layout flexível e adaptativo
- **Componentes Modulares** - Reutilizáveis e organizados

### **Seções Principais**
1. **📚 Livros Locais** - Catálogo da biblioteca
2. **🌐 Livros Online** - Busca no Google Books
3. **🤝 Empréstimos** - Gerenciamento de empréstimos
4. **⏰ Reservas** - Sistema de reservas
5. **👤 Perfil** - Informações do usuário

### **Componentes UI**
- **Cards de Livros** - Exibição organizada
- **Modais** - Formulários e confirmações
- **Notificações** - Feedback visual para o usuário
- **Loading States** - Indicadores de carregamento
- **Pagination** - Navegação entre páginas

## 🔒 **Segurança**

### **Autenticação**
- **JWT Tokens** com expiração configurável
- **Hash de senhas** com bcrypt
- **Middleware de autenticação** para rotas protegidas

### **Autorização**
- **Controle de roles** (ADMIN/MEMBER)
- **Middleware de autorização** para ações administrativas
- **Validação de dados** em todas as entradas

### **Validação**
- **Schemas de validação** com Joi
- **Sanitização** de dados de entrada
- **Tratamento de erros** centralizado

## 📱 **Responsividade**

### **Breakpoints**
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### **Adaptações**
- **Navegação** colapsível em mobile
- **Grid responsivo** para cards de livros
- **Modais** adaptados para telas pequenas
- **Formulários** otimizados para touch

## 🧪 **Testes**

### **Executar Testes**
```bash
# Testes unitários
npm test

# Testes com watch mode
npm run test:watch

# Cobertura de testes
npm run test:coverage
```

### **Estrutura de Testes**
```
src/__tests__/
├── auth.test.ts      # Testes de autenticação
├── books.test.ts     # Testes de livros
└── setup.ts          # Configuração dos testes
```

## 🚀 **Deploy**

### **Ambiente de Produção**
```bash
# Build do projeto
npm run build

# Iniciar em produção
npm start
```

### **Variáveis de Ambiente de Produção**
```env
NODE_ENV=production
PORT=3000
JWT_SECRET=chave-super-secreta-de-producao
DATABASE_URL=postgresql://user:pass@host:port/db
```

## 📈 **Performance**

### **Otimizações Implementadas**
- **Lazy Loading** de módulos JavaScript
- **Cache** de dados no frontend
- **Pagination** para grandes volumes de dados
- **Debounce** em campos de busca
- **Compressão** de respostas da API

### **Métricas de Performance**
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3s

## 🤝 **Contribuição**

### **Como Contribuir**
1. **Fork** o projeto
2. **Crie** uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra** um Pull Request

### **Padrões de Código**
- **ESLint** para linting
- **Prettier** para formatação
- **Conventional Commits** para mensagens
- **TypeScript** strict mode

## 📝 **Changelog**

### **v1.0.0** (2025-08-29)
- ✅ Sistema completo de biblioteca online
- ✅ Autenticação JWT com controle de roles
- ✅ CRUD completo de livros
- ✅ Integração com Google Books API
- ✅ Sistema de empréstimos e reservas
- ✅ Interface responsiva e moderna
- ✅ Arquitetura modular no frontend

## 📄 **Licença**

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 **Autor**

**Seu Nome**
- **GitHub**: [@seu-usuario](https://github.com/seu-usuario)
- **LinkedIn**: [Seu Nome](https://linkedin.com/in/seu-perfil)
- **Email**: seu-email@exemplo.com

## 🙏 **Agradecimentos**

- **Prisma** pela excelente ORM
- **Express.js** pelo framework robusto
- **Google Books API** pela integração
- **Comunidade open source** pelo suporte

## 📞 **Suporte**

Se você encontrar algum problema ou tiver dúvidas:

1. **Issues**: Abra uma issue no GitHub
2. **Discussions**: Use as discussions para perguntas
3. **Email**: Entre em contato diretamente

---

⭐ **Se este projeto te ajudou, considere dar uma estrela no GitHub!**
