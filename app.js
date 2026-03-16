// App State
let currentUser = null;
let cart = [];
let products = [];
let currentOrder = null;

// DOM Elements
const splashScreen = document.getElementById('splash-screen');
const authScreen = document.getElementById('auth-screen');
const mainApp = document.getElementById('main-app');
const loginTab = document.getElementById('login-tab');
const signupTab = document.getElementById('signup-tab');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const verificationForm = document.getElementById('verification-form');
const addressForm = document.getElementById('address-form');
const loginBtn = document.getElementById('login-btn');
const signupNextBtn = document.getElementById('signup-next-btn');
const verifyCodeBtn = document.getElementById('verify-code-btn');
const completeSignupBtn = document.getElementById('complete-signup-btn');
const menuToggle = document.getElementById('menu-toggle');
const closeMenu = document.getElementById('close-menu');
const sideMenu = document.getElementById('side-menu');
const searchToggle = document.getElementById('search-toggle');
const closeSearch = document.getElementById('close-search');
const searchBar = document.getElementById('search-bar');
const cartBtn = document.getElementById('cart-btn');
const bottomNav = document.querySelectorAll('.nav-item');
const menuItems = document.querySelectorAll('.menu-item[data-page]');
const productModal = document.getElementById('product-modal');
const trackingModal = document.getElementById('tracking-modal');
const logoutBtn = document.getElementById('logout-btn');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded');
    
    // Load sample products
    loadSampleProducts();
    
    // Hide splash screen after 2 seconds
    setTimeout(() => {
        if (splashScreen) {
            splashScreen.classList.add('hidden');
            console.log('Splash hidden');
        }
        if (authScreen) {
            authScreen.classList.remove('hidden');
            console.log('Auth shown');
        }
    }, 2000);

    // Initialize event listeners
    initializeEventListeners();
});

