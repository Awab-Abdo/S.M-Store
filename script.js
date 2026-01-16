// ============================================
// MOBILE MENU TOGGLE
// ============================================

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
const navLinks = navMenu.querySelectorAll('a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ============================================
// PRODUCT CATEGORY TABS
// ============================================

const tabButtons = document.querySelectorAll('.tab-btn');
const productGrids = document.querySelectorAll('.products-grid');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        tabButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Hide all product grids
        productGrids.forEach(grid => grid.classList.add('hidden'));
        
        // Show selected category
        const category = button.getAttribute('data-category');
        const selectedGrid = document.getElementById(category);
        if (selectedGrid) {
            selectedGrid.classList.remove('hidden');
        }
    });
});

// ============================================
// ADD TO CART FUNCTIONALITY
// ============================================

let cart = [];

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('smstore_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('smstore_cart', JSON.stringify(cart));
}

// Add item to cart
const addToCartButtons = document.querySelectorAll('.btn-add-cart');
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const productCard = e.target.closest('.product-card');
        const productName = productCard.querySelector('.product-info h3').textContent;
        const productPrice = productCard.querySelector('.price').textContent;
        
        const item = {
            id: Date.now(),
            name: productName,
            price: productPrice
        };
        
        cart.push(item);
        saveCart();
        
        // Show success message
        showNotification(`تم إضافة ${productName} إلى السلة!`);
        
        // Animate button
        button.style.background = '#27ae60';
        button.textContent = '✓ تمت الإضافة';
        
        setTimeout(() => {
            button.style.background = '';
            button.innerHTML = '<i class="fas fa-shopping-cart"></i> أضف للسلة';
        }, 2000);
    });
});

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInLeft 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// NEWSLETTER FORM SUBMISSION
// ============================================

const newsletterForm = document.getElementById('newsletterForm');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = newsletterForm.querySelector('input[type="email"]').value;
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('البريد الإلكتروني غير صحيح!');
        return;
    }
    
    // Save email to localStorage
    let subscribers = JSON.parse(localStorage.getItem('smstore_subscribers')) || [];
    if (!subscribers.includes(email)) {
        subscribers.push(email);
        localStorage.setItem('smstore_subscribers', JSON.stringify(subscribers));
    }
    
    // Show success message
    showNotification('شكراً لاشتراكك في نشرتنا البريدية!');
    
    // Reset form
    newsletterForm.reset();
});

// ============================================
// SMOOTH SCROLL FOR NAVIGATION LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .product-card, .contact-card').forEach(el => {
    observer.observe(el);
});

// ============================================
// ACTIVE NAVIGATION LINK
// ============================================

window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add active link styling
const style = document.createElement('style');
style.textContent = `
    .nav-menu a.active {
        color: var(--primary-color) !important;
    }
    
    .nav-menu a.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// ============================================
// LAZY LOADING IMAGES
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img').forEach(img => imageObserver.observe(img));
}

// ============================================
// CART COUNTER (Optional - for future implementation)
// ============================================

function updateCartCounter() {
    loadCart();
    const cartCount = cart.length;
    // You can add a cart counter element in the navbar
    // and update it here
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    updateCartCounter();
});

// ============================================
// SEARCH FUNCTIONALITY (Optional - for future implementation)
// ============================================

function searchProducts(query) {
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        const productName = product.querySelector('.product-info h3').textContent.toLowerCase();
        if (productName.includes(query.toLowerCase())) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// ============================================
// FILTER BY PRICE (Optional - for future implementation)
// ============================================

function filterByPrice(minPrice, maxPrice) {
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        const priceText = product.querySelector('.price').textContent;
        const price = parseInt(priceText.replace(/[^\d]/g, ''));
        
        if (price >= minPrice && price <= maxPrice) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// ============================================
// QUICK VIEW (Optional - for future implementation)
// ============================================

function quickView(productName) {
    const product = Array.from(document.querySelectorAll('.product-card'))
        .find(card => card.querySelector('.product-info h3').textContent === productName);
    
    if (product) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close">&times;</span>
                <h2>${productName}</h2>
                <p>تفاصيل المنتج هنا</p>
            </div>
        `;
        document.body.appendChild(modal);
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('ar-SA', {
        style: 'currency',
        currency: 'SAR'
    }).format(amount);
}

// Get current date
function getCurrentDate() {
    return new Date().toLocaleDateString('ar-SA');
}

// Check if user is online
window.addEventListener('online', () => {
    showNotification('تم الاتصال بالإنترنت بنجاح!');
});

window.addEventListener('offline', () => {
    showNotification('فقدت الاتصال بالإنترنت!');
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ============================================
// ACCESSIBILITY IMPROVEMENTS
// ============================================

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
    }
});

// ============================================
// INITIALIZATION
// ============================================

console.log('S.M Store - Landing Page Loaded Successfully!');
