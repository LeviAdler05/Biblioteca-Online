# 📚 Biblioteca Online - Frontend Refatorado

## 🚀 Visão Geral

Este é o frontend refatorado da Biblioteca Online, desenvolvido com JavaScript moderno (ES6+) e organizado em módulos para melhor manutenibilidade e escalabilidade.

## ✨ Funcionalidades Implementadas

### 🎯 Dashboard Unificado
- **Cards de Estatísticas**: Total de Livros, Livros Disponíveis, Empréstimos Ativos, Empréstimos Atrasados, Reservas Pendentes
- **Busca Integrada**: Barra de busca por título, autor ou ISBN
- **Livros em Destaque**: Exibição dos últimos livros adicionados
- **Métricas em Tempo Real**: Consome `/api/books/metrics` ou calcula com dados existentes

### 🔐 Sistema de Autenticação
- **Login/Registro**: Formulários com validação
- **Controle de Acesso**: Baseado em roles (ADMIN/MEMBER)
- **JWT Token**: Armazenado no localStorage com expiração automática
- **Redirecionamento**: Tratamento de erros 401/403

### 📚 Gestão de Livros
- **CRUD Completo** (ADMIN):
  - ✅ Criar livro: `POST /api/books`
  - ✅ Editar livro: `PATCH /api/books/:id`
  - ✅ Atualizar estoque: `PATCH /api/books/:id/stock`
  - ✅ Excluir livro: `DELETE /api/books/:id`
- **Busca Avançada**: Integração com Google Books API
- **Paginação**: Navegação entre páginas de resultados
- **Filtros**: Por disponibilidade, status, etc.

### 🔍 Busca Inteligente
- **API Local**: Primeiro tenta buscar na base local
- **Google Books**: Fallback para busca externa
- **Resultados Mistas**: Exibe livros locais + resultados do Google
- **Links de Compra**: Botões quando disponíveis (`saleInfo.buyLink`)

### 👥 Gestão de Usuários
- **Perfil**: Visualização e edição de dados pessoais
- **Empréstimos**: Histórico e ações (renovar, devolver)
- **Reservas**: Sistema de fila com posição
- **Notificações**: Toasts de sucesso/erro/warning

## 🏗️ Arquitetura

### 📁 Estrutura de Arquivos
```
frontend/public/
├── app.js          # Aplicação principal
├── api.js          # Módulo de comunicação HTTP
├── ui.js           # Módulo de interface
└── state.js        # Módulo de estado global
```

### 🔧 Módulos

#### `app.js` - Aplicação Principal
- **Classe `BibliotecaApp`**: Orquestra todos os módulos
- **Event Listeners**: Configuração de interações
- **Navegação**: Gerenciamento de seções
- **Lógica de Negócio**: Coordenação entre API, UI e Estado

#### `api.js` - Comunicação HTTP
- **Classe `API`**: Centraliza todas as chamadas HTTP
- **Autenticação**: Headers JWT automáticos
- **Tratamento de Erros**: 401/403 com redirecionamento
- **Endpoints**: Todos os recursos da API

#### `ui.js` - Interface do Usuário
- **Classe `UI`**: Gerencia toda a interface
- **Renderização**: Cards, listas, modais
- **Modais**: Criação, edição, estoque
- **Notificações**: Sistema de toasts
- **Loading**: Estados de carregamento

#### `state.js` - Estado Global
- **Classe `State`**: Gerencia estado da aplicação
- **Autenticação**: Token e usuário atual
- **Cache Local**: Livros, empréstimos, reservas
- **Persistência**: localStorage para dados importantes

## 🚀 Como Usar

### 1. Preparação
```bash
# Certifique-se de que o backend está rodando
npm run dev  # Na pasta raiz do projeto

# O frontend roda como arquivo estático
# Abra biblioteca.html em um servidor web
```

### 2. Servidor Simples (Python)
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

### 3. Servidor Simples (Node.js)
```bash
# Instalar serve globalmente
npm install -g serve

# Rodar na pasta do projeto
serve -s . -p 8000
```