function initializeEventListeners() {
    console.log('Initializing event listeners');
    
    // Auth Tabs
    if (loginTab) {
        loginTab.addEventListener('click', () => {
            loginTab.classList.add('active');
            signupTab.classList.remove('active');
            loginForm.classList.add('active');
            signupForm.classList.remove('active');
            verificationForm.classList.add('hidden');
            addressForm.classList.add('hidden');
        });
    }

    if (signupTab) {
        signupTab.addEventListener('click', () => {
            signupTab.classList.add('active');
            loginTab.classList.remove('active');
            signupForm.classList.add('active');
            loginForm.classList.remove('active');
            verificationForm.classList.add('hidden');
            addressForm.classList.add('hidden');
        });
    }

    // Signup Next
    if (signupNextBtn) {
        signupNextBtn.addEventListener('click', () => {
            const name = document.getElementById('signup-name')?.value;
            const email = document.getElementById('signup-email')?.value;
            const phone = document.getElementById('signup-phone')?.value;
            const password = document.getElementById('signup-password')?.value;
            const confirmPassword = document.getElementById('signup-confirm-password')?.value;

            if (!name || !email || !phone || !password) {
                alert('Por favor, preencha todos os campos');
                return;
            }

            if (password !== confirmPassword) {
                alert('As senhas não coincidem');
                return;
            }

            // Store user data temporarily
            sessionStorage.setItem('tempUser', JSON.stringify({ name, email, phone, password }));
            const phoneDisplay = document.getElementById('phone-display');
            if (phoneDisplay) phoneDisplay.textContent = phone;

            signupForm.classList.remove('active');
            verificationForm.classList.remove('hidden');
        });
    }

    // Code inputs auto-focus
    const codeInputs = document.querySelectorAll('.code-input');
    codeInputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
            if (e.target.value.length === 1 && index < codeInputs.length - 1) {
                codeInputs[index + 1].focus();
            }
        });
        
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !e.target.value && index > 0) {
                codeInputs[index - 1].focus();
            }
        });
    });

    if (verifyCodeBtn) {
        verifyCodeBtn.addEventListener('click', () => {
            const code = Array.from(codeInputs).map(input => input.value).join('');
            if (code.length === 6) {
                verificationForm.classList.add('hidden');
                addressForm.classList.remove('hidden');
            } else {
                alert('Código inválido');
            }
        });
    }

    if (completeSignupBtn) {
        completeSignupBtn.addEventListener('click', () => {
            const cep = document.getElementById('address-cep')?.value;
            const street = document.getElementById('address-street')?.value;
            const number = document.getElementById('address-number')?.value;
            const neighborhood = document.getElementById('address-neighborhood')?.value;
            const city = document.getElementById('address-city')?.value;
            const state = document.getElementById('address-state')?.value;

            if (!cep || !street || !number || !neighborhood || !city || !state) {
                alert('Por favor, preencha os campos obrigatórios');
                return;
            }

            // Simulate successful signup
            const tempUser = JSON.parse(sessionStorage.getItem('tempUser') || '{}');
            currentUser = {
                name: tempUser.name || 'João Silva',
                email: tempUser.email || 'joao@email.com',
                phone: tempUser.phone || '(11) 98765-4321'
            };

            // Update UI with user info
            const welcomeName = document.getElementById('welcome-name');
            if (welcomeName) welcomeName.textContent = currentUser.name.split(' ')[0];
            
            const userNameDisplay = document.getElementById('user-name-display');
            if (userNameDisplay) userNameDisplay.textContent = currentUser.name;
            
            const userEmailDisplay = document.getElementById('user-email-display');
            if (userEmailDisplay) userEmailDisplay.textContent = currentUser.email;

            // Clear temp data
            sessionStorage.removeItem('tempUser');

            // Show main app
            if (authScreen) authScreen.classList.add('hidden');
            if (mainApp) mainApp.classList.remove('hidden');

            // Load home page
            showPage('home');
            renderProducts();
        });
    }

    // Login
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            const email = document.getElementById('login-email')?.value;
            const password = document.getElementById('login-password')?.value;

            if (!email || !password) {
                alert('Preencha todos os campos');
                return;
            }

            // Simulate login
            currentUser = {
                name: 'João Silva',
                email: email,
                phone: '(11) 98765-4321'
            };

            const welcomeName = document.getElementById('welcome-name');
            if (welcomeName) welcomeName.textContent = currentUser.name.split(' ')[0];
            
            const userNameDisplay = document.getElementById('user-name-display');
            if (userNameDisplay) userNameDisplay.textContent = currentUser.name;
            
            const userEmailDisplay = document.getElementById('user-email-display');
            if (userEmailDisplay) userEmailDisplay.textContent = currentUser.email;

            if (authScreen) authScreen.classList.add('hidden');
            if (mainApp) mainApp.classList.remove('hidden');
            
            showPage('home');
            renderProducts();
        });
    }

    // Menu Toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            if (sideMenu) sideMenu.classList.remove('hidden');
        });
    }

    if (closeMenu) {
        closeMenu.addEventListener('click', () => {
            if (sideMenu) sideMenu.classList.add('hidden');
        });
    }

    // Search Toggle
    if (searchToggle) {
        searchToggle.addEventListener('click', () => {
            if (searchBar) searchBar.classList.toggle('hidden');
        });
    }

    if (closeSearch) {
        closeSearch.addEventListener('click', () => {
            if (searchBar) searchBar.classList.add('hidden');
        });
    }

    // Cart Button
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            showPage('cart');
            renderCart();
        });
    }

    // Navigation
    if (bottomNav.length) {
        bottomNav.forEach(btn => {
            btn.addEventListener('click', () => {
                const page = btn.dataset.page;
                showPage(page);
            });
        });
    }

    if (menuItems.length) {
        menuItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.dataset.page;
                showPage(page);
            });
        });
    }

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            currentUser = null;
            cart = [];
            if (mainApp) mainApp.classList.add('hidden');
            if (authScreen) authScreen.classList.remove('hidden');
            
            // Reset forms
            const loginEmail = document.getElementById('login-email');
            const loginPassword = document.getElementById('login-password');
            const signupName = document.getElementById('signup-name');
            const signupEmail = document.getElementById('signup-email');
            const signupPhone = document.getElementById('signup-phone');
            const signupPassword = document.getElementById('signup-password');
            const signupConfirm = document.getElementById('signup-confirm-password');
            
            if (loginEmail) loginEmail.value = '';
            if (loginPassword) loginPassword.value = '';
            if (signupName) signupName.value = '';
            if (signupEmail) signupEmail.value = '';
            if (signupPhone) signupPhone.value = '';
            if (signupPassword) signupPassword.value = '';
            if (signupConfirm) signupConfirm.value = '';
            
            if (loginTab) loginTab.click();
        });
    }

    // Modal buttons
    const closeModal = document.getElementById('close-modal');
    const cancelModal = document.getElementById('cancel-modal');
    const increaseQty = document.getElementById('increase-qty');
    const decreaseQty = document.getElementById('decrease-qty');
    const addToCartModal = document.getElementById('add-to-cart-modal');

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            if (productModal) productModal.classList.add('hidden');
        });
    }

    if (cancelModal) {
        cancelModal.addEventListener('click', () => {
            if (productModal) productModal.classList.add('hidden');
        });
    }

    if (increaseQty) {
        increaseQty.addEventListener('click', () => {
            const qtyInput = document.getElementById('product-qty');
            if (qtyInput) {
                let qty = parseInt(qtyInput.value) || 1;
                if (qty < 10) {
                    qtyInput.value = qty + 1;
                }
            }
        });
    }

    if (decreaseQty) {
        decreaseQty.addEventListener('click', () => {
            const qtyInput = document.getElementById('product-qty');
            if (qtyInput) {
                let qty = parseInt(qtyInput.value) || 1;
                if (qty > 1) {
                    qtyInput.value = qty - 1;
                }
            }
        });
    }

    if (addToCartModal) {
        addToCartModal.addEventListener('click', () => {
            if (productModal && productModal.dataset.productId) {
                const productId = parseInt(productModal.dataset.productId);
                const qtyInput = document.getElementById('product-qty');
                const obsInput = document.getElementById('product-obs');
                const qty = parseInt(qtyInput?.value) || 1;
                const observations = obsInput?.value || '';
                
                addToCartWithOptions(productId, qty, observations);
                if (productModal) productModal.classList.add('hidden');
                
                // Reset modal
                if (qtyInput) qtyInput.value = '1';
                if (obsInput) obsInput.value = '';
            }
        });
    }

    // Tracking Modal
    const closeTracking = document.getElementById('close-tracking');
    const closeTrackingBtn = document.getElementById('close-tracking-btn');

    if (closeTracking) {
        closeTracking.addEventListener('click', () => {
            if (trackingModal) trackingModal.classList.add('hidden');
        });
    }

    if (closeTrackingBtn) {
        closeTrackingBtn.addEventListener('click', () => {
            if (trackingModal) trackingModal.classList.add('hidden');
        });
    }

    // Continue Shopping
    const continueShopping = document.getElementById('continue-shopping');
    if (continueShopping) {
        continueShopping.addEventListener('click', () => {
            showPage('home');
        });
    }

    // Search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = products.filter(p => 
                p.name.toLowerCase().includes(term) || 
                p.description.toLowerCase().includes(term)
            );
            
            const grid = document.getElementById('products-grid');
            if (grid) {
                if (term.length > 0) {
                    grid.innerHTML = filtered.map(product => `
                        <div class="product-card" data-product-id="${product.id}">
                            <div class="product-image">
                                <i class="${product.image}"></i>
                            </div>
                            <div class="product-info">
                                <h4 class="product-name">${product.name}</h4>
                                <p class="product-description">${product.description}</p>
                                <div class="product-price-row">
                                    <span class="product-price">R$ ${product.price.toFixed(2)}</span>
                                    <button class="add-to-cart-small" onclick="addToCart(${product.id})">
                                        <i class="fas fa-plus"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `).join('');
                } else {
                    renderProducts();
                }
            }
        });
    }

    // CEP Autocomplete
    const addressCep = document.getElementById('address-cep');
    if (addressCep) {
        addressCep.addEventListener('blur', (e) => {
            const cep = e.target.value.replace(/\D/g, '');
            
            if (cep.length === 8) {
                // Simulate CEP lookup
                const mockResponse = {
                    logradouro: 'Rua dos Andradas',
                    bairro: 'Centro',
                    localidade: 'São Paulo',
                    uf: 'SP'
                };
                
                const addressStreet = document.getElementById('address-street');
                const addressNeighborhood = document.getElementById('address-neighborhood');
                const addressCity = document.getElementById('address-city');
                const addressState = document.getElementById('address-state');
                
                if (addressStreet) addressStreet.value = mockResponse.logradouro;
                if (addressNeighborhood) addressNeighborhood.value = mockResponse.bairro;
                if (addressCity) addressCity.value = mockResponse.localidade;
                if (addressState) addressState.value = mockResponse.uf;
            }
        });
    }

    // Phone number formatting
    const signupPhone = document.getElementById('signup-phone');
    if (signupPhone) {
        signupPhone.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length <= 11) {
                if (value.length > 10) {
                    value = value.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
                } else if (value.length > 6) {
                    value = value.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
                } else if (value.length > 2) {
                    value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
                }
                e.target.value = value;
            }
        });
    }

    // CEP formatting
    if (addressCep) {
        addressCep.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length <= 8) {
                if (value.length > 5) {
                    value = value.replace(/^(\d{5})(\d{3})/, '$1-$2');
                }
                e.target.value = value;
            }
        });
    }

    // Password visibility toggle
    document.querySelectorAll('.password-toggle').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const input = e.target.closest('.input-group')?.querySelector('input');
            const icon = btn.querySelector('i');
            
            if (input && icon) {
                if (input.type === 'password') {
                    input.type = 'text';
                    icon.classList.remove('fa-eye');
                    icon.classList.add('fa-eye-slash');
                } else {
                    input.type = 'password';
                    icon.classList.remove('fa-eye-slash');
                    icon.classList.add('fa-eye');
                }
            }
        });
    });

    // Resend code
    const resendCode = document.getElementById('resend-code');
    if (resendCode) {
        resendCode.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('Novo código enviado!');
        });
    }

    // Payment method toggle
    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            const cardSelector = document.getElementById('card-selector');
            const pixInstructions = document.getElementById('pix-instructions');
            
            if (cardSelector && pixInstructions) {
                if (e.target.value === 'card' || e.target.value === 'card-debit') {
                    cardSelector.classList.remove('hidden');
                    pixInstructions.classList.add('hidden');
                } else {
                    cardSelector.classList.add('hidden');
                    pixInstructions.classList.remove('hidden');
                }
            }
        });
    });

    // Checkout
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Seu carrinho está vazio');
                return;
            }
            
            // Simulate order creation
            const order = {
                id: Math.floor(Math.random() * 10000),
                items: [...cart],
                total: parseFloat(document.getElementById('cart-total')?.textContent.replace('R$ ', '').replace(',', '.') || '0'),
                status: 'Em preparo',
                date: new Date().toLocaleString('pt-BR')
            };
            
            // Clear cart
            cart = [];
            updateCartCount();
            
            // Show success message
            alert(`Pedido #${order.id} realizado com sucesso!`);
            
            // Go to orders page
            showPage('orders');
        });
    }
}

