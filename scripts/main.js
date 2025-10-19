// Intranet Corporativa - JavaScript Principal
// Inspirado en el diseño de cocha.com

class IntranetApp {
    constructor() {
        this.currentSection = 'dashboard';
        this.employees = [
            {
                id: 1,
                name: 'Juan Pérez',
                position: 'Gerente de Marketing',
                department: 'marketing',
                email: 'juan.perez@empresa.com',
                phone: '+1 234 567 8900',
                avatar: 'https://via.placeholder.com/80x80/4A90E2/ffffff?text=JP'
            },
            {
                id: 2,
                name: 'María García',
                position: 'Desarrolladora Senior',
                department: 'it',
                email: 'maria.garcia@empresa.com',
                phone: '+1 234 567 8901',
                avatar: 'https://via.placeholder.com/80x80/E74C3C/ffffff?text=MG'
            },
            {
                id: 3,
                name: 'Luis Rodríguez',
                position: 'Analista de Ventas',
                department: 'ventas',
                email: 'luis.rodriguez@empresa.com',
                phone: '+1 234 567 8902',
                avatar: 'https://via.placeholder.com/80x80/27AE60/ffffff?text=LR'
            },
            {
                id: 4,
                name: 'Ana Martínez',
                position: 'Especialista en RRHH',
                department: 'rrhh',
                email: 'ana.martinez@empresa.com',
                phone: '+1 234 567 8903',
                avatar: 'https://via.placeholder.com/80x80/9B59B6/ffffff?text=AM'
            },
            {
                id: 5,
                name: 'Carlos López',
                position: 'Director de Ventas',
                department: 'ventas',
                email: 'carlos.lopez@empresa.com',
                phone: '+1 234 567 8904',
                avatar: 'https://via.placeholder.com/80x80/F39C12/ffffff?text=CL'
            },
            {
                id: 6,
                name: 'Laura Fernández',
                position: 'Diseñadora UX/UI',
                department: 'marketing',
                email: 'laura.fernandez@empresa.com',
                phone: '+1 234 567 8905',
                avatar: 'https://via.placeholder.com/80x80/E67E22/ffffff?text=LF'
            }
        ];
        
        this.searchData = [
            { type: 'employee', title: 'Juan Pérez', subtitle: 'Gerente de Marketing', url: '#employees' },
            { type: 'employee', title: 'María García', subtitle: 'Desarrolladora Senior', url: '#employees' },
            { type: 'document', title: 'Manual de Procedimientos 2024', subtitle: 'Documento corporativo', url: '#documents' },
            { type: 'document', title: 'Política de Vacaciones', subtitle: 'Recursos Humanos', url: '#documents' },
            { type: 'event', title: 'Reunión General Mensual', subtitle: '25 de Octubre, 2024', url: '#calendar' },
            { type: 'event', title: 'Capacitación en Seguridad', subtitle: '30 de Octubre, 2024', url: '#calendar' }
        ];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateDateTime();
        this.loadUserInfo();
        this.animateStats();
        
        // Actualizar fecha cada minuto
        setInterval(() => this.updateDateTime(), 60000);
    }

