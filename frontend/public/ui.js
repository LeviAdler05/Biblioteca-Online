// Biblioteca Online - Módulo de UI
// Arquivo: public/ui.js

// Classe para gerenciar toda a interface do usuário
export class UI {
  constructor() {
    this.currentSection = 'localBooks';
    this.setupNotificationContainer();
  }

  // ===== GERENCIAMENTO DE SEÇÕES =====
  
  hideAllSections() {
    document.querySelectorAll('.section').forEach(section => {
      section.classList.add('hidden');
    });
  }

  showSection(sectionId) {
    this.currentSection = sectionId;
    const section = document.getElementById(sectionId);
    if (section) {
      section.classList.remove('hidden');
    }
  }

  // ===== LIVROS LOCAIS =====
  
  renderBooks(books, pagination, userRole) {
    const container = document.getElementById('localBooksGrid');
    if (!container) return;

    if (!books || books.length === 0) {
      container.innerHTML = '<p class="text-center text-gray-500">Nenhum livro encontrado</p>';
      return;
    }

    container.innerHTML = books.map(book => this.createBookCard(book, true, userRole)).join('');
    
    // Renderizar paginação se existir
    if (pagination) {
      this.renderPagination(pagination, 'localBooks');
    }
  }

  // ===== LIVROS ONLINE =====
  
  renderGoogleBooks(googleBooks) {
    const container = document.getElementById('onlineBooksGrid');
    if (!container) return;

    if (googleBooks.length === 0) {
      container.innerHTML = '<p class="text-center text-gray-500">Nenhum resultado encontrado no Google Books</p>';
      return;
    }

    container.innerHTML = googleBooks.map(book => this.createGoogleBookCard(book)).join('');
  }