// Load Sample Products
function loadSampleProducts() {
    products = [
        {
            id: 1,
            name: 'Feijoada Mineira',
            description: 'Feijoada completa com couve, laranja, arroz e farofa',
            price: 42.90,
            category: 'pratos',
            image: 'fa-solid fa-utensils',
            available: true
        },
        {
            id: 2,
            name: 'Frango com Quiabo',
            description: 'Coxas e sobrecoxas com quiabo e angu',
            price: 38.90,
            category: 'pratos',
            image: 'fa-solid fa-drumstick-bite',
            available: true
        },
        {
            id: 3,
            name: 'Tutu à Mineira',
            description: 'Tutu de feijão com bisteca, linguiça e couve',
            price: 35.90,
            category: 'pratos',
            image: 'fa-solid fa-utensils',
            available: true
        },
        {
            id: 4,
            name: 'Pão de Queijo',
            description: 'Porção com 10 unidades',
            price: 18.90,
            category: 'entradas',
            image: 'fa-solid fa-bread-slice',
            available: true
        },
        {
            id: 5,
            name: 'Suco de Laranja',
            description: 'Suco natural 500ml',
            price: 12.90,
            category: 'bebidas',
            image: 'fa-solid fa-wine-glass-alt',
            available: true
        },
        {
            id: 6,
            name: 'Doce de Leite',
            description: 'Doce de leite caseiro com queijo',
            price: 14.90,
            category: 'sobremesas',
            image: 'fa-solid fa-cake',
            available: true
        }
    ];
    console.log('Products loaded:', products);
}