    setupEventListeners() {
        // Navegación principal
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.getAttribute('href').substring(1);
                this.navigateToSection(section);
            });
        });

        // Menú de usuario
        const userMenuBtn = document.getElementById('userMenuBtn');
        const userDropdown = document.getElementById('userDropdown');
        
        if (userMenuBtn && userDropdown) {
            userMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                userDropdown.classList.toggle('show');
            });

            // Cerrar dropdown al hacer clic fuera
            document.addEventListener('click', () => {
                userDropdown.classList.remove('show');
            });

            userDropdown.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        }

        // Búsqueda
        const searchBtn = document.getElementById('searchBtn');
        const searchOverlay = document.getElementById('searchOverlay');
        const searchClose = document.getElementById('searchClose');
        const searchInput = document.getElementById('searchInput');

        if (searchBtn && searchOverlay) {
            searchBtn.addEventListener('click', () => {
                this.openSearch();
            });

            searchClose.addEventListener('click', () => {
                this.closeSearch();
            });

            searchOverlay.addEventListener('click', (e) => {
                if (e.target === searchOverlay) {
                    this.closeSearch();
                }
            });

            searchInput.addEventListener('input', (e) => {
                this.performSearch(e.target.value);
            });

            // Cerrar búsqueda con Escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && searchOverlay.classList.contains('show')) {
                    this.closeSearch();
                }
            });
        }

        // Acciones rápidas
        document.querySelectorAll('.action-card').forEach(card => {
            card.addEventListener('click', () => {
                const action = card.querySelector('span').textContent;
                this.handleQuickAction(action);
            });
        });

        // Filtros de empleados
        const filterInput = document.querySelector('.filter-input');
        const filterSelect = document.querySelector('.filter-select');

        if (filterInput) {
            filterInput.addEventListener('input', (e) => {
                this.filterEmployees(e.target.value, filterSelect?.value || '');
            });
        }

        if (filterSelect) {
            filterSelect.addEventListener('change', (e) => {
                this.filterEmployees(filterInput?.value || '', e.target.value);
            });
        }

        // Botones de empleados
        document.addEventListener('click', (e) => {
            if (e.target.closest('.btn-icon')) {
                const btn = e.target.closest('.btn-icon');
                const action = btn.getAttribute('title');
                const employeeCard = btn.closest('.employee-card');
                const employeeName = employeeCard.querySelector('.employee-name').textContent;
                this.handleEmployeeAction(action, employeeName);
            }
        });
    }

    navigateToSection(sectionName) {
        // Actualizar navegación activa
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        const activeNavItem = document.querySelector(`[href="#${sectionName}"]`)?.parentElement;
        if (activeNavItem) {
            activeNavItem.classList.add('active');
        }

        // Mostrar sección correspondiente
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        const targetSection = document.getElementById(`${sectionName}-section`);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionName;
        }

        // Cargar contenido específico de la sección
        this.loadSectionContent(sectionName);
    }

    loadSectionContent(sectionName) {
        switch (sectionName) {
            case 'employees':
                this.renderEmployees();
                break;
            case 'dashboard':
                this.updateDashboardStats();
                break;
            default:
                break;
        }
    }

    updateDateTime() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        
        const dateElement = document.getElementById('current-date');
        if (dateElement) {
            dateElement.textContent = now.toLocaleDateString('es-ES', options);
        }
    }

    loadUserInfo() {
        // Simular carga de información del usuario
        const username = document.getElementById('username');
        if (username) {
            username.textContent = 'Juan Pérez';
        }
    }

    animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const finalValue = parseInt(stat.textContent.replace(/,/g, ''));
            let currentValue = 0;
            const increment = finalValue / 50;
            const timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= finalValue) {
                    currentValue = finalValue;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(currentValue).toLocaleString();
            }, 30);
        });
    }

    openSearch() {
        const searchOverlay = document.getElementById('searchOverlay');
        const searchInput = document.getElementById('searchInput');
        
        if (searchOverlay && searchInput) {
            searchOverlay.classList.add('show');
            setTimeout(() => searchInput.focus(), 300);
        }
    }

    closeSearch() {
        const searchOverlay = document.getElementById('searchOverlay');
        const searchInput = document.getElementById('searchInput');
        const searchResults = document.getElementById('searchResults');
        
        if (searchOverlay) {
            searchOverlay.classList.remove('show');
        }
        
        if (searchInput) {
            searchInput.value = '';
        }
        
        if (searchResults) {
            searchResults.innerHTML = '';
        }
    }

    performSearch(query) {
        const searchResults = document.getElementById('searchResults');
        if (!searchResults) return;

        if (query.length < 2) {
            searchResults.innerHTML = '';
            return;
        }

        const filteredResults = this.searchData.filter(item =>
            item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.subtitle.toLowerCase().includes(query.toLowerCase())
        );

        if (filteredResults.length === 0) {
            searchResults.innerHTML = `
                <div class="search-no-results">
                    <i class="fas fa-search"></i>
                    <p>No se encontraron resultados para "${query}"</p>
                </div>
            `;
            return;
        }

        const resultsHTML = filteredResults.map(item => `
            <div class="search-result-item" data-url="${item.url}">
                <div class="search-result-icon">
                    <i class="fas fa-${this.getSearchIcon(item.type)}"></i>
                </div>
                <div class="search-result-content">
                    <h4 class="search-result-title">${item.title}</h4>
                    <p class="search-result-subtitle">${item.subtitle}</p>
                </div>
                <div class="search-result-type">${this.getTypeLabel(item.type)}</div>
            </div>
        `).join('');

        searchResults.innerHTML = resultsHTML;

        // Agregar event listeners a los resultados
        searchResults.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const url = item.getAttribute('data-url');
                this.closeSearch();
                if (url.startsWith('#')) {
                    this.navigateToSection(url.substring(1));
                }
            });
        });
    }

    getSearchIcon(type) {
        const icons = {
            employee: 'user',
            document: 'file-alt',
            event: 'calendar'
        };
        return icons[type] || 'search';
    }

    getTypeLabel(type) {
        const labels = {
            employee: 'Empleado',
            document: 'Documento',
            event: 'Evento'
        };
        return labels[type] || 'Resultado';
    }

    handleQuickAction(action) {
        const messages = {
            'Nuevo Empleado': '¡Función de nuevo empleado próximamente!',
            'Subir Documento': '¡Función de subir documento próximamente!',
            'Crear Evento': '¡Función de crear evento próximamente!',
            'Nuevo Anuncio': '¡Función de nuevo anuncio próximamente!'
        };

        this.showNotification(messages[action] || '¡Función próximamente!', 'info');
    }

    renderEmployees(filteredEmployees = null) {
        const employeesToRender = filteredEmployees || this.employees;
        const employeesGrid = document.querySelector('.employees-grid');
        
        if (!employeesGrid) return;

        const employeesHTML = employeesToRender.map(employee => `
            <div class="employee-card" data-department="${employee.department}">
                <div class="employee-avatar">
                    <img src="${employee.avatar}" alt="${employee.name}">
                </div>
                <div class="employee-info">
                    <h3 class="employee-name">${employee.name}</h3>
                    <p class="employee-position">${employee.position}</p>
                    <p class="employee-department">${this.getDepartmentLabel(employee.department)}</p>
                    <div class="employee-contact">
                        <span><i class="fas fa-envelope"></i> ${employee.email}</span>
                        <span><i class="fas fa-phone"></i> ${employee.phone}</span>
                    </div>
                </div>
                <div class="employee-actions">
                    <button class="btn-icon" title="Ver perfil">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-icon" title="Editar">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon" title="Mensaje">
                        <i class="fas fa-envelope"></i>
                    </button>
                </div>
            </div>
        `).join('');

        employeesGrid.innerHTML = employeesHTML;
    }

    getDepartmentLabel(department) {
        const labels = {
            marketing: 'Marketing',
            ventas: 'Ventas',
            it: 'Tecnología',
            rrhh: 'Recursos Humanos'
        };
        return labels[department] || department;
    }

    filterEmployees(searchTerm, department) {
        let filtered = this.employees;

        if (searchTerm) {
            filtered = filtered.filter(employee =>
                employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                employee.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                employee.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (department) {
            filtered = filtered.filter(employee => employee.department === department);
        }

        this.renderEmployees(filtered);
    }

    handleEmployeeAction(action, employeeName) {
        const messages = {
            'Ver perfil': `Abriendo perfil de ${employeeName}`,
            'Editar': `Editando información de ${employeeName}`,
            'Mensaje': `Enviando mensaje a ${employeeName}`
        };

        this.showNotification(messages[action] || 'Acción realizada', 'success');
    }

    updateDashboardStats() {
        // Simular actualización de estadísticas en tiempo real
        const stats = [
            { selector: '.stat-number', values: [247, 1234, 18, 42] }
        ];

        // Aquí podrías hacer una llamada a la API para obtener datos reales
        console.log('Actualizando estadísticas del dashboard...');
    }

    showNotification(message, type = 'info') {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;

        // Agregar estilos si no existen
        if (!document.querySelector('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                    padding: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    min-width: 300px;
                    z-index: 10000;
                    transform: translateX(100%);
                    transition: transform 0.3s ease-in-out;
                }
                .notification.show {
                    transform: translateX(0);
                }
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }
                .notification-info { border-left: 4px solid #3498DB; }
                .notification-success { border-left: 4px solid #27AE60; }
                .notification-warning { border-left: 4px solid #F39C12; }
                .notification-error { border-left: 4px solid #E74C3C; }
                .notification-close {
                    background: none;
                    border: none;
                    color: #666;
                    cursor: pointer;
                    padding: 4px;
                }
                .notification-close:hover {
                    color: #333;
                }
            `;
            document.head.appendChild(styles);
        }

        // Agregar al DOM
        document.body.appendChild(notification);

        // Mostrar notificación
        setTimeout(() => notification.classList.add('show'), 100);

        // Configurar cierre automático
        const autoClose = setTimeout(() => {
            this.closeNotification(notification);
        }, 5000);

        // Configurar cierre manual
        notification.querySelector('.notification-close').addEventListener('click', () => {
            clearTimeout(autoClose);
            this.closeNotification(notification);
        });
    }

    closeNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    getNotificationIcon(type) {
        const icons = {
            info: 'info-circle',
            success: 'check-circle',
            warning: 'exclamation-triangle',
            error: 'times-circle'
        };
        return icons[type] || 'info-circle';
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new IntranetApp();
});

// Agregar estilos adicionales para la búsqueda
const searchStyles = document.createElement('style');
searchStyles.textContent = `
    .search-result-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        border-radius: 8px;
        cursor: pointer;
        transition: background-color 0.15s ease-in-out;
        border-bottom: 1px solid #E9ECEF;
    }
    
    .search-result-item:hover {
        background-color: #F8F9FA;
    }
    
    .search-result-item:last-child {
        border-bottom: none;
    }
    
    .search-result-icon {
        width: 40px;
        height: 40px;
        background: #4A90E2;
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }
    
    .search-result-content {
        flex: 1;
    }
    
    .search-result-title {
        font-weight: 600;
        color: #51514f;
        margin-bottom: 0.25rem;
    }
    
    .search-result-subtitle {
        font-size: 0.875rem;
        color: #495057;
    }
    
    .search-result-type {
        font-size: 0.75rem;
        color: #6c757d;
        background: #E9ECEF;
        padding: 0.25rem 0.5rem;
        border-radius: 12px;
    }
    
    .search-no-results {
        text-align: center;
        padding: 2rem;
        color: #6c757d;
    }
    
    .search-no-results i {
        font-size: 2rem;
        margin-bottom: 1rem;
        opacity: 0.5;
    }
`;

document.head.appendChild(searchStyles);