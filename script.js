// ============================================
// FENERBAHÇE DOĞUŞ SPARC - NASA ASTRO CAMP TURKEY
// Professional Website JavaScript v3.0 - Dynamic Edition
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    Preloader.init();
    Navigation.init();
    CurriculumTabs.init();
    ScrollAnimations.init();
    Particles.init();
    FormHandler.init();
    FeedbackHandler.init();
    SmoothScroll.init();
    Gallery.init();
});

// ============================================
// PRELOADER
// ============================================
const Preloader = {
    init() {
        const preloader = document.getElementById('preloader');
        if (!preloader) return;

        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('loaded');
                document.body.style.overflow = '';
            }, 800);
        });

        // Fallback
        setTimeout(() => {
            preloader.classList.add('loaded');
            document.body.style.overflow = '';
        }, 3000);
    }
};

// ============================================
// NAVIGATION
// ============================================
const Navigation = {
    init() {
        this.header = document.getElementById('header');
        this.navToggle = document.getElementById('navToggle');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link');

        this.bindEvents();
        this.handleScroll();
    },

    bindEvents() {
        if (this.navToggle) {
            this.navToggle.addEventListener('click', () => this.toggleMenu());
        }

        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });

        window.addEventListener('scroll', () => this.handleScroll(), { passive: true });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeMenu();
        });
    },

    toggleMenu() {
        this.navMenu?.classList.toggle('active');
        this.navToggle?.classList.toggle('active');
        document.body.style.overflow = this.navMenu?.classList.contains('active') ? 'hidden' : '';
    },

    closeMenu() {
        this.navMenu?.classList.remove('active');
        this.navToggle?.classList.remove('active');
        document.body.style.overflow = '';
    },

    handleScroll() {
        const scrolled = window.scrollY > 50;
        this.header?.classList.toggle('scrolled', scrolled);
        this.updateActiveLink();
    },

    updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                this.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
};

// ============================================
// CURRICULUM TABS
// ============================================
const CurriculumTabs = {
    init() {
        this.tabs = document.querySelectorAll('.tab-btn');
        this.contents = document.querySelectorAll('.curriculum-content');

        if (!this.tabs.length) return;

        this.tabs.forEach(tab => {
            tab.addEventListener('click', () => this.switchTab(tab));
        });
    },

    switchTab(activeTab) {
        const day = activeTab.dataset.day;

        // Update tabs
        this.tabs.forEach(tab => tab.classList.remove('active'));
        activeTab.classList.add('active');

        // Update content
        this.contents.forEach(content => {
            content.classList.remove('active');
            if (content.dataset.day === day) {
                content.classList.add('active');
            }
        });
    }
};

// ============================================
// SCROLL ANIMATIONS
// ============================================
const ScrollAnimations = {
    init() {
        this.observeElements();
    },

    observeElements() {
        const options = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, options);

        const animateElements = document.querySelectorAll(`
            .section-header,
            .about-content,
            .about-visual,
            .highlight-item,
            .activity-card,
            .program-card,
            .gallery-item,
            .register-info,
            .register-form-wrapper
        `);

        animateElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(40px)';
            el.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
            observer.observe(el);
        });
    }
};

