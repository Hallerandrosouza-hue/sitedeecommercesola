/**
 * SOLLAR PRIME - Scroll Animations
 * Intersection Observer for scroll-based animations
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initParallax();
});

// ========================================
// SCROLL ANIMATIONS
// ========================================

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optionally unobserve after animation
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ========================================
// PARALLAX EFFECTS
// ========================================

function initParallax() {
    const heroGlow = document.querySelector('.hero-image-glow');
    const heroBg = document.querySelector('.hero-particles');

    if (!heroGlow && !heroBg) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.pageYOffset;

                // Parallax for hero glow
                if (heroGlow) {
                    heroGlow.style.transform = `translateY(${scrollY * 0.3}px)`;
                }

                // Parallax for background particles
                if (heroBg) {
                    heroBg.style.transform = `translateY(${scrollY * 0.1}px)`;
                }

                ticking = false;
            });

            ticking = true;
        }
    });
}

// ========================================
// REVEAL ON SCROLL - ADVANCED
// ========================================

function createRevealObserver(selector, animationClass, options = {}) {
    const defaults = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1,
        stagger: 100
    };

    const config = { ...defaults, ...options };
    const elements = document.querySelectorAll(selector);

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add(animationClass);
                }, index * config.stagger);
            }
        });
    }, {
        root: config.root,
        rootMargin: config.rootMargin,
        threshold: config.threshold
    });

    elements.forEach(el => observer.observe(el));

    return observer;
}

// Initialize additional reveal animations
document.addEventListener('DOMContentLoaded', () => {
    // Cards reveal with stagger
    createRevealObserver('.benefit-card', 'visible', { stagger: 150 });
    createRevealObserver('.service-card', 'visible', { stagger: 100 });
    createRevealObserver('.portfolio-card', 'visible', { stagger: 200 });
});