// Render Products
function renderProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) {
        console.log('Products grid not found');
        return;
    }

    console.log('Rendering products');
    grid.innerHTML = products.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <i class="${product.image}"></i>
            </div>
            <div class="product-info">
                <h4 class="product-name">${product.name}</h4>
                <p class="product-description">${product.description}</p>
                <div class="product-price-row">
                    <span class="product-price">R$ ${product.price.toFixed(2)}</span>
                    <button class="add-to-cart-small" onclick="event.stopPropagation(); addToCart(${product.id})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Add click event to product cards
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.add-to-cart-small')) {
                const productId = card.dataset.productId;
                openProductModal(parseInt(productId));
            }
        });
    });
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity < 10) {
            existingItem.quantity++;
        } else {
            alert('Quantidade máxima atingida');
        }
    } else {
        cart.push({
            ...product,
            quantity: 1,
            observations: ''
        });
    }

    updateCartCount();
    showNotification('Produto adicionado ao carrinho');
}

function addToCartWithOptions(productId, quantity, observations) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity + quantity <= 10) {
            existingItem.quantity += quantity;
            existingItem.observations = observations || existingItem.observations;
        } else {
            alert('Quantidade máxima atingida');
        }
    } else {
        cart.push({
            ...product,
            quantity: quantity,
            observations: observations
        });
    }

    updateCartCount();
    showNotification('Produto adicionado ao carrinho');
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.textContent = count;
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
}

function updateCartQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        const newQuantity = item.quantity + change;
        if (newQuantity > 0 && newQuantity <= 10) {
            item.quantity = newQuantity;
        } else if (newQuantity <= 0) {
            removeFromCart(productId);
        }
    }
    renderCart();
    updateCartCount();
}

function renderCart() {
    const container = document.getElementById('cart-items-container');
    const summary = document.getElementById('cart-summary');
    
    if (!container || !summary) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag"></i>
                <p>Seu carrinho está vazio</p>
                <button class="btn-secondary" onclick="showPage('home')">Continuar comprando</button>
            </div>
        `;
        summary.classList.add('hidden');
    } else {
        let subtotal = 0;
        const deliveryFee = 5.00;
        
        container.innerHTML = cart.map(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            return `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <i class="${item.image}"></i>
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
                    </div>
                    <div class="cart-item-actions">
                        <button class="cart-qty-btn" onclick="updateCartQuantity(${item.id}, -1)">-</button>
                        <span class="cart-qty">${item.quantity}</span>
                        <button class="cart-qty-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        const total = subtotal + deliveryFee;
        
        const cartSubtotal = document.getElementById('cart-subtotal');
        const cartTotal = document.getElementById('cart-total');
        
        if (cartSubtotal) cartSubtotal.textContent = `R$ ${subtotal.toFixed(2)}`;
        if (cartTotal) cartTotal.textContent = `R$ ${total.toFixed(2)}`;
        
        summary.classList.remove('hidden');
    }
}

// Product Modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modalProductName = document.getElementById('modal-product-name');
    const modalProductDescription = document.getElementById('modal-product-description');
    const modalProductPrice = document.getElementById('modal-product-price');
    
    if (modalProductName) modalProductName.textContent = product.name;
    if (modalProductDescription) modalProductDescription.textContent = product.description;
    if (modalProductPrice) modalProductPrice.textContent = `R$ ${product.price.toFixed(2)}`;
    
    if (productModal) {
        productModal.classList.remove('hidden');
        productModal.dataset.productId = productId;
    }
}

// Navigation
function showPage(pageId) {
    console.log('Showing page:', pageId);
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const selectedPage = document.getElementById(`${pageId}-page`);
    if (selectedPage) selectedPage.classList.add('active');

    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.dataset.page === pageId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Update menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        if (item.dataset.page === pageId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Close menu if open
    if (sideMenu) sideMenu.classList.add('hidden');
    
    // Close search if open
    if (searchBar) searchBar.classList.add('hidden');
    
    // If cart page, render cart
    if (pageId === 'cart') {
        renderCart();
    }
}

// Notification Function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 20px;
        right: 20px;
        max-width: 410px;
        margin: 0 auto;
        background-color: #27AE60;
        color: white;
        padding: 15px;
        border-radius: 10px;
        text-align: center;
        z-index: 1000;
        animation: slideUp 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Make functions available globally for onclick handlers
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.showPage = showPage;
window.openProductModal = openProductModal;