// Add animation class
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// ============================================
// FLOATING PARTICLES
// ============================================
const Particles = {
    init() {
        const container = document.getElementById('particles');
        if (!container) return;

        this.createParticles(container, 50);
    },

    createParticles(container, count) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';

            const size = Math.random() * 3 + 1;
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 10;
            const opacity = Math.random() * 0.5 + 0.1;

            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${Math.random() > 0.5 ? 'var(--color-accent)' : '#7EC8E3'};
                border-radius: 50%;
                left: ${x}%;
                top: ${y}%;
                opacity: ${opacity};
                animation: particleFloat ${duration}s ease-in-out ${delay}s infinite;
            `;

            container.appendChild(particle);
        }

        // Add particle animation
        const particleStyle = document.createElement('style');
        particleStyle.textContent = `
            @keyframes particleFloat {
                0%, 100% {
                    transform: translateY(0) translateX(0);
                }
                25% {
                    transform: translateY(-30px) translateX(10px);
                }
                50% {
                    transform: translateY(-10px) translateX(-10px);
                }
                75% {
                    transform: translateY(-40px) translateX(5px);
                }
            }
        `;
        document.head.appendChild(particleStyle);
    }
};

// ============================================
// FORM HANDLER (validation only - FormSubmit.co handles submission)
// ============================================
const FormHandler = {
    init() {
        const form = document.getElementById('registerForm');
        if (!form) return;

        form.addEventListener('submit', (e) => this.handleSubmit(e, form));
    },

    handleSubmit(e, form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Only validate - let form submit naturally to FormSubmit.co
        if (!this.validateForm(data)) {
            e.preventDefault();
            return;
        }

        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<span>Gönderiliyor...</span>';
        submitBtn.disabled = true;
    },

    validateForm(data) {
        const name = data['Ad Soyad'];
        const email = data['E-posta'];
        const consent = data['E-posta İzni'];

        if (!name || name.length < 3) {
            this.showNotification('Lütfen adınızı girin.', 'error');
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showNotification('Lütfen geçerli bir e-posta adresi girin.', 'error');
            return false;
        }

        if (!consent) {
            this.showNotification('E-posta almayı kabul etmeniz gerekmektedir.', 'error');
            return false;
        }

        return true;
    },

    showNotification(message, type) {
        document.querySelectorAll('.notification').forEach(n => n.remove());

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;

        Object.assign(notification.style, {
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            left: '24px',
            maxWidth: '400px',
            marginLeft: 'auto',
            padding: '16px 20px',
            background: type === 'success' ? '#059669' : '#DC2626',
            color: 'white',
            borderRadius: '12px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            zIndex: '9999',
            animation: 'slideInRight 0.3s ease',
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            wordBreak: 'break-word',
            lineHeight: '1.4'
        });

        if (!document.getElementById('notification-keyframes')) {
            const styleEl = document.createElement('style');
            styleEl.id = 'notification-keyframes';
            styleEl.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOutRight {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
                .notification-close {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 24px;
                    cursor: pointer;
                    opacity: 0.7;
                    transition: opacity 0.2s;
                    padding: 0;
                    line-height: 1;
                }
                .notification-close:hover { opacity: 1; }
            `;
            document.head.appendChild(styleEl);
        }

        document.body.appendChild(notification);

        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.style.animation = 'slideOutRight 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        });

        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.animation = 'slideOutRight 0.3s ease forwards';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
};

