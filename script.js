// Zynox MaintSys Landing Page JavaScript

// Language Toggle Functionality
class LanguageToggle {
    constructor() {
        this.currentLang = 'es';
        this.langToggleBtn = document.getElementById('langToggle');
        this.init();
    }

    init() {
        this.langToggleBtn.addEventListener('click', () => this.toggleLanguage());
        this.updateContent();
    }

    toggleLanguage() {
        this.currentLang = this.currentLang === 'es' ? 'en' : 'es';
        this.updateContent();
        this.updateToggleButton();
    }

    updateContent() {
        const elements = document.querySelectorAll('[data-es][data-en]');
        elements.forEach(element => {
            const text = element.getAttribute(`data-${this.currentLang}`);
            if (text) {
                element.textContent = text;
            }
        });

        // Update placeholders
        const placeholderElements = document.querySelectorAll('[data-placeholder-es][data-placeholder-en]');
        placeholderElements.forEach(element => {
            const placeholder = element.getAttribute(`data-placeholder-${this.currentLang}`);
            if (placeholder) {
                element.placeholder = placeholder;
            }
        });
    }

    updateToggleButton() {
        this.langToggleBtn.textContent = this.currentLang === 'es' ? 'EN' : 'ES';
    }
}

// Smooth Scrolling for Navigation Links
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Intersection Observer for Animations
class AnimationObserver {
    constructor() {
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );
        this.init();
    }

    init() {
        const animatedElements = document.querySelectorAll(
            '.feature-card, .segment-card, .pricing-card, .problem-card, .objection-card'
        );
        
        animatedElements.forEach(element => {
            element.classList.add('loading');
            this.observer.observe(element);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
                this.observer.unobserve(entry.target);
            }
        });
    }
}

// Form Handling
class FormHandler {
    constructor() {
        this.init();
    }

    init() {
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', (e) => this.handleSubmit(e));
        });

        // Add input validation
        const inputs = document.querySelectorAll('input[type="email"], input[type="text"]');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateInput(input));
            input.addEventListener('input', () => this.clearValidation(input));
        });
    }

    handleSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        
        // Basic validation
        const inputs = form.querySelectorAll('input[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateInput(input)) {
                isValid = false;
            }
        });

        if (isValid) {
            this.showSuccess(form);
            // Here you would typically send the data to your backend
            console.log('Form submitted:', Object.fromEntries(formData));
        }
    }

    validateInput(input) {
        const value = input.value.trim();
        let isValid = true;
        let errorMessage = '';

        if (input.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'Este campo es requerido';
        } else if (input.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Por favor ingresa un email válido';
            }
        }

        this.showValidation(input, isValid, errorMessage);
        return isValid;
    }

    showValidation(input, isValid, errorMessage) {
        // Remove existing validation
        this.clearValidation(input);

        if (!isValid) {
            input.classList.add('is-invalid');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'invalid-feedback';
            errorDiv.textContent = errorMessage;
            input.parentNode.appendChild(errorDiv);
        } else if (input.value.trim()) {
            input.classList.add('is-valid');
        }
    }

    clearValidation(input) {
        input.classList.remove('is-invalid', 'is-valid');
        const errorDiv = input.parentNode.querySelector('.invalid-feedback');
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    showSuccess(form) {
        const button = form.querySelector('button[type="submit"]');
        const originalText = button.textContent;
        
        button.textContent = '¡Enviado!';
        button.classList.add('btn-success');
        button.disabled = true;

        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('btn-success');
            button.disabled = false;
            form.reset();
        }, 3000);
    }
}

// Navbar Scroll Effect
class NavbarScroll {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.handleScroll());
    }

    handleScroll() {
        if (window.scrollY > 100) {
            this.navbar.classList.add('navbar-scrolled');
        } else {
            this.navbar.classList.remove('navbar-scrolled');
        }
    }
}

// Counter Animation
class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.counter');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            { threshold: 0.5 }
        );

        this.counters.forEach(counter => {
            observer.observe(counter);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                this.animateCounter(entry.target);
            }
        });
    }

    animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, 16);
    }
}

