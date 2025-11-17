// Simple Authentication System
class SimpleAuth {
    constructor() {
        this.currentUser = null;
        this.users = JSON.parse(localStorage.getItem('movieUsers') || '[]');
        this.init();
    }

    init() {
        this.setupAuthModal();
        this.checkExistingSession();
    }

    setupAuthModal() {
        const authModal = document.getElementById('authModal');
        const authBtn = document.getElementById('authBtn');
        const tabBtns = document.querySelectorAll('.tab-btn');
        const loginForm = document.getElementById('loginFormElement');
        const signupForm = document.getElementById('signupFormElement');

        // Auth button click
        if (authBtn) {
            authBtn.addEventListener('click', () => {
                authModal.style.display = 'block';
            });
        }

        // Tab switching
        tabBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.target.dataset.tab;
                this.switchAuthTab(tab);
            });
        });

        // Form submissions
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                this.handleLogin({
                    email: formData.get('email'),
                    password: formData.get('password')
                });
            });
        }

        if (signupForm) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                this.handleSignup({
                    name: formData.get('name'),
                    email: formData.get('email'),
                    password: formData.get('password')
                });
            });
        }
    }

    switchAuthTab(tab) {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tab);
        });

        document.querySelectorAll('.auth-form').forEach(form => {
            form.classList.toggle('active', form.id === `${tab}Form`);
        });
    }

    handleLogin(credentials) {
        const user = this.users.find(u => 
            u.email === credentials.email && u.password === credentials.password
        );
        
        if (user) {
            this.loginUser(user);
            document.getElementById('authModal').style.display = 'none';
            this.showNotification(`Welcome back, ${user.name}!`);
        } else {
            this.showNotification('Invalid email or password', 'error');
        }
    }

    handleSignup(userData) {
        // Check if user already exists
        if (this.users.find(u => u.email === userData.email)) {
            this.showNotification('User already exists with this email', 'error');
            return;
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            name: userData.name,
            email: userData.email,
            password: userData.password,
            joinDate: new Date().toISOString(),
            preferences: ['Action', 'Sci-Fi', 'Adventure']
        };

        this.users.push(newUser);
        localStorage.setItem('movieUsers', JSON.stringify(this.users));
        
        this.loginUser(newUser);
        document.getElementById('authModal').style.display = 'none';
        this.showNotification(`Welcome to CineMatch, ${newUser.name}!`);
    }

    loginUser(user) {
        this.currentUser = user;
        localStorage.setItem('currentMovieUser', JSON.stringify(user));
        
        // Update app
        if (window.app) {
            window.app.setUser(user);
        }
        
        this.updateUI();
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentMovieUser');
        
        if (window.app) {
            window.app.setUser(null);
        }
        
        this.updateUI();
        this.showNotification('Logged out successfully');
    }

    checkExistingSession() {
        const savedUser = localStorage.getItem('currentMovieUser');
        if (savedUser) {
            this.loginUser(JSON.parse(savedUser));
        }
    }

    updateUI() {
        const authBtn = document.getElementById('authBtn');
        const userProfile = document.getElementById('userProfile');
        const userName = document.getElementById('userName');
        const logoutBtn = document.getElementById('logoutBtn');
        const watchlistBtn = document.getElementById('watchlistBtn');

        if (this.currentUser) {
            if (authBtn) authBtn.style.display = 'none';
            if (userProfile) userProfile.style.display = 'flex';
            if (userName) userName.textContent = this.currentUser.name;
            
            // Setup logout
            if (logoutBtn) {
                logoutBtn.onclick = () => this.logout();
            }
            
            // Setup watchlist
            if (watchlistBtn) {
                watchlistBtn.onclick = () => {
                    if (window.app) {
                        window.app.showWatchlist();
                    }
                };
            }
        } else {
            if (authBtn) authBtn.style.display = 'flex';
            if (userProfile) userProfile.style.display = 'none';
        }
    }

    showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#e94560' : '#4CAF50'};
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize auth system when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.authSystem = new SimpleAuth();
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);