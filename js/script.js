/* ==========================================================================
   APPLE CLONE - Interactive Vanilla JavaScript
   ========================================================================== */

const initApp = () => {
    const initSafe = (name, fn) => {
        try {
            fn();
        } catch (e) {
            console.error(`Error initializing ${name}:`, e);
        }
    };

    initSafe('StickyHeader', initStickyHeader);
    initSafe('MobileMenu', initMobileMenu);
    initSafe('ScrollReveal', initScrollReveal);
    initSafe('FooterAccordions', initFooterAccordions);
    initSafe('BackToTop', initBackToTop);
    initSafe('TVCarousel', initTVCarousel);
    initSafe('LazyLoading', initLazyLoading);
    initSafe('NavigationScroll', initNavigationScroll);
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

/**
 * 1. Sticky Header - Transitions background and borders on scroll
 */
function initStickyHeader() {
    const nav = document.querySelector('.global-nav');
    if (!nav) return;

    const handleScroll = () => {
        if (window.scrollY > 15) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };

    // Run once on load to catch current position, then bind to scroll
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * 2. Mobile Menu Toggle - Animation and background scroll lock
 */
function initMobileMenu() {
    const toggleBtn = document.querySelector('.mobile-menu-toggle');
    const overlay = document.querySelector('.mobile-nav-overlay');
    const menuLinks = document.querySelectorAll('.mobile-nav-item');
    if (!toggleBtn || !overlay) return;

    toggleBtn.addEventListener('click', () => {
        const isOpen = document.body.classList.toggle('menu-open');
        overlay.classList.toggle('active');

        if (isOpen) {
            // Disable page scrolling
            document.body.style.overflow = 'hidden';
            
            // Stagger animation for menu items
            menuLinks.forEach((item, index) => {
                item.style.animation = `mobileMenuItemIn 0.4s cubic-bezier(0.25, 1, 0.5, 1) forwards`;
                item.style.animationDelay = `${0.1 + (index * 0.04)}s`;
            });
        } else {
            // Restore page scrolling
            document.body.style.overflow = '';
            
            // Clear animation properties
            menuLinks.forEach((item) => {
                item.style.animation = '';
                item.style.animationDelay = '';
            });
        }
    });

    // Close mobile menu when clicking a link
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            document.body.classList.remove('menu-open');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
            menuLinks.forEach(item => {
                item.style.animation = '';
                item.style.animationDelay = '';
            });
        });
    });
}

/**
 * 3. Scroll Reveal - Triggers premium entrance animations on scroll
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length === 0) return;

    const observerOptions = {
        root: null, // Viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% is visible
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve once shown to prevent redundant calculations
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

/**
 * 4. Responsive Footer Accordions for Mobile Devices
 */
function initFooterAccordions() {
    const accordionHeaders = document.querySelectorAll('.directory-section-title');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            // Only operate accordion menu structure on mobile screens (< 768px)
            if (window.innerWidth > 768) return;

            const section = header.parentElement;
            const isActive = section.classList.contains('active');

            // Close all active sections first for unified accordion look
            document.querySelectorAll('.directory-section').forEach(sec => {
                sec.classList.remove('active');
            });

            // Toggle active state on target section
            if (!isActive) {
                section.classList.add('active');
            }
        });
    });
}

/**
 * 5. Back-to-Top Button with dynamic opacity and smooth return transition
 */
function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * 6. Apple TV+ Show Carousel Overlay Cycle
 */
