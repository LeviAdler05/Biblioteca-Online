# Biblioteca Online - Frontend

Interface gráfica moderna para o sistema de biblioteca online.

## 🚀 Como Executar

### Pré-requisitos
- Node.js 16+ instalado
- Backend rodando na porta 3000

### Instalação e Execução

1. **Instalar dependências:**
```bash
npm install
```

2. **Executar em modo desenvolvimento:**
```bash
npm start
```

3. **Acessar a aplicação:**
- Abra http://localhost:3001 no navegador

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca JavaScript para interfaces
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework CSS utilitário
- **React Router** - Roteamento
- **React Hook Form** - Gerenciamento de formulários
- **Axios** - Cliente HTTP
- **Lucide React** - Ícones
- **React Hot Toast** - Notificações

## 📁 Estrutura do Projeto

```
src/
├── components/     # Componentes reutilizáveis
├── contexts/       # Contextos React (Auth)
├── pages/          # Páginas da aplicação
├── services/       # Serviços de API
└── index.css       # Estilos globais
```

## 🔐 Funcionalidades

- ✅ **Autenticação** - Login e registro
- ✅ **Catálogo de Livros** - Listagem e busca
- ✅ **Detalhes do Livro** - Informações completas
- ✅ **Empréstimos** - Gerenciamento de empréstimos
- ✅ **Reservas** - Sistema de reservas
- ✅ **Perfil do Usuário** - Dados pessoais
- ✅ **Painel Admin** - Administração (apenas ADMIN)

## 🎨 Design

- Interface moderna e responsiva
- Design system consistente
- Animações suaves
- Feedback visual para ações
- Acessibilidade básica

## 🔧 Scripts Disponíveis

- `npm start` - Executa em modo desenvolvimento
- `npm build` - Gera build de produção
- `npm test` - Executa testes
- `npm eject` - Ejetar configurações (irreversível)