// ============================================
// FEEDBACK FORM HANDLER (validation only - FormSubmit handles submission)
// ============================================
const FeedbackHandler = {
    init() {
        const form = document.getElementById('feedbackForm');
        if (!form) return;

        form.addEventListener('submit', (e) => this.handleSubmit(e, form));
    },

    handleSubmit(e, form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Validate
        if (!data['Veli Adı'] || data['Veli Adı'].length < 2) {
            e.preventDefault();
            this.showNotification('Lütfen adınızı girin.', 'error');
            return;
        }

        if (!data['Yıldız']) {
            e.preventDefault();
            this.showNotification('Lütfen bir değerlendirme seçin.', 'error');
            return;
        }

        if (!data['Görüş'] || data['Görüş'].length < 10) {
            e.preventDefault();
            this.showNotification('Lütfen görüşlerinizi paylaşın (en az 10 karakter).', 'error');
            return;
        }

        // Show loading state - form will submit naturally
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<span>Gönderiliyor...</span>';
        submitBtn.disabled = true;
    },

    showNotification(message, type) {
        document.querySelectorAll('.notification').forEach(n => n.remove());

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;

        Object.assign(notification.style, {
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            left: '24px',
            maxWidth: '400px',
            marginLeft: 'auto',
            padding: '16px 20px',
            background: type === 'success' ? '#059669' : '#DC2626',
            color: 'white',
            borderRadius: '12px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            zIndex: '9999',
            animation: 'slideInRight 0.3s ease',
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            wordBreak: 'break-word',
            lineHeight: '1.4'
        });

        document.body.appendChild(notification);

        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.style.animation = 'slideOutRight 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        });

        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.animation = 'slideOutRight 0.3s ease forwards';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
};

// ============================================
// SMOOTH SCROLL
// ============================================
const SmoothScroll = {
    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;

                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const headerHeight = 80;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
};

// ============================================
// GALLERY LIGHTBOX WITH NAVIGATION
// ============================================
const Gallery = {
    images: [],
    currentIndex: 0,

    init() {
        const items = document.querySelectorAll('.gallery-item');

        // Collect all images (not videos)
        items.forEach((item, index) => {
            const img = item.querySelector('img');
            if (img) {
                this.images.push({ src: img.src, alt: img.alt, index: this.images.length });
            }
        });

        // Add click handlers
        let imgIndex = 0;
        items.forEach(item => {
            const img = item.querySelector('img');
            if (img) {
                const currentImgIndex = imgIndex;
                item.addEventListener('click', () => {
                    this.openLightbox(currentImgIndex);
                });
                imgIndex++;
            }
        });
    },

    openLightbox(index) {
        this.currentIndex = index;
        const { src, alt } = this.images[index];

        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.id = 'galleryLightbox';
        lightbox.innerHTML = `
            <div class="lightbox-overlay"></div>
            <button class="lightbox-arrow lightbox-prev">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M15 18l-6-6 6-6"/>
                </svg>
            </button>
            <div class="lightbox-content">
                <img src="${src}" alt="${alt}">
                <div class="lightbox-counter">${index + 1} / ${this.images.length}</div>
            </div>
            <button class="lightbox-arrow lightbox-next">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 18l6-6-6-6"/>
                </svg>
            </button>
            <button class="lightbox-close">&times;</button>
        `;

        const style = document.createElement('style');
        style.id = 'lightbox-styles';
        style.textContent = `
            .lightbox {
                position: fixed;
                inset: 0;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.3s ease;
            }
            .lightbox-overlay {
                position: absolute;
                inset: 0;
                background: rgba(0,0,0,0.95);
            }
            .lightbox-content {
                position: relative;
                max-width: 80%;
                max-height: 85vh;
                z-index: 1;
            }
            .lightbox-content img {
                max-width: 100%;
                max-height: 85vh;
                border-radius: 8px;
                box-shadow: 0 20px 60px rgba(0,0,0,0.5);
                transition: opacity 0.2s ease;
            }
            .lightbox-close {
                position: absolute;
                top: 20px;
                right: 20px;
                background: none;
                border: none;
                color: white;
                font-size: 48px;
                cursor: pointer;
                transition: transform 0.2s;
                z-index: 10;
                line-height: 1;
            }
            .lightbox-close:hover {
                transform: scale(1.2);
            }
            .lightbox-arrow {
                position: absolute;
                top: 50%;
                transform: translateY(-50%);
                background: rgba(255,255,255,0.1);
                border: none;
                color: white;
                width: 60px;
                height: 60px;
                border-radius: 50%;
                cursor: pointer;
                transition: all 0.2s;
                z-index: 10;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .lightbox-arrow:hover {
                background: rgba(255,209,0,0.3);
                transform: translateY(-50%) scale(1.1);
            }
            .lightbox-prev {
                left: 20px;
            }
            .lightbox-next {
                right: 20px;
            }
            .lightbox-counter {
                position: absolute;
                bottom: -40px;
                left: 50%;
                transform: translateX(-50%);
                color: rgba(255,255,255,0.7);
                font-size: 14px;
                font-family: var(--font-body);
            }
            @media (max-width: 768px) {
                .lightbox-arrow {
                    width: 44px;
                    height: 44px;
                }
                .lightbox-prev { left: 10px; }
                .lightbox-next { right: 10px; }
                .lightbox-close { top: 10px; right: 10px; font-size: 36px; }
            }
        `;

        if (!document.getElementById('lightbox-styles')) {
            document.head.appendChild(style);
        }

        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';

        const close = () => {
            lightbox.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => {
                lightbox.remove();
                document.body.style.overflow = '';
            }, 300);
        };

        const showImage = (newIndex) => {
            if (newIndex < 0) newIndex = this.images.length - 1;
            if (newIndex >= this.images.length) newIndex = 0;

            this.currentIndex = newIndex;
            const img = lightbox.querySelector('.lightbox-content img');
            const counter = lightbox.querySelector('.lightbox-counter');

            img.style.opacity = '0.5';
            setTimeout(() => {
                img.src = this.images[newIndex].src;
                img.alt = this.images[newIndex].alt;
                counter.textContent = `${newIndex + 1} / ${this.images.length}`;
                img.style.opacity = '1';
            }, 100);
        };

        // Event listeners
        lightbox.querySelector('.lightbox-overlay').addEventListener('click', close);
        lightbox.querySelector('.lightbox-close').addEventListener('click', close);
        lightbox.querySelector('.lightbox-prev').addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(this.currentIndex - 1);
        });
        lightbox.querySelector('.lightbox-next').addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(this.currentIndex + 1);
        });

        // Keyboard navigation
        const handleKeydown = (e) => {
            if (e.key === 'Escape') {
                close();
                document.removeEventListener('keydown', handleKeydown);
            } else if (e.key === 'ArrowLeft') {
                showImage(this.currentIndex - 1);
            } else if (e.key === 'ArrowRight') {
                showImage(this.currentIndex + 1);
            }
        };
        document.addEventListener('keydown', handleKeydown);
    }
};

// Fade out animation
const fadeStyle = document.createElement('style');
fadeStyle.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(fadeStyle);

// Console branding
console.log('%c 🚀 FENERBAHÇE DOĞUŞ SPARC ', 'background: linear-gradient(135deg, #FFD100, #FF8C00); color: #0A1628; font-size: 20px; font-weight: bold; padding: 10px 20px; border-radius: 8px;');
console.log('%c NASA Astro Camp Turkey | 3... 2... 1... FIRLATMA! ', 'color: #94A3B8; font-size: 12px;');
