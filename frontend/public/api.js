// Biblioteca Online - Módulo de API
// Arquivo: public/api.js

// Classe para gerenciar todas as chamadas HTTP para a API
export class API {
  constructor() {
    this.baseURL = 'http://localhost:3000/api';
    this.authToken = localStorage.getItem('authToken');
  }

  // Método genérico para fazer requisições HTTP
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.authToken && { 'Authorization': `Bearer ${this.authToken}` })
      },
      ...options
    };

    try {
      const response = await fetch(url, config);
      
      // Se for 401/403, limpar token e redirecionar
      if (response.status === 401 || response.status === 403) {
        this.handleAuthError();
        throw new Error('Sessão expirada. Faça login novamente.');
      }

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || `Erro ${response.status}: ${response.statusText}`);
      }

      return data;
    } catch (error) {
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Erro de conexão. Verifique se o servidor está rodando.');
      }
      throw error;
    }
  }

  // Tratar erros de autenticação
  handleAuthError() {
    localStorage.removeItem('authToken');
    this.authToken = null;
    window.location.reload();
  }

  // Atualizar token de autenticação
  setAuthToken(token) {
    this.authToken = token;
    localStorage.setItem('authToken', token);
  }

  // Limpar token
  clearAuthToken() {
    this.authToken = null;
    localStorage.removeItem('authToken');
  }

  // ===== AUTENTICAÇÃO =====
  
  async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
  }

  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  }

  async getProfile() {
    return this.request('/auth/me');
  }

  // ===== LIVROS =====
  
  async getBooks(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/books?${queryString}` : '/books';
    return this.request(endpoint);
  }

  async getBookById(id) {
    return this.request(`/books/${id}`);
  }

  async createBook(bookData) {
    return this.request('/books', {
      method: 'POST',
      body: JSON.stringify(bookData)
    });
  }

  async updateBook(id, bookData) {
    return this.request(`/books/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(bookData)
    });
  }

  async updateBookStock(id, stockData) {
    return this.request(`/books/${id}/stock`, {
      method: 'PATCH',
      body: JSON.stringify(stockData)
    });
  }

  async deleteBook(id) {
    return this.request(`/books/${id}`, {
      method: 'DELETE'
    });
  }

  async searchGoogleBooks(query) {
    return this.request(`/books/search/google?q=${encodeURIComponent(query)}`);
  }

  // ===== MÉTRICAS =====
  
  async getMetrics() {
    return this.request('/books/metrics');
  }

  // ===== EMPRÉSTIMOS =====
  
  async getLoans() {
    return this.request('/loans');
  }

  async createLoan(loanData) {
    return this.request('/loans', {
      method: 'POST',
      body: JSON.stringify(loanData)
    });
  }

  async returnLoan(id) {
    return this.request(`/loans/${id}/return`, {
      method: 'PATCH'
    });
  }

  async renewLoan(id) {
    return this.request(`/loans/${id}/renew`, {
      method: 'POST'
    });
  }

  // ===== RESERVAS =====
  
  async getReservations() {
    return this.request('/reservations/my');
  }

  async createReservation(reservationData) {
    return this.request('/reservations', {
      method: 'POST',
      body: JSON.stringify(reservationData)
    });
  }

  async cancelReservation(id) {
    return this.request(`/reservations/${id}`, {
      method: 'DELETE'
    });
  }

  // ===== USUÁRIOS =====
  
  async updateProfile(userData) {
    return this.request('/users/me', {
      method: 'PATCH',
      body: JSON.stringify(userData)
    });
  }

  // ===== UTILITÁRIOS =====
  
  // Verificar se o servidor está online
  async healthCheck() {
    try {
      const response = await fetch(`${this.baseURL.replace('/api', '')}/health`);
      return response.ok;
    } catch {
      return false;
    }
  }

  // Testar conexão com a API
  async testConnection() {
    try {
      await this.request('/books?limit=1');
      return true;
    } catch {
      return false;
    }
  }
}