function initTVCarousel() {
    const shows = [
        { title: 'The Morning Show', quote: 'The truth is the top story. Stream now.' },
        { title: 'Severance', quote: 'The workplace mystery returns. Watch Season 2.' },
        { title: 'Silo', quote: 'Uncover the secrets of the underground. Season 2 now streaming.' },
        { title: 'Ted Lasso', quote: 'Kindness makes a comeback. Stream all episodes.' },
        { title: 'Presumed Innocent', quote: 'A shocking courtroom thriller. Watch now.' },
        { title: 'Shrinking', quote: 'Jimmy is turning grief upside down. Stream now.' },
        { title: 'Foundation', quote: 'The monumental sci-fi saga. Season 3 is coming.' },
        { title: 'Hijack', quote: 'A high-octane real-time thriller. Stream now.' },
        { title: 'Slow Horses', quote: 'They may be slacker spies, but they get the job done.' }
    ];

    const showTitleEl = document.getElementById('tv-show-title');
    const showQuoteEl = document.getElementById('tv-show-quote');
    const dots = document.querySelectorAll('.carousel-indicator-dot');
    const playPauseBtn = document.getElementById('btn-playpause');
    if (!showTitleEl || !showQuoteEl) return;

    let currentIndex = 0;
    let isPlaying = true;
    let rotationInterval;

    const updateCarousel = (index) => {
        currentIndex = index;
        const currentShow = shows[currentIndex];

        // Animate content shift
        const container = showTitleEl.closest('.promo-tv-details');
        if (container) {
            container.style.opacity = '0';
            container.style.transform = 'translateY(8px)';
            container.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

            setTimeout(() => {
                showTitleEl.textContent = currentShow.title;
                showQuoteEl.textContent = currentShow.quote;

                container.style.opacity = '1';
                container.style.transform = 'translateY(0)';
            }, 300);
        }

        // Update dot states
        dots.forEach((dot, idx) => {
            if (idx === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    };

    const startRotation = () => {
        stopRotation();
        rotationInterval = setInterval(() => {
            const nextIndex = (currentIndex + 1) % shows.length;
            updateCarousel(nextIndex);
        }, 4000);
    };

    const stopRotation = () => {
        if (rotationInterval) {
            clearInterval(rotationInterval);
        }
    };

    // Auto rotate on load
    startRotation();

    // Dot indicators manual click triggers
    dots.forEach((dot, index) => {
        dot.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent card clicks
            updateCarousel(index);
            if (isPlaying) {
                startRotation(); // Reset timer
            }
        });
    });

    // Play/Pause button controller
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            isPlaying = !isPlaying;

            if (isPlaying) {
                playPauseBtn.setAttribute('aria-label', 'Pause Slideshow');
                playPauseBtn.innerHTML = `
                    <svg class="icon-pause" width="12" height="12" viewBox="0 0 12 12" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2 1H4V11H2V1ZM8 1H10V11H8V1Z"/>
                    </svg>
                `;
                startRotation();
            } else {
                playPauseBtn.setAttribute('aria-label', 'Play Slideshow');
                playPauseBtn.innerHTML = `
                    <svg class="icon-play" width="12" height="12" viewBox="0 0 12 12" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2 1L10 6L2 11V1Z"/>
                    </svg>
                `;
                stopRotation();
            }
        });
    }
}

/**
 * 7. Lazy Loading for Images/Backgrounds via Observer
 */
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('[data-src]');
    if (lazyImages.length === 0) return;

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.onload = () => img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(image => {
        imageObserver.observe(image);
    });
}

/**
 * 8. Smooth Scrolling and Navigation Target Mapping
 */
function initNavigationScroll() {
    console.log("initNavigationScroll: initialized");
    const navLinks = document.querySelectorAll('.nav-item a, .mobile-nav-item a');
    const scrollIndicator = document.getElementById('scroll-to-macbook');
    const navHeight = 44; // Sticky nav height

    // Maps semantic menu hashes to actual on-page section IDs
    const navMap = {
        '#': 0,
        '#store': '#wwdc26',
        '#mac': '#macbook-air-m5',
        '#ipad': '#promo-ipad-air',
        '#iphone': '#iphone-lineup',
        '#watch': '#promo-watch-series11',
        '#airpods': '#promo-airpods-pro',
        '#tv-home': '#promo-appletv',
        '#entertainment': '#promo-appletv',
        '#accessories': '#promo-airpods-pro',
        '#support': 'footer'
    };

    const scrollToTarget = (targetSelector) => {
        console.log("scrollToTarget: scrolling to", targetSelector);
        let targetEl = null;

        if (targetSelector === 0) {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            return;
        } else {
            targetEl = document.querySelector(targetSelector);
        }

        console.log("scrollToTarget: found targetEl", targetEl);
        if (targetEl) {
            const elementPosition = targetEl.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - navHeight;
            console.log("scrollToTarget: elementPosition =", elementPosition, "offsetPosition =", offsetPosition, "scrollY =", window.scrollY);

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    // Bind navigation links
    console.log("initNavigationScroll: binding links count =", navLinks.length);
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            console.log("initNavigationScroll: clicked link href =", href);
            if (!href || !href.startsWith('#')) return;

            e.preventDefault();
            const targetSelector = navMap[href] || href;
            scrollToTarget(targetSelector);
        });
    });

    // Bind scroll indicator
    if (scrollIndicator) {
        scrollIndicator.style.cursor = 'pointer'; // Ensure pointer indicator shows on hover
        scrollIndicator.addEventListener('click', () => {
            console.log("initNavigationScroll: clicked scrollIndicator");
            scrollToTarget('#macbook-air-m5');
        });
    }
}