// Typing Effect
class TypingEffect {
    constructor(element, texts, speed = 100) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.init();
    }

    init() {
        this.type();
    }

    type() {
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let typeSpeed = this.speed;

        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.charIndex === currentText.length) {
            typeSpeed = 2000;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Parallax Effect
class ParallaxEffect {
    constructor() {
        this.elements = document.querySelectorAll('.parallax');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.handleScroll());
    }

    handleScroll() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;

        this.elements.forEach(element => {
            element.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Modal Handler
class ModalHandler {
    constructor() {
        this.init();
    }

    init() {
        // Handle demo button clicks
        const demoButtons = document.querySelectorAll('[data-es*="Demo"], [data-es*="demo"]');
        demoButtons.forEach(button => {
            button.addEventListener('click', () => this.showDemoModal());
        });
    }

    showDemoModal() {
        // Create and show a simple demo modal
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Demo de Zynox MaintSys</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body text-center">
                        <img src="dashboard_mockup.png" alt="Demo" class="img-fluid rounded">
                        <p class="mt-3">¡Gracias por tu interés! Nuestro equipo se pondrá en contacto contigo pronto para programar una demo personalizada.</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                        <button type="button" class="btn btn-primary">Contactar Ahora</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
        
        // Remove modal from DOM when hidden
        modal.addEventListener('hidden.bs.modal', () => {
            modal.remove();
        });
    }
}

// Lazy Loading for Images
class LazyLoader {
    constructor() {
        this.images = document.querySelectorAll('img[data-src]');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            { threshold: 0.1 }
        );

        this.images.forEach(img => {
            observer.observe(img);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                img.classList.add('loaded');
                this.observer.unobserve(img);
            }
        });
    }
}

// Performance Monitor
class PerformanceMonitor {
    constructor() {
        this.init();
    }

    init() {
        // Monitor page load performance
        window.addEventListener('load', () => {
            const loadTime = performance.now();
            console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
            
            // Track user interactions
            this.trackInteractions();
        });
    }

    trackInteractions() {
        // Track button clicks
        document.addEventListener('click', (e) => {
            if (e.target.matches('button, .btn')) {
                console.log('Button clicked:', e.target.textContent.trim());
            }
        });

        // Track form submissions
        document.addEventListener('submit', (e) => {
            console.log('Form submitted:', e.target.className);
        });
    }
}

// Initialize all components when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Core functionality
    new LanguageToggle();
    new SmoothScroll();
    new FormHandler();
    new NavbarScroll();
    new AnimationObserver();
    new ModalHandler();
    
    // Enhanced features
    new CounterAnimation();
    new ParallaxEffect();
    new LazyLoader();
    new PerformanceMonitor();
    
    // Add typing effect to hero title if desired
    const heroTitle = document.querySelector('.hero-section h1');
    if (heroTitle) {
        // Store original text and add typing effect on mobile
        if (window.innerWidth <= 768) {
            const originalText = heroTitle.textContent;
            heroTitle.textContent = '';
            new TypingEffect(heroTitle, [originalText], 50);
        }
    }
    
    // Add loading animation to page
    document.body.classList.add('loaded');
    
    // Preload critical images
    const criticalImages = [
        'dashboard_mockup.png',
        'ChatGPTImage1oct2025,19_10_56.png'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});

// Add CSS for additional animations
const additionalStyles = `
    .navbar-scrolled {
        background-color: rgba(255, 255, 255, 0.95) !important;
        backdrop-filter: blur(10px);
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
    }
    
    body.loaded {
        opacity: 1;
        transition: opacity 0.5s ease;
    }
    
    .is-invalid {
        border-color: #dc3545 !important;
    }
    
    .is-valid {
        border-color: #28a745 !important;
    }
    
    .invalid-feedback {
        display: block;
        color: #dc3545;
        font-size: 0.875rem;
        margin-top: 0.25rem;
    }
    
    @media (prefers-reduced-motion: reduce) {
        * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
