// Biblioteca Online - Módulo de Estado
// Arquivo: public/state.js

// Classe para gerenciar o estado global da aplicação
export class State {
  constructor() {
    this.authToken = null;
    this.currentUser = null;
    this.books = [];
    this.loans = [];
    this.reservations = [];
    this.currentPage = 1;
    this.searchQuery = '';
    
    this.loadFromStorage();
  }

  // ===== AUTENTICAÇÃO =====
  
  setAuthToken(token) {
    this.authToken = token;
    localStorage.setItem('authToken', token);
  }

  getAuthToken() {
    return this.authToken;
  }

  clearAuth() {
    this.authToken = null;
    this.currentUser = null;
    localStorage.removeItem('authToken');
  }

  isAuthenticated() {
    return !!this.authToken;
  }

  setCurrentUser(user) {
    this.currentUser = user;
  }

  getCurrentUser() {
    return this.currentUser;
  }

  getUserRole() {
    return this.currentUser?.role || 'MEMBER';
  }

  isAdmin() {
    return this.getUserRole() === 'ADMIN';
  }

  // ===== LIVROS =====
  
  setBooks(books) {
    this.books = books;
  }

  getBooks() {
    return this.books;
  }

  addBook(book) {
    this.books.unshift(book);
  }

  updateBook(id, updatedBook) {
    const index = this.books.findIndex(book => book.id === id);
    if (index !== -1) {
      this.books[index] = { ...this.books[index], ...updatedBook };
    }
  }

  removeBook(id) {
    this.books = this.books.filter(book => book.id !== id);
  }

  getBookById(id) {
    return this.books.find(book => book.id === id);
  }

  // ===== EMPRÉSTIMOS =====
  
  setLoans(loans) {
    this.loans = loans;
  }

  getLoans() {
    return this.loans;
  }

  addLoan(loan) {
    this.loans.unshift(loan);
  }

  updateLoan(id, updatedLoan) {
    const index = this.loans.findIndex(loan => loan.id === id);
    if (index !== -1) {
      this.loans[index] = { ...this.loans[index], ...updatedLoan };
    }
  }

  removeLoan(id) {
    this.loans = this.loans.filter(loan => loan.id !== id);
  }

  getActiveLoans() {
    return this.loans.filter(loan => !loan.returnDate);
  }

  getOverdueLoans() {
    return this.loans.filter(loan => !loan.returnDate && new Date(loan.dueDate) < new Date());
  }

  // ===== RESERVAS =====
  
  setReservations(reservations) {
    this.reservations = reservations;
  }

  getReservations() {
    return this.reservations;
  }

  addReservation(reservation) {
    this.reservations.unshift(reservation);
  }

  updateReservation(id, updatedReservation) {
    const index = this.reservations.findIndex(reservation => reservation.id === id);
    if (index !== -1) {
      this.reservations[index] = { ...this.reservations[index], ...updatedReservation };
    }
  }

  removeReservation(id) {
    this.reservations = this.reservations.filter(reservation => reservation.id !== id);
  }

  getPendingReservations() {
    return this.reservations.filter(reservation => reservation.status === 'PENDING');
  }

  // ===== PAGINAÇÃO E BUSCA =====
  
  setCurrentPage(page) {
    this.currentPage = page;
  }

  getCurrentPage() {
    return this.currentPage;
  }

  setSearchQuery(query) {
    this.searchQuery = query;
  }

  getSearchQuery() {
    return this.searchQuery;
  }

  // ===== MÉTRICAS =====
  
  getMetrics() {
    return {
      totalBooks: this.books.length,
      availableBooks: this.books.filter(book => book.copiesAvailable > 0).length,
      totalLoans: this.loans.length,
      activeLoans: this.getActiveLoans().length,
      overdueLoans: this.getOverdueLoans().length,
      pendingReservations: this.getPendingReservations().length
    };
  }

  // ===== PERSISTÊNCIA =====
  
  saveToStorage() {
    try {
      const stateData = {
        currentUser: this.currentUser,
        currentPage: this.currentPage,
        searchQuery: this.searchQuery
      };
      localStorage.setItem('bibliotecaState', JSON.stringify(stateData));
    } catch (error) {
      console.error('Erro ao salvar estado:', error);
    }
  }

  loadFromStorage() {
    try {
      const stateData = localStorage.getItem('bibliotecaState');
      if (stateData) {
        const parsed = JSON.parse(stateData);
        this.currentUser = parsed.currentUser || null;
        this.currentPage = parsed.currentPage || 1;
        this.searchQuery = parsed.searchQuery || '';
      }
    } catch (error) {
      console.error('Erro ao carregar estado:', error);
    }
  }

  clearStorage() {
    try {
      localStorage.removeItem('bibliotecaState');
    } catch (error) {
      console.error('Erro ao limpar estado:', error);
    }
  }

  // ===== UTILITÁRIOS =====
  
  // Verificar se um livro está disponível
  isBookAvailable(bookId) {
    const book = this.getBookById(bookId);
    return book && book.copiesAvailable > 0;
  }

  // Verificar se um usuário já tem um livro emprestado
  hasBookLoaned(bookId) {
    return this.loans.some(loan => 
      loan.bookId === bookId && !loan.returnDate
    );
  }

  // Verificar se um usuário já tem uma reserva ativa
  hasBookReserved(bookId) {
    return this.reservations.some(reservation => 
      reservation.bookId === bookId && reservation.status === 'PENDING'
    );
  }

  // Obter estatísticas de um usuário específico
  getUserStats(userId) {
    const userLoans = this.loans.filter(loan => loan.userId === userId);
    const userReservations = this.reservations.filter(reservation => reservation.userId === userId);
    
    return {
      totalLoans: userLoans.length,
      activeLoans: userLoans.filter(loan => !loan.returnDate).length,
      overdueLoans: userLoans.filter(loan => !loan.returnDate && new Date(loan.dueDate) < new Date()).length,
      totalReservations: userReservations.length,
      pendingReservations: userReservations.filter(r => r.status === 'PENDING').length
    };
  }

  // Limpar todos os dados (útil para logout)
  clearAll() {
    this.books = [];
    this.loans = [];
    this.reservations = [];
    this.currentPage = 1;
    this.searchQuery = '';
    this.clearStorage();
  }

  // Exportar estado para debug
  exportState() {
    return {
      authToken: this.authToken ? '***' : null,
      currentUser: this.currentUser,
      booksCount: this.books.length,
      loansCount: this.loans.length,
      reservationsCount: this.reservations.length,
      currentPage: this.currentPage,
      searchQuery: this.searchQuery,
      metrics: this.getMetrics()
    };
  }

  // Importar estado (útil para testes)
  importState(stateData) {
    if (stateData.books) this.books = stateData.books;
    if (stateData.loans) this.loans = stateData.loans;
    if (stateData.reservations) this.reservations = stateData.reservations;
    if (stateData.currentPage) this.currentPage = stateData.currentPage;
    if (stateData.searchQuery) this.searchQuery = stateData.searchQuery;
  }
}