### 4. Acessar
```
http://localhost:8000/biblioteca.html
```

## 🔑 Funcionalidades por Role

### 👤 MEMBER (Usuário Padrão)
- ✅ Visualizar catálogo de livros
- ✅ Buscar livros (local + Google)
- ✅ Emprestar livros disponíveis
- ✅ Reservar livros indisponíveis
- ✅ Ver histórico de empréstimos
- ✅ Gerenciar reservas
- ✅ Editar perfil pessoal

### 👑 ADMIN (Administrador)
- ✅ Todas as funcionalidades de MEMBER
- ✅ Criar novos livros
- ✅ Editar informações de livros
- ✅ Gerenciar estoque
- ✅ Excluir livros
- ✅ Acesso completo ao sistema

## 🎨 Interface

### 🎯 Design System
- **Cores**: Paleta consistente com variáveis CSS
- **Tipografia**: Segoe UI para melhor legibilidade
- **Componentes**: Cards, botões, modais padronizados
- **Responsivo**: Mobile-first com breakpoints

### 🔄 Estados da Interface
- **Loading**: Spinners durante carregamento
- **Empty States**: Mensagens quando não há dados
- **Error States**: Tratamento de erros com feedback
- **Success States**: Confirmações de ações

### 📱 Responsividade
- **Mobile**: Layout adaptativo para telas pequenas
- **Tablet**: Grid responsivo para telas médias
- **Desktop**: Layout otimizado para telas grandes

## 🔧 Configuração

### 🌐 Variáveis de Ambiente
```javascript
// Em api.js
this.baseURL = 'http://localhost:3000/api'; // Backend URL
```

### 🔐 Autenticação
```javascript
// JWT Token é armazenado automaticamente
localStorage.setItem('authToken', token);

// Headers são incluídos automaticamente
headers: {
  'Authorization': `Bearer ${token}`
}
```

### 📊 Métricas
```javascript
// Endpoint de métricas (se disponível)
GET /api/books/metrics

// Fallback para cálculo local
// Se a rota não existir, calcula com dados existentes
```

## 🐛 Troubleshooting

### ❌ Erro de CORS
```bash
# Verificar se o backend está rodando
curl http://localhost:3000/health

# Verificar configuração CORS no backend
app.use(cors());
```

### ❌ Módulos não carregam
```bash
# Verificar se está usando servidor HTTP
# Não funciona com file:// protocol

# Usar servidor local
python -m http.server 8000
```

### ❌ API não responde
```bash
# Verificar URL do backend em api.js
# Verificar se o servidor está rodando
# Verificar logs do backend
```

## 🚀 Próximos Passos

### 🔮 Melhorias Futuras
- [ ] **PWA**: Service Worker para offline
- [ ] **Cache**: IndexedDB para dados locais
- [ ] **Notificações**: Push notifications
- [ ] **Temas**: Modo escuro/claro
- [ ] **Internacionalização**: Múltiplos idiomas
- [ ] **Acessibilidade**: ARIA labels, navegação por teclado

### 📈 Performance
- [ ] **Lazy Loading**: Carregamento sob demanda
- [ ] **Virtual Scrolling**: Para listas grandes
- [ ] **Debounce**: Otimização de busca
- [ ] **Service Worker**: Cache de recursos

## 📝 Contribuição

### 🔧 Desenvolvimento
1. **Fork** o repositório
2. **Crie** uma branch para sua feature
3. **Commit** suas mudanças
4. **Push** para a branch
5. **Abra** um Pull Request

### 📋 Padrões de Código
- **ES6+**: Use recursos modernos do JavaScript
- **Módulos**: Organize código em módulos
- **Comentários**: Documente funções complexas
- **Naming**: Use nomes descritivos

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🤝 Suporte

Para dúvidas ou problemas:
1. **Issues**: Abra uma issue no GitHub
2. **Documentação**: Consulte este README
3. **Backend**: Verifique a documentação da API

---

**Desenvolvido com ❤️ para a Biblioteca Online**
