// Biblioteca Online - Aplicação Principal
// Arquivo: public/app.js

import { API } from './api.js';
import { UI } from './ui.js';
import { State } from './state.js';

class BibliotecaApp {
  constructor() {
    console.log('🚀 Inicializando BibliotecaApp...');
    this.api = new API();
    this.ui = new UI();
    this.state = new State();
    
    this.currentSection = 'localBooks';
    console.log('✅ BibliotecaApp inicializada');
    this.init();
  }

  init() {
    console.log('🔧 Configurando event listeners...');
    this.setupEventListeners();
    console.log('🔐 Verificando autenticação...');
    this.checkAuth();
    console.log('📚 Carregando livros iniciais...');
    this.loadLocalBooks();
    console.log('✅ Inicialização concluída');
  }

  setupEventListeners() {
    // Navegação
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const section = e.target.closest('.nav-link').dataset.section;
        this.showSection(section);
      });
    });

    // Formulários
    document.getElementById('loginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleLogin();
    });

    document.getElementById('registerForm').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleRegister();
    });

    document.getElementById('newBookForm').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleCreateBook();
    });

    document.getElementById('editBookForm').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleEditBook();
    });

    document.getElementById('stockForm').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleUpdateStock();
    });

    // Busca local
    document.getElementById('localSearchInput').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.searchLocalBooks();
      }
    });

    // Busca online
    document.getElementById('onlineSearchInput').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.searchOnlineBooks();
      }
    });
  }

  showSection(sectionId) {
    // Atualizar navegação ativa
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');

    // Esconder todas as seções
    this.ui.hideAllSections();

    // Mostrar seção selecionada
    this.ui.showSection(sectionId);
    this.currentSection = sectionId;

    // Carregar dados da seção
    switch (sectionId) {
      case 'localBooks':
        this.loadLocalBooks();
        break;
      case 'onlineBooks':
        // Não carregar nada até o usuário buscar
        break;
      case 'loans':
        this.loadLoans();
        break;
      case 'reservations':
        this.loadReservations();
        break;
      case 'profile':
        this.loadProfile();
        break;
    }
  }

  async checkAuth() {
    const token = this.state.getAuthToken();
    if (token) {
      try {
        const response = await this.api.getProfile();
        this.state.setCurrentUser(response.data);
        this.ui.updateAuthUI(true, response.data);
        this.showAdminFeatures();
      } catch (error) {
        this.state.clearAuth();
        this.ui.updateAuthUI(false);
      }
    } else {
      this.ui.updateAuthUI(false);
    }
  }

  showAdminFeatures() {
    const newBookBtn = document.getElementById('newBookBtn');
    if (this.state.isAdmin() && newBookBtn) {
      newBookBtn.classList.remove('hidden');
    }
  }

  async handleLogin() {
    try {
      const formData = new FormData(document.getElementById('loginForm'));
      const credentials = {
        email: formData.get('email'),
        password: formData.get('password')
      };

      const response = await this.api.login(credentials);
      this.state.setAuthToken(response.data.token);
      this.api.setAuthToken(response.data.token);
      
      await this.checkAuth();
      this.ui.hideModal('loginModal');
      this.ui.showSuccess('Login realizado com sucesso!');
      
      // Limpar formulário
      document.getElementById('loginForm').reset();
      
      // Carregar dados iniciais
      this.loadLocalBooks();
    } catch (error) {
      this.ui.showError(error.message);
    }
  }

  async handleRegister() {
    try {
      const formData = new FormData(document.getElementById('registerForm'));
      const userData = {
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password')
      };

      await this.api.register(userData);
      this.ui.hideModal('registerModal');
      this.ui.showSuccess('Cadastro realizado com sucesso! Faça login para continuar.');
      
      // Limpar formulário
      document.getElementById('registerForm').reset();
    } catch (error) {
      this.ui.showError(error.message);
    }
  }

  async loadLocalBooks(page = 1) {
    try {
      this.ui.showLoading('localBooks');
      
      console.log('🔍 Carregando livros locais...');
      const response = await this.api.getBooks({ page, limit: 12 });
      console.log('📡 Resposta da API:', response);
      
      // Verificar se a resposta tem a estrutura esperada
      if (response.data && Array.isArray(response.data)) {
        console.log('✅ Estrutura: data é um array direto');
        this.state.setBooks(response.data);
        this.ui.renderBooks(response.data, null, this.state.getUserRole());
      } else if (response.data && response.data.books) {
        console.log('✅ Estrutura: data tem books e pagination');
        this.state.setBooks(response.data.books);
        this.ui.renderBooks(response.data.books, response.data.pagination, this.state.getUserRole());
      } else {
        console.log('⚠️ Estrutura inesperada, usando fallback');
        this.state.setBooks([]);
        this.ui.renderBooks([], null, this.state.getUserRole());
      }
      
      this.showAdminFeatures();
    } catch (error) {
      console.error('❌ Erro ao carregar livros:', error);
      this.ui.showError('Erro ao carregar livros: ' + error.message);
      this.ui.showMessage('localBooks', 'Erro ao carregar livros. Tente novamente.');
    }
  }

  async searchLocalBooks() {
    const query = document.getElementById('localSearchInput').value.trim();
    if (!query) {
      this.loadLocalBooks();
      return;
    }

    try {
      console.log('🔍 Buscando livros com query:', query);
      
      // Verificar se o elemento existe antes de mostrar loading
      const container = document.getElementById('localBooksGrid');
      if (!container) {
        console.error('❌ Container localBooksGrid não encontrado');
        return;
      }
      
      this.ui.showLoading('localBooks');
      
      const response = await this.api.getBooks({ search: query, limit: 12 });
      console.log('📡 Resposta da busca:', response);
      
      // Verificar se a resposta tem a estrutura esperada
      let books = [];
      let pagination = null;
      
      if (response && response.data) {
        if (Array.isArray(response.data)) {
          console.log('✅ Estrutura: data é um array direto');
          books = response.data;
        } else if (response.data.books && Array.isArray(response.data.books)) {
          console.log('✅ Estrutura: data tem books e pagination');
          books = response.data.books;
          pagination = response.data.pagination;
        } else {
          console.log('⚠️ Estrutura inesperada, usando fallback');
          books = [];
        }
      } else {
        console.log('⚠️ Resposta vazia ou inválida');
        books = [];
      }
      
      console.log('📚 Livros encontrados na busca:', books.length);
      
      // Atualizar estado e renderizar
      this.state.setBooks(books);
      this.ui.renderBooks(books, pagination, this.state.getUserRole());
      
    } catch (error) {
      console.error('❌ Erro na busca:', error);
      this.ui.showError('Erro na busca: ' + error.message);
      this.ui.showMessage('localBooks', 'Erro na busca. Tente novamente.');
    }
  }

  async searchOnlineBooks() {
    const query = document.getElementById('onlineSearchInput').value.trim();
    if (!query) {
      this.ui.showMessage('onlineBooks', 'Digite algo para buscar livros online.');
      return;
    }

    try {
      console.log('🔍 Buscando livros online com query:', query);
      this.ui.showLoading('onlineBooks');
      
      // Tentar buscar no Google Books primeiro
      let response;
      try {
        response = await this.api.searchGoogleBooks(query);
        console.log('📡 Resposta Google Books:', response);
        
        if (response && response.data && response.data.length > 0) {
          // Sucesso no Google Books
          this.ui.renderGoogleBooks(response.data);
          return;
        }
      } catch (googleError) {
        console.log('⚠️ Google Books falhou, tentando busca local:', googleError.message);
        
        // Mostrar mensagem informativa sobre o problema
        if (googleError.message.includes('API key') || googleError.message.includes('quota') || googleError.message.includes('403')) {
          this.ui.showMessage('onlineBooks', '⚠️ Google Books temporariamente indisponível. Buscando na biblioteca local...');
        }
      }
      
      // Fallback: buscar na biblioteca local
      console.log('🔄 Fallback: buscando na biblioteca local...');
      response = await this.api.getBooks({ search: query, limit: 12 });
      
      if (response && response.data && response.data.length > 0) {
        // Converter formato local para formato Google Books
        const localBooks = Array.isArray(response.data) ? response.data : response.data.books || [];
        const convertedBooks = localBooks.map(book => ({
          id: book.id,
          volumeInfo: {
            title: book.title,
            authors: book.authors ? [book.authors] : ['Autor desconhecido'],
            description: book.description || 'Descrição não disponível',
            imageLinks: {
              thumbnail: book.thumbnail || null
            },
            pageCount: null,
            publishedDate: null,
            publisher: null
          },
          saleInfo: {
            buyLink: null,
            infoLink: null
          }
        }));
        
        this.ui.renderGoogleBooks(convertedBooks);
        this.ui.showMessage('onlineBooks', `Encontrados ${convertedBooks.length} livros na biblioteca local.`);
      } else {
        this.ui.showMessage('onlineBooks', 'Nenhum livro encontrado online ou na biblioteca local.');
      }
      
    } catch (error) {
      console.error('❌ Erro na busca online:', error);
      this.ui.showError('Erro na busca online: ' + error.message);
      this.ui.showMessage('onlineBooks', 'Erro na busca online. Tente novamente.');
    }
  }

  async handleCreateBook() {
    try {
      const formData = new FormData(document.getElementById('newBookForm'));
      const bookData = {
        title: formData.get('title'),
        authors: formData.get('authors').split(',').map(a => a.trim()),
        description: formData.get('description'),
        isbn13: formData.get('isbn13'),
        thumbnail: formData.get('thumbnail'),
        copiesTotal: parseInt(formData.get('copiesTotal'))
      };

      // Validação
      const errors = this.ui.validateBookForm(bookData);
      if (!this.ui.showFormErrors(errors)) return;

      await this.api.createBook(bookData);
      this.ui.hideModal('newBookModal');
      this.ui.showSuccess('Livro criado com sucesso!');
      
      // Limpar formulário
      document.getElementById('newBookForm').reset();
      
      // Recarregar livros
      this.loadLocalBooks();
    } catch (error) {
      this.ui.showError(error.message);
    }
  }

  async handleEditBook() {
    try {
      const form = document.getElementById('editBookForm');
      const bookId = form.dataset.bookId;
      const formData = new FormData(form);
      
      const bookData = {
        title: formData.get('title'),
        authors: formData.get('authors').split(',').map(a => a.trim()),
        description: formData.get('description'),
        thumbnail: formData.get('thumbnail')
      };

      // Validação
      const errors = this.ui.validateBookForm(bookData);
      if (!this.ui.showFormErrors(errors)) return;

      await this.api.updateBook(bookId, bookData);
      this.ui.hideModal('editBookModal');
      this.ui.showSuccess('Livro atualizado com sucesso!');
      
      // Recarregar livros
      this.loadLocalBooks();
    } catch (error) {
      this.ui.showError(error.message);
    }
  }

  async handleUpdateStock() {
    try {
      const form = document.getElementById('stockForm');
      const bookId = form.dataset.bookId;
      const formData = new FormData(form);
      
      const stockData = {
        copiesTotal: parseInt(formData.get('copiesTotal'))
      };

      // Validação
      const errors = this.ui.validateBookForm(stockData);
      if (!this.ui.showFormErrors(errors)) return;

      await this.api.updateBookStock(bookId, stockData);
      this.ui.hideModal('stockModal');
      this.ui.showSuccess('Estoque atualizado com sucesso!');
      
      // Recarregar livros
      this.loadLocalBooks();
    } catch (error) {
      this.ui.showError(error.message);
    }
  }

  async deleteBook(bookId) {
    if (!confirm('Tem certeza que deseja excluir este livro?')) return;

    try {
      await this.api.deleteBook(bookId);
      this.ui.showSuccess('Livro excluído com sucesso!');
      this.loadLocalBooks();
    } catch (error) {
      this.ui.showError(error.message);
    }
  }

  async borrowBook(bookId) {
    try {
      await this.api.createLoan({ bookId });
      this.ui.showSuccess('Livro emprestado com sucesso!');
      this.loadLocalBooks();
      this.loadLoans();
    } catch (error) {
      this.ui.showError(error.message);
    }
  }

  async reserveBook(bookId) {
    try {
      await this.api.createReservation({ bookId });
      this.ui.showSuccess('Livro reservado com sucesso!');
      this.loadLocalBooks();
      this.loadReservations();
    } catch (error) {
      this.ui.showError(error.message);
    }
  }

  async loadLoans() {
    try {
      this.ui.showLoading('loans');
      const response = await this.api.getLoans();
      this.state.setLoans(response.data);
      this.ui.renderLoans(response.data);
    } catch (error) {
      this.ui.showError('Erro ao carregar empréstimos: ' + error.message);
    }
  }

  async loadReservations() {
    try {
      this.ui.showLoading('reservations');
      const response = await this.api.getReservations();
      this.state.setReservations(response.data);
      this.ui.renderReservations(response.data);
    } catch (error) {
      this.ui.showError('Erro ao carregar reservas: ' + error.message);
    }
  }

  async loadProfile() {
    try {
      this.ui.showLoading('profile');
      const user = this.state.getCurrentUser();
      if (user) {
        this.ui.renderProfile(user);
      }
    } catch (error) {
      this.ui.showError('Erro ao carregar perfil: ' + error.message);
    }
  }

  async returnLoan(loanId) {
    try {
      await this.api.returnLoan(loanId);
      this.ui.showSuccess('Livro devolvido com sucesso!');
      this.loadLoans();
      this.loadLocalBooks();
    } catch (error) {
      this.ui.showError(error.message);
    }
  }

  async renewLoan(loanId) {
    try {
      await this.api.renewLoan(loanId);
      this.ui.showSuccess('Empréstimo renovado com sucesso!');
      this.loadLoans();
    } catch (error) {
      this.ui.showError(error.message);
    }
  }

  async cancelReservation(reservationId) {
    try {
      await this.api.cancelReservation(reservationId);
      this.ui.showSuccess('Reserva cancelada com sucesso!');
      this.loadReservations();
      this.loadLocalBooks();
    } catch (error) {
      this.ui.showError(error.message);
    }
  }

  async updateProfile() {
    try {
      const name = document.getElementById('profileName').value;
      const userData = { name };

      await this.api.updateProfile(userData);
      this.state.setCurrentUser({ ...this.state.getCurrentUser(), ...userData });
      this.ui.showSuccess('Perfil atualizado com sucesso!');
      this.loadProfile();
    } catch (error) {
      this.ui.showError(error.message);
    }
  }

  logout() {
    this.state.clearAuth();
    this.api.clearAuthToken();
    this.ui.updateAuthUI(false);
    this.showSection('localBooks');
    this.ui.showSuccess('Logout realizado com sucesso!');
  }

  // Métodos para modais
  showLoginModal() {
    this.ui.showModal('loginModal');
  }

  showRegisterModal() {
    this.ui.showModal('registerModal');
  }

  showNewBookModal() {
    this.ui.showModal('newBookModal');
  }

  showEditBookModal(book) {
    this.ui.populateEditBookForm(book);
    this.ui.showModal('editBookModal');
  }

  showStockModal(book) {
    this.ui.populateStockForm(book);
    this.ui.showModal('stockModal');
  }

  hideModal(modalId) {
    this.ui.hideModal(modalId);
  }
}

// Inicializar aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
  console.log('📄 DOM carregado, inicializando aplicação...');
  try {
    window.bibliotecaApp = new BibliotecaApp();
    console.log('✅ Aplicação inicializada com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao inicializar aplicação:', error);
  }
});

// Exportar para uso global
export { BibliotecaApp };
