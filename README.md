# 📚 Biblioteca Online - Sistema Completo

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-purple.svg)](https://www.prisma.io/)
[![SQLite](https://img.shields.io/badge/SQLite-Database-lightgrey.svg)](https://www.sqlite.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 🎯 Sobre o Projeto

Sistema completo de **Biblioteca Online** desenvolvido com **Node.js**, **TypeScript** e **Prisma ORM**. Uma aplicação moderna e robusta para gerenciamento de bibliotecas, incluindo controle de livros, empréstimos, reservas e usuários.

### ✨ Características Principais

- 🔐 **Autenticação JWT** com controle de acesso por roles
- 📚 **Gestão completa de livros** com busca avançada
- 📖 **Sistema de empréstimos** com cálculo automático de multas
- ⏰ **Sistema de reservas** com fila de espera inteligente
- 📊 **Dashboard interativo** com estatísticas em tempo real
- 🎨 **Interface moderna** e responsiva
- 🔍 **Busca avançada** por título, autor e ISBN
- 📱 **Design responsivo** para mobile e desktop
- 🧪 **Testes automatizados** com Jest e Supertest
- 📖 **Documentação completa** da API com Swagger

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **TypeScript** - Linguagem de programação
- **Express.js** - Framework web
- **Prisma ORM** - ORM para banco de dados
- **SQLite** - Banco de dados
- **JWT** - Autenticação
- **bcryptjs** - Hash de senhas
- **Zod** - Validação de dados
- **Swagger** - Documentação da API
- **Jest** - Framework de testes
- **Winston** - Logging

### Frontend
- **HTML5** - Estrutura
- **CSS3** - Estilização moderna
- **JavaScript** - Interatividade
- **FontAwesome** - Ícones
- **Design Responsivo** - Mobile-first

## 📋 Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Git

## 🛠️ Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/biblioteca-online.git
cd biblioteca-online
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env
```

4. **Configure o banco de dados**
```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

5. **Inicie o servidor de desenvolvimento**
```bash
npm run dev
```

6. **Em outro terminal, inicie o servidor frontend**
```bash
python -m http.server 3001
```

## 🌐 URLs de Acesso

- **🎯 Sistema Principal**: http://localhost:3001/biblioteca.html
- **🧪 Teste do Sistema**: http://localhost:3001/teste_sistema.html
- **🔧 Backend API**: http://localhost:3000
- **📖 Documentação**: http://localhost:3000/api-docs
- **🏥 Health Check**: http://localhost:3000/health

## 👥 Usuários de Teste

- **Administrador**: admin@biblioteca.com / admin123
- **Membro**: member@biblioteca.com / member123

## 📁 Estrutura do Projeto

```
biblioteca-online/
├── src/
│   ├── config/           # Configurações (Prisma, Logger, Env)
│   ├── modules/          # Módulos da aplicação
│   │   ├── auth/         # Autenticação
│   │   ├── books/        # Gestão de livros
│   │   ├── loans/        # Sistema de empréstimos
│   │   ├── reservations/ # Sistema de reservas
│   │   └── users/        # Gestão de usuários
│   ├── shared/           # Código compartilhado
│   │   ├── errors/       # Classes de erro
│   │   ├── middlewares/  # Middlewares
│   │   ├── types/        # Tipos TypeScript
│   │   └── utils/        # Utilitários
│   └── server.ts         # Servidor principal
├── prisma/
│   └── schema.prisma     # Schema do banco de dados
├── biblioteca.html       # Interface principal
├── teste_sistema.html    # Página de testes
└── README.md
```

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento
npm run build        # Compila o projeto
npm run start        # Inicia servidor de produção

# Banco de dados
npm run db:generate  # Gera cliente Prisma
npm run db:migrate   # Executa migrações
npm run db:seed      # Popula banco com dados de teste
npm run db:studio    # Abre Prisma Studio

# Testes
npm test             # Executa testes
npm run test:watch   # Executa testes em modo watch

# Qualidade de código
npm run lint         # Executa ESLint
npm run format       # Formata código com Prettier
```

## 📚 Funcionalidades

### 🔐 Autenticação
- Registro de usuários
- Login com JWT
- Controle de acesso por roles (ADMIN/MEMBER)
- Perfil do usuário

### 📚 Gestão de Livros
- CRUD completo de livros
- Busca avançada por título, autor, ISBN
- Integração com Google Books API
- Controle de estoque automático
- Paginação

### 📖 Sistema de Empréstimos
- Criação de empréstimos
- Devolução com cálculo de multas
- Renovação de empréstimos
- Histórico completo
- Verificação de disponibilidade

### ⏰ Sistema de Reservas
- Fila de espera automática
- Notificações de disponibilidade
- Expiração automática
- Cancelamento de reservas
- Posicionamento na fila

### 📊 Dashboard
- Estatísticas em tempo real
- Métricas visuais
- Livros em destaque
- Resumo de atividades

## 🧪 Testes

O projeto inclui testes automatizados para garantir a qualidade:

```bash
npm test                    # Executa todos os testes
npm run test:coverage       # Executa testes com cobertura
```

### Testes Incluídos
- ✅ Testes de autenticação
- ✅ Testes de livros
- ✅ Testes de empréstimos
- ✅ Testes de reservas
- ✅ Testes de validação

## 📖 API Documentation

A documentação completa da API está disponível em:
**http://localhost:3000/api-docs**

### Endpoints Principais

#### Autenticação
- `POST /api/auth/register` - Registro de usuário
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Perfil do usuário

#### Livros
- `GET /api/books` - Listar livros
- `GET /api/books/:id` - Buscar livro por ID
- `POST /api/books` - Criar livro
- `PATCH /api/books/:id/stock` - Atualizar estoque

#### Empréstimos
- `GET /api/loans` - Listar empréstimos do usuário
- `POST /api/loans` - Criar empréstimo
- `PATCH /api/loans/:id/return` - Devolver livro
- `POST /api/loans/:id/renew` - Renovar empréstimo

#### Reservas
- `GET /api/reservations/my` - Listar reservas do usuário
- `POST /api/reservations` - Criar reserva
- `DELETE /api/reservations/:id` - Cancelar reserva

## 🎨 Interface

A interface foi desenvolvida com foco na **experiência do usuário**:

- **Design moderno** com gradientes e animações
- **Layout responsivo** para todos os dispositivos
- **Navegação intuitiva** com menu lateral
- **Notificações em tempo real** com toast messages
- **Cards interativos** com hover effects
- **Cores harmoniosas** e tipografia profissional

## 🔒 Segurança

- **JWT** para autenticação segura
- **bcrypt** para hash de senhas
- **Validação Zod** em todos os endpoints
- **Middleware de autorização** por roles
- **Rate limiting** para proteção contra ataques
- **CORS** configurado adequadamente
- **Helmet** para headers de segurança

## 📈 Métricas do Projeto

- **Linhas de código**: ~5.000+
- **Arquivos**: ~80+
- **Funcionalidades**: 25+
- **Endpoints API**: 20+
- **Testes**: 15+
- **Páginas**: 6

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Seu Nome**
- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [Seu LinkedIn](https://linkedin.com/in/seu-perfil)

## 🙏 Agradecimentos

- [Prisma](https://www.prisma.io/) - ORM incrível
- [Express.js](https://expressjs.com/) - Framework web
- [FontAwesome](https://fontawesome.com/) - Ícones
- [Google Books API](https://developers.google.com/books) - Dados de livros

## 📞 Suporte

Se você encontrar algum problema ou tiver dúvidas, por favor:

1. Verifique a [documentação](http://localhost:3000/api-docs)
2. Execute os [testes](http://localhost:3001/teste_sistema.html)
3. Abra uma [issue](https://github.com/seu-usuario/biblioteca-online/issues)

---

⭐ **Se este projeto te ajudou, considere dar uma estrela no repositório!**
