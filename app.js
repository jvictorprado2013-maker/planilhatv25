// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyBgX8K8yZ9vN4pL3mQ1rS2tU5vW6xY7zA8",
    authDomain: "iptv-manager-pro.firebaseapp.com",
    projectId: "iptv-manager-pro",
    storageBucket: "iptv-manager-pro.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abc123def456ghi789"
};

// Global variables
let navigation, modalManager, dataManager;
let currentUser = null;

// Initialize Firebase or fallback to mock auth
function initializeAuth() {
    // Always use mock authentication for this demo
    setupMockAuth();
}

// Mock authentication system
function setupMockAuth() {
    const loginBtn = document.getElementById('google-login-btn');
    
    loginBtn.addEventListener('click', () => {
        // Show loading state
        loginBtn.innerHTML = '<div class="spinner"></div>Entrando...';
        loginBtn.disabled = true;
        
        // Simulate authentication delay
        setTimeout(() => {
            const mockUser = {
                uid: 'mock-user-123',
                displayName: 'João Silva',
                email: 'joao.silva@email.com',
                photoURL: 'https://ui-avatars.com/api/?name=João+Silva&background=1FB8CD&color=fff&size=60'
            };
            
            handleAuthSuccess(mockUser);
        }, 1500);
    });
}

// Handle successful authentication
function handleAuthSuccess(user) {
    currentUser = user;
    
    // Update UI with user information
    updateUserInterface(user);
    
    // Show main application
    showMainApp();
    
    // Load user settings
    loadUserSettings();
    
    // Initialize application
    initializeApplication();
}

// Update user interface with user data
function updateUserInterface(user) {
    const elements = {
        'user-email': user.email,
        'user-name-display': user.displayName,
        'user-email-display': user.email
    };
    
    Object.entries(elements).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    });
    
    // Set user avatar
    const avatarElement = document.getElementById('user-avatar');
    if (avatarElement && user.photoURL) {
        avatarElement.src = user.photoURL;
    }
}

// Show/Hide screens
function showMainApp() {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
}

function showLoginScreen() {
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('main-app').classList.add('hidden');
    currentUser = null;
}

// Initialize application after login
function initializeApplication() {
    navigation = new NavigationManager();
    modalManager = new ModalManager();
    dataManager = new DataManager();
    
    // Load initial dashboard
    navigation.loadDashboard();
}