  createGoogleBookCard(googleBook) {
    const volumeInfo = googleBook.volumeInfo;
    const saleInfo = googleBook.saleInfo;
    
    const title = volumeInfo.title || 'Título não disponível';
    const authors = volumeInfo.authors ? volumeInfo.authors.join(', ') : 'Autor não informado';
    const description = volumeInfo.description || 'Descrição não disponível';
    const thumbnail = volumeInfo.imageLinks?.thumbnail || volumeInfo.imageLinks?.smallThumbnail || '';
    
    const buyLink = saleInfo?.buyLink || volumeInfo?.infoLink || '';
    const price = saleInfo?.listPrice?.amount ? `R$ ${saleInfo.listPrice.amount}` : 'Preço não informado';
    const pageCount = volumeInfo.pageCount ? `${volumeInfo.pageCount} páginas` : '';
    const publishedDate = volumeInfo.publishedDate ? new Date(volumeInfo.publishedDate).getFullYear() : '';
    const publisher = volumeInfo.publisher || '';

    return `
      <div class="book-card">
        <div class="book-cover">
          ${thumbnail ? 
            `<img src="${thumbnail}" alt="${title}" style="width: 100%; height: 100%; object-fit: cover;">` :
            `<i class="fas fa-book"></i>`
          }
        </div>
        <div class="book-info">
          <h3 class="book-title">${title}</h3>
          <p class="book-author">${authors}</p>
          <p class="book-description">${this.truncateText(description, 120)}</p>
          <div class="book-status">
            <span class="status-badge status-available">Google Books</span>
            <span>${price}</span>
          </div>
          ${pageCount || publishedDate || publisher ? `
            <div style="font-size: 0.8rem; color: var(--secondary); margin-bottom: 1rem;">
              ${pageCount ? `<div>📖 ${pageCount}</div>` : ''}
              ${publishedDate ? `<div>📅 ${publishedDate}</div>` : ''}
              ${publisher ? `<div>🏢 ${publisher}</div>` : ''}
            </div>
          ` : ''}
          ${buyLink ? `
            <div class="book-actions">
              <a href="${buyLink}" target="_blank" class="btn btn-primary btn-sm">
                <i class="fas fa-shopping-cart"></i> Comprar
              </a>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  createBookCard(book, showActions = false, userRole = 'MEMBER') {
    const isAvailable = book.copiesAvailable > 0;
    const statusClass = isAvailable ? 'status-available' : 'status-unavailable';
    const statusText = isAvailable ? 'Disponível' : 'Indisponível';
    
    let actionsHTML = '';
    
    if (showActions) {
      if (userRole === 'ADMIN') {
        actionsHTML = `
          <div class="book-actions">
            <button class="btn btn-primary btn-sm" onclick="bibliotecaApp.showEditBookModal(${JSON.stringify(book).replace(/"/g, '&quot;')})">
              <i class="fas fa-edit"></i> Editar
            </button>
            <button class="btn btn-outline btn-sm" onclick="bibliotecaApp.showStockModal(${JSON.stringify(book).replace(/"/g, '&quot;')})">
              <i class="fas fa-boxes"></i> Estoque
            </button>
            <button class="btn btn-outline btn-sm" onclick="bibliotecaApp.deleteBook('${book.id}')" style="color: var(--danger); border-color: var(--danger);">
              <i class="fas fa-trash"></i> Excluir
            </button>
          </div>
        `;
      } else {
        actionsHTML = `
          <div class="book-actions">
            ${isAvailable ? 
              `<button class="btn btn-primary btn-sm" onclick="bibliotecaApp.borrowBook('${book.id}')">
                <i class="fas fa-handshake"></i> Emprestar
              </button>` :
              `<button class="btn btn-outline btn-sm" onclick="bibliotecaApp.reserveBook('${book.id}')">
                <i class="fas fa-clock"></i> Reservar
              </button>`
            }
          </div>
        `;
      }
    }

    return `
      <div class="book-card">
        <div class="book-cover">
          ${book.thumbnail ? 
            `<img src="${book.thumbnail}" alt="${book.title}" style="width: 100%; height: 100%; object-fit: cover;">` :
            `<i class="fas fa-book"></i>`
          }
        </div>
        <div class="book-info">
          <h3 class="book-title">${book.title}</h3>
          <p class="book-author">${book.authors}</p>
          ${book.description ? `<p class="book-description">${this.truncateText(book.description, 100)}</p>` : ''}
          <div class="book-status">
            <span class="status-badge ${statusClass}">${statusText}</span>
            <span>${book.copiesAvailable}/${book.copiesTotal} cópias</span>
          </div>
          ${actionsHTML}
        </div>
      </div>
    `;
  }

  renderPagination(pagination, sectionId) {
    const container = document.getElementById(`${sectionId}Grid`);
    if (!container || !pagination) return;

    const { page, totalPages } = pagination;
    
    if (totalPages <= 1) return;

    const paginationHTML = `
      <div class="pagination" style="grid-column: 1 / -1; display: flex; justify-content: center; gap: 1rem; margin-top: 2rem;">
        ${page > 1 ? `
          <button class="btn btn-outline" onclick="bibliotecaApp.loadLocalBooks(${page - 1})">
            <i class="fas fa-chevron-left"></i> Anterior
          </button>
        ` : ''}
        
        <span class="pagination-info" style="display: flex; align-items: center; padding: 0.5rem 1rem;">
          Página ${page} de ${totalPages}
        </span>
        
        ${page < totalPages ? `
          <button class="btn btn-outline" onclick="bibliotecaApp.loadLocalBooks(${page + 1})">
            Próxima <i class="fas fa-chevron-right"></i>
          </button>
        ` : ''}
      </div>
    `;

    container.insertAdjacentHTML('beforeend', paginationHTML);
  }

  // ===== EMPRÉSTIMOS =====
  
  renderLoans(loans) {
    const container = document.getElementById('loansContent');
    if (!container) return;

    if (loans.length === 0) {
      container.innerHTML = '<p class="text-center text-gray-500">Você não possui empréstimos ativos.</p>';
      return;
    }

    container.innerHTML = loans.map(loan => this.createLoanCard(loan)).join('');
  }

  createLoanCard(loan) {
    const isReturned = loan.returnDate;
    const isOverdue = !isReturned && new Date(loan.dueDate) < new Date();
    
    return `
      <div class="book-card">
        <div class="book-info">
          <h3 class="book-title">${loan.book.title}</h3>
          <p class="book-author">${loan.book.authors}</p>
          <div class="book-status">
            <span class="status-badge ${isReturned ? 'status-available' : isOverdue ? 'status-unavailable' : 'status-available'}">
              ${isReturned ? 'Devolvido' : isOverdue ? 'Atrasado' : 'Ativo'}
            </span>
          </div>
          <p>Emprestado em: ${new Date(loan.startDate).toLocaleDateString()}</p>
          <p>Devolução: ${new Date(loan.dueDate).toLocaleDateString()}</p>
          ${!isReturned && !isOverdue ? 
            `<button class="btn btn-primary btn-sm" onclick="bibliotecaApp.renewLoan('${loan.id}')">
              <i class="fas fa-sync"></i> Renovar
            </button>` : ''
          }
          ${!isReturned ? 
            `<button class="btn btn-outline btn-sm" onclick="bibliotecaApp.returnLoan('${loan.id}')">
              <i class="fas fa-undo"></i> Devolver
            </button>` : ''
          }
        </div>
      </div>
    `;
  }

  // ===== RESERVAS =====
  
  renderReservations(reservations) {
    const container = document.getElementById('reservationsContent');
    if (!container) return;

    if (reservations.length === 0) {
      container.innerHTML = '<p class="text-center text-gray-500">Você não possui reservas ativas.</p>';
      return;
    }

    container.innerHTML = reservations.map(reservation => this.createReservationCard(reservation)).join('');
  }

  createReservationCard(reservation) {
    return `
      <div class="book-card">
        <div class="book-info">
          <h3 class="book-title">${reservation.book.title}</h3>
          <p class="book-author">${reservation.book.authors}</p>
          <div class="book-status">
            <span class="status-badge ${reservation.status === 'PENDING' ? 'status-available' : 'status-unavailable'}">
              ${reservation.status}
            </span>
          </div>
          <p>Posição na fila: ${reservation.position}</p>
          <p>Reservado em: ${new Date(reservation.createdAt).toLocaleDateString()}</p>
          <button class="btn btn-outline btn-sm" onclick="bibliotecaApp.cancelReservation('${reservation.id}')">
            <i class="fas fa-times"></i> Cancelar
          </button>
        </div>
      </div>
    `;
  }

  // ===== PERFIL =====
  
  renderProfile(user) {
    const container = document.getElementById('profileContent');
    if (!container) return;

    container.innerHTML = `
      <div style="max-width: 400px; margin: 0 auto;">
        <div class="form-group">
          <label class="form-label">Nome</label>
          <input type="text" class="form-input" value="${user.name}" id="profileName">
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input type="email" class="form-input" value="${user.email}" readonly>
        </div>
        <div class="form-group">
          <label class="form-label">Tipo de Usuário</label>
          <input type="text" class="form-input" value="${user.role}" readonly>
        </div>
        <button class="btn btn-primary" onclick="bibliotecaApp.updateProfile()">
          <i class="fas fa-save"></i> Atualizar Perfil
        </button>
      </div>
    `;
  }

  // ===== AUTENTICAÇÃO =====
  
  updateAuthUI(isAuthenticated, user = null) {
    const authButtons = document.getElementById('authButtons');
    const userInfo = document.getElementById('userInfo');
    const userName = document.getElementById('userName');
    
    if (isAuthenticated && user) {
      if (authButtons) authButtons.classList.add('hidden');
      if (userInfo) userInfo.classList.remove('hidden');
      if (userName) userName.textContent = user.name;
    } else {
      if (authButtons) authButtons.classList.remove('hidden');
      if (userInfo) userInfo.classList.add('hidden');
    }
  }

  // ===== MODAIS =====
  
  showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('show');
    }
  }

  hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('show');
      modal.classList.add('hidden');
    }
  }

  populateEditBookForm(book) {
    const form = document.getElementById('editBookForm');
    if (!form) return;

    form.querySelector('[name="title"]').value = book.title;
    form.querySelector('[name="authors"]').value = book.authors;
    form.querySelector('[name="description"]').value = book.description || '';
    form.querySelector('[name="thumbnail"]').value = book.thumbnail || '';
    form.dataset.bookId = book.id;
  }

  populateStockForm(book) {
    const form = document.getElementById('stockForm');
    if (!form) return;

    form.querySelector('[name="copiesTotal"]').value = book.copiesTotal;
    form.dataset.bookId = book.id;
  }

  // ===== LOADING E MENSAGENS =====
  
  showLoading(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const loadingHTML = `
      <div class="loading" style="text-align: center; padding: 2rem; color: var(--secondary);">
        <i class="fas fa-spinner fa-spin fa-2x"></i>
        <p style="margin-top: 1rem;">Carregando...</p>
      </div>
    `;

    const contentContainer = section.querySelector('.books-grid, #localBooksGrid, #onlineBooksGrid, #loansContent, #reservationsContent, #profileContent');
    if (contentContainer) {
      contentContainer.innerHTML = loadingHTML;
    }
  }

  hideLoading(sectionId) {
    // O loading é substituído pelo conteúdo real, então não precisa de ação específica
  }

  showMessage(sectionId, message) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const contentContainer = section.querySelector('.books-grid, #localBooksGrid, #onlineBooksGrid, #loansContent, #reservationsContent, #profileContent');
    if (contentContainer) {
      contentContainer.innerHTML = `<p class="text-center text-gray-500">${message}</p>`;
    }
  }

  // ===== NOTIFICAÇÕES =====
  
  setupNotificationContainer() {
    if (!document.getElementById('notificationContainer')) {
      const container = document.createElement('div');
      container.id = 'notificationContainer';
      document.body.appendChild(container);
    }
  }

  showNotification(message, type = 'success', duration = 3000) {
    const container = document.getElementById('notificationContainer');
    if (!container) return;

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    container.appendChild(notification);
    
    // Mostrar notificação
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Remover notificação
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => {
        if (container.contains(notification)) {
          container.removeChild(notification);
        }
      }, 300);
    }, duration);
  }

  showSuccess(message) {
    this.showNotification(message, 'success');
  }

  showError(message) {
    this.showNotification(message, 'error');
  }

  showWarning(message) {
    this.showNotification(message, 'warning');
  }

  // ===== UTILITÁRIOS =====
  
  truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  }

  // ===== VALIDAÇÃO DE FORMULÁRIOS =====
  
  validateBookForm(formData) {
    const errors = [];
    
    if (!formData.title?.trim()) {
      errors.push('Título é obrigatório');
    }
    
    if (!formData.authors?.trim()) {
      errors.push('Pelo menos um autor é obrigatório');
    }
    
    if (formData.copiesTotal !== undefined && formData.copiesTotal < 0) {
      errors.push('Quantidade total deve ser maior ou igual a 0');
    }
    
    return errors;
  }

  showFormErrors(errors) {
    if (errors.length > 0) {
      this.showError(errors.join(', '));
      return false;
    }
    return true;
  }
}