// Navigation Manager Class
class NavigationManager {
    constructor() {
        this.currentPage = 'dashboard';
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Sidebar menu navigation
        const menuItems = document.querySelectorAll('.sidebar-menu a');
        menuItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.dataset.page;
                this.navigateTo(page);
            });
        });

        // Action buttons navigation
        const actionButtons = document.querySelectorAll('.action-btn[data-page]');
        actionButtons.forEach(button => {
            button.addEventListener('click', () => {
                const page = button.dataset.page;
                this.navigateTo(page);
            });
        });

        // Sidebar toggle
        const sidebarToggle = document.getElementById('sidebar-toggle');
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                const sidebar = document.getElementById('sidebar');
                sidebar.classList.toggle('collapsed');
            });
        }

        // Logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.logout();
            });
        }
    }

    navigateTo(page) {
        try {
            // Hide current page
            const currentPageElement = document.querySelector('.page.active');
            if (currentPageElement) {
                currentPageElement.classList.remove('active');
            }

            const currentMenuItem = document.querySelector('.sidebar-menu a.active');
            if (currentMenuItem) {
                currentMenuItem.classList.remove('active');
            }

            // Show new page
            const newPageElement = document.getElementById(`${page}-page`);
            if (newPageElement) {
                newPageElement.classList.add('active');
            }

            const newMenuItem = document.querySelector(`[data-page="${page}"]`);
            if (newMenuItem) {
                newMenuItem.classList.add('active');
            }

            this.currentPage = page;
            this.loadPageData(page);
        } catch (error) {
            console.error('Navigation error:', error);
        }
    }

    loadPageData(page) {
        try {
            switch (page) {
                case 'dashboard':
                    this.loadDashboard();
                    break;
                case 'clientes':
                    this.loadClientes();
                    break;
                case 'previsoes':
                    this.loadPrevisoes();
                    break;
                case 'assinaturas':
                    this.loadAssinaturas();
                    break;
                case 'relatorios':
                    this.loadRelatorios();
                    break;
                case 'configuracoes':
                    this.loadConfiguracoes();
                    break;
            }
        } catch (error) {
            console.error(`Error loading ${page}:`, error);
        }
    }

    loadDashboard() {
        this.updateStats();
        this.loadCharts();
    }

    updateStats() {
        const stats = {
            totalClientes: 1247,
            receitaMensal: 45750.80,
            vencimentosProximos: 89,
            taxaInadimplencia: 8.5
        };

        const elements = {
            'total-clientes': stats.totalClientes.toLocaleString(),
            'receita-mensal': `R$ ${stats.receitaMensal.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`,
            'vencimentos-proximos': stats.vencimentosProximos.toString(),
            'taxa-inadimplencia': `${stats.taxaInadimplencia}%`
        };

        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) element.textContent = value;
        });
    }

    loadCharts() {
        // Ensure Chart.js is loaded before creating charts
        if (typeof Chart !== 'undefined') {
            setTimeout(() => {
                this.createRevenueChart();
                this.createGrowthChart();
            }, 100);
        }
    }

    createRevenueChart() {
        try {
            const ctx = document.getElementById('revenueChart');
            if (!ctx) return;

            if (window.revenueChartInstance) {
                window.revenueChartInstance.destroy();
            }

            window.revenueChartInstance = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Clientes Finais', 'Revendedores'],
                    datasets: [{
                        data: [29737.52, 16013.28],
                        backgroundColor: ['#1FB8CD', '#FFC185'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                padding: 20,
                                usePointStyle: true
                            }
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Error creating revenue chart:', error);
        }
    }

    createGrowthChart() {
        try {
            const ctx = document.getElementById('growthChart');
            if (!ctx) return;

            if (window.growthChartInstance) {
                window.growthChartInstance.destroy();
            }

            window.growthChartInstance = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
                    datasets: [{
                        label: 'Receita (R$)',
                        data: [32500, 35200, 38900, 41200, 43800, 42100, 44500, 46200, 45750, 47800, 49200, 51000],
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: false,
                            ticks: {
                                callback: function(value) {
                                    return 'R$ ' + value.toLocaleString();
                                }
                            }
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Error creating growth chart:', error);
        }
    }

    loadClientes() {
        this.setupClientFilters();
        this.loadClientTable();
    }

    setupClientFilters() {
        const filterButtons = document.querySelectorAll('.tab-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                button.classList.add('active');
                const filter = button.dataset.filter;
                this.filterClients(filter);
            });
        });
    }

    filterClients(filter) {
        console.log(`Filtering clients by: ${filter}`);
        // In a real app, this would filter the table data
    }

    loadClientTable() {
        const mockClients = [
            {
                nome: 'João Silva',
                whatsapp: '+55 11 99999-9999',
                tipo: 'Cliente Final',
                plano: 'Premium',
                vencimento: '15/12/2024',
                status: 'Ativo'
            },
            {
                nome: 'Maria Santos',
                whatsapp: '+55 21 88888-8888',
                tipo: 'Revendedor',
                plano: 'Família',
                vencimento: '08/12/2024',
                status: 'Vencido'
            },
            {
                nome: 'Pedro Costa',
                whatsapp: '+55 31 77777-7777',
                tipo: 'Cliente Final',
                plano: 'Básico',
                vencimento: '22/12/2024',
                status: 'Ativo'
            }
        ];

        const tableBody = document.getElementById('clientes-table-body');
        if (tableBody) {
            tableBody.innerHTML = mockClients.map(client => `
                <tr>
                    <td>${client.nome}</td>
                    <td>${client.whatsapp}</td>
                    <td><span class="badge badge--${client.tipo === 'Cliente Final' ? 'info' : 'warning'}">${client.tipo}</span></td>
                    <td>${client.plano}</td>
                    <td>${client.vencimento}</td>
                    <td><span class="status status--${client.status === 'Ativo' ? 'success' : 'error'}">${client.status}</span></td>
                    <td>
                        <button class="btn-icon" title="Editar"><i class="fas fa-edit"></i></button>
                        <button class="btn-icon" title="WhatsApp" onclick="openWhatsApp('${client.whatsapp}')"><i class="fab fa-whatsapp"></i></button>
                    </td>
                </tr>
            `).join('');
        }
    }

    loadPrevisoes() {
        this.setupForecastInputs();
        this.calculateForecastSummary();
    }

    setupForecastInputs() {
        const inputs = document.querySelectorAll('.forecast-card input');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.calculateForecastSummary();
            });
        });
    }

    calculateForecastSummary() {
        try {
            const forecast15 = parseFloat(document.getElementById('forecast-1-5')?.value) || 0;
            const forecast610 = parseFloat(document.getElementById('forecast-6-10')?.value) || 0;
            const forecast1115 = parseFloat(document.getElementById('forecast-11-15')?.value) || 0;
            const forecast1620 = parseFloat(document.getElementById('forecast-16-20')?.value) || 0;
            const forecast2131 = parseFloat(document.getElementById('forecast-21-31')?.value) || 0;

            const totalPrevisto = forecast15 + forecast610 + forecast1115 + forecast1620 + forecast2131;
            const totalRealizado = 7250 + 9580;
            const diferenca = totalRealizado - totalPrevisto;
            const percentualRealizado = totalPrevisto > 0 ? (totalRealizado / totalPrevisto * 100) : 0;

            const updates = {
                'total-previsto': `R$ ${totalPrevisto.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`,
                'total-realizado': `R$ ${totalRealizado.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`,
                'diferenca': `${diferenca >= 0 ? '+' : ''}R$ ${Math.abs(diferenca).toLocaleString('pt-BR', {minimumFractionDigits: 2})}`,
                'percentual-realizado': `${percentualRealizado.toFixed(1)}%`
            };

            Object.entries(updates).forEach(([id, value]) => {
                const element = document.getElementById(id);
                if (element) {
                    element.textContent = value;
                    if (id === 'diferenca') {
                        element.className = diferenca >= 0 ? 'positive' : 'negative';
                    }
                }
            });
        } catch (error) {
            console.error('Error calculating forecast summary:', error);
        }
    }

    loadAssinaturas() {
        console.log('Loading subscriptions data');
    }

    loadRelatorios() {
        if (typeof Chart !== 'undefined') {
            setTimeout(() => {
                this.createRetentionChart();
            }, 100);
        }
    }

    createRetentionChart() {
        try {
            const ctx = document.getElementById('retentionChart');
            if (!ctx) return;

            if (window.retentionChartInstance) {
                window.retentionChartInstance.destroy();
            }

            window.retentionChartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                    datasets: [{
                        label: 'Taxa de Retenção (%)',
                        data: [92, 89, 94, 91, 88, 93],
                        backgroundColor: '#1FB8CD',
                        borderRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100,
                            ticks: {
                                callback: function(value) {
                                    return value + '%';
                                }
                            }
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Error creating retention chart:', error);
        }
    }

    loadConfiguracoes() {
        this.setupColorPickers();
        this.setupLogoUpload();
        this.setupCompanyName();
    }

    setupColorPickers() {
        const colorPickers = document.querySelectorAll('.color-picker');
        colorPickers.forEach(picker => {
            picker.addEventListener('change', (e) => {
                const colorValue = e.target.value;
                const valueDisplay = e.target.nextElementSibling;
                if (valueDisplay && valueDisplay.classList.contains('color-value')) {
                    valueDisplay.textContent = colorValue;
                }
            });
        });

        const applyBtn = document.getElementById('apply-colors-btn');
        if (applyBtn) {
            applyBtn.addEventListener('click', () => this.applyCustomColors());
        }

        const resetBtn = document.getElementById('reset-colors-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetColors());
        }
    }

    applyCustomColors() {
        try {
            const primaryColor = document.getElementById('primary-color')?.value || '#218BD2';
            const secondaryColor = document.getElementById('secondary-color')?.value || '#5E5240';
            const accentColor = document.getElementById('accent-color')?.value || '#32808D';

            document.documentElement.style.setProperty('--color-primary', primaryColor);
            document.documentElement.style.setProperty('--color-secondary', this.hexToRgba(secondaryColor, 0.12));
            document.documentElement.style.setProperty('--color-success', accentColor);

            this.showNotification('Cores aplicadas com sucesso!', 'success');
        } catch (error) {
            console.error('Error applying colors:', error);
        }
    }

    resetColors() {
        try {
            document.documentElement.style.removeProperty('--color-primary');
            document.documentElement.style.removeProperty('--color-secondary');
            document.documentElement.style.removeProperty('--color-success');

            const colorInputs = {
                'primary-color': '#218BD2',
                'secondary-color': '#5E5240',
                'accent-color': '#32808D'
            };

            Object.entries(colorInputs).forEach(([id, value]) => {
                const element = document.getElementById(id);
                if (element) element.value = value;
            });

            this.showNotification('Cores restauradas para o padrão!', 'info');
        } catch (error) {
            console.error('Error resetting colors:', error);
        }
    }

    hexToRgba(hex, alpha) {
        try {
            const r = parseInt(hex.slice(1, 3), 16);
            const g = parseInt(hex.slice(3, 5), 16);
            const b = parseInt(hex.slice(5, 7), 16);
            return `rgba(${r}, ${g}, ${b}, ${alpha})`;
        } catch {
            return `rgba(94, 82, 64, ${alpha})`;
        }
    }

    setupLogoUpload() {
        const logoUpload = document.getElementById('logo-upload');
        if (logoUpload) {
            logoUpload.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file && file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        const logoDataUrl = event.target.result;
                        
                        const logoPreview = document.getElementById('logo-preview');
                        if (logoPreview) logoPreview.src = logoDataUrl;
                        
                        const companyLogo = document.getElementById('company-logo');
                        if (companyLogo) companyLogo.src = logoDataUrl;
                        
                        this.showNotification('Logo atualizado com sucesso!', 'success');
                    };
                    reader.readAsDataURL(file);
                }
            });
        }
    }

    setupCompanyName() {
        const companyNameInput = document.getElementById('company-name-input');
        if (companyNameInput) {
            companyNameInput.addEventListener('blur', () => {
                const newName = companyNameInput.value.trim();
                if (newName) {
                    const companyNameDisplay = document.getElementById('company-name');
                    if (companyNameDisplay) {
                        companyNameDisplay.textContent = newName;
                    }
                    this.showNotification('Nome da empresa atualizado!', 'success');
                }
            });
        }
    }

    showNotification(message, type = 'info') {
        try {
            const notification = document.createElement('div');
            notification.className = `notification notification--${type}`;
            notification.innerHTML = `
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            `;
            
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--color-surface);
                border: 1px solid var(--color-border);
                border-radius: var(--radius-base);
                padding: var(--space-12) var(--space-16);
                box-shadow: var(--shadow-lg);
                z-index: 1001;
                display: flex;
                align-items: center;
                gap: var(--space-8);
                color: var(--color-text);
                transform: translateX(100%);
                transition: transform var(--duration-normal) var(--ease-standard);
            `;

            document.body.appendChild(notification);

            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 100);

            setTimeout(() => {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (document.body.contains(notification)) {
                        document.body.removeChild(notification);
                    }
                }, 300);
            }, 3000);
        } catch (error) {
            console.error('Error showing notification:', error);
        }
    }

    logout() {
        showLoginScreen();
        // Reset login button
        const loginBtn = document.getElementById('google-login-btn');
        if (loginBtn) {
            loginBtn.innerHTML = '<i class="fab fa-google"></i>Entrar com Google';
            loginBtn.disabled = false;
        }
    }
}

// Modal Manager Class
class ModalManager {
    constructor() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        const addClientBtn = document.getElementById('add-cliente-btn');
        if (addClientBtn) {
            addClientBtn.addEventListener('click', () => {
                this.openModal('add-cliente-modal');
            });
        }

        document.querySelectorAll('.modal-close').forEach(button => {
            button.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                if (modal) this.closeModal(modal.id);
            });
        });

        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });

        const cancelBtn = document.getElementById('cancel-cliente');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                this.closeModal('add-cliente-modal');
            });
        }

        const saveBtn = document.getElementById('save-cliente');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => this.saveClient());
        }

        const exportBtn = document.getElementById('export-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportData());
        }
    }

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
            
            if (modalId === 'add-cliente-modal') {
                const form = document.getElementById('cliente-form');
                if (form) form.reset();
            }
        }
    }

    saveClient() {
        try {
            const clientData = {
                nome: document.getElementById('cliente-nome')?.value || '',
                whatsapp: document.getElementById('cliente-whatsapp')?.value || '',
                tipo: document.getElementById('cliente-tipo')?.value || '',
                plano: document.getElementById('cliente-plano')?.value || '',
                vencimento: document.getElementById('cliente-vencimento')?.value || ''
            };

            if (!clientData.nome || !clientData.whatsapp || !clientData.tipo || !clientData.plano || !clientData.vencimento) {
                alert('Por favor, preencha todos os campos obrigatórios.');
                return;
            }

            console.log('Saving client:', clientData);
            
            if (navigation) {
                navigation.showNotification('Cliente adicionado com sucesso!', 'success');
                navigation.loadClientTable();
            }
            
            this.closeModal('add-cliente-modal');
        } catch (error) {
            console.error('Error saving client:', error);
        }
    }

    exportData() {
        try {
            const exportData = {
                clientes: 1247,
                receita: 45750.80,
                vencimentos: 89,
                inadimplencia: 8.5,
                exportDate: new Date().toISOString()
            };

            const dataStr = JSON.stringify(exportData, null, 2);
            const dataBlob = new Blob([dataStr], {type: 'application/json'});
            
            const link = document.createElement('a');
            link.href = URL.createObjectURL(dataBlob);
            link.download = `iptv-manager-export-${new Date().toISOString().split('T')[0]}.json`;
            link.click();

            if (navigation) {
                navigation.showNotification('Dados exportados com sucesso!', 'success');
            }
        } catch (error) {
            console.error('Error exporting data:', error);
        }
    }
}

// Data Manager Class
class DataManager {
    constructor() {
        this.data = {
            clientes: [],
            assinaturas: [],
            previsoes: {},
            configuracoes: {}
        };
    }
}

// Utility functions
function openWhatsApp(phoneNumber, message = '') {
    try {
        const cleanNumber = phoneNumber.replace(/\D/g, '');
        const encodedMessage = encodeURIComponent(message || 'Olá! Entrando em contato sobre sua assinatura IPTV.');
        const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');
    } catch (error) {
        console.error('Error opening WhatsApp:', error);
    }
}

function loadUserSettings() {
    // Load any saved user settings
    console.log('Loading user settings...');
}

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    try {
        initializeAuth();
        console.log('IPTV Manager Pro initialized successfully');
    } catch (error) {
        console.error('Initialization error:', error);
    }
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('Application error:', e);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e);
});