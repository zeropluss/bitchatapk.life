// BitChat APK - Main JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initScrollEffects();
    initDownloadDetection();
    initAnalytics();
    initSEOOptimization();
    initThemeToggle();
    initLogoFallback();
});

// Navigation functionality
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll effects and animations
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// Download detection and platform-specific features
function initDownloadDetection() {
    const downloadBtn = document.querySelector('.download-btn');
    const downloadInfo = document.querySelector('.download-info');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Detect user's platform
            const platform = detectPlatform();
            const downloadUrl = getDownloadUrl(platform);
            
            // Update download info
            if (downloadInfo) {
                updateDownloadInfo(platform);
            }
            
            // Trigger download
            if (downloadUrl) {
                window.open(downloadUrl, '_blank');
            }
        });
    }
}

// Platform detection
function detectPlatform() {
    const userAgent = navigator.userAgent.toLowerCase();
    
    if (/android/.test(userAgent)) {
        return 'android';
    } else if (/iphone|ipad|ipod/.test(userAgent)) {
        return 'ios';
    } else if (/windows/.test(userAgent)) {
        return 'windows';
    } else if (/macintosh|mac os x/.test(userAgent)) {
        return 'mac';
    } else if (/linux/.test(userAgent)) {
        return 'linux';
    }
    
    return 'unknown';
}

// Get download URL based on platform
function getDownloadUrl(platform) {
    const downloadUrls = {
        android: 'https://github.com/permissionlesstech/bitchat-android/releases',
        ios: 'https://testflight.apple.com/join/bitchat-beta',
        windows: 'https://github.com/permissionlesstech/bitchat-android/releases',
        mac: 'https://github.com/permissionlesstech/bitchat-android/releases',
        linux: 'https://github.com/permissionlesstech/bitchat-android/releases'
    };
    
    return downloadUrls[platform] || downloadUrls.android;
}

// Update download information display
function updateDownloadInfo(platform) {
    const platformInfo = {
        android: {
            name: 'Android APK',
            version: 'v0.7.2',
            size: '~10 MB',
            requirements: 'Android 8.0+',
            source: 'GitHub Releases'
        },
        ios: {
            name: 'iOS TestFlight',
            version: 'Beta',
            size: '~15 MB',
            requirements: 'iOS 14.0+',
            source: 'TestFlight'
        },
        windows: {
            name: 'GitHub Releases',
            version: 'v0.7.2',
            size: '~10 MB',
            requirements: 'Manual Download',
            source: 'GitHub'
        },
        mac: {
            name: 'GitHub Releases',
            version: 'v0.7.2',
            size: '~10 MB',
            requirements: 'Manual Download',
            source: 'GitHub'
        },
        linux: {
            name: 'GitHub Releases',
            version: 'v0.7.2',
            size: '~10 MB',
            requirements: 'Manual Download',
            source: 'GitHub'
        }
    };
    
    const info = platformInfo[platform] || platformInfo.android;
    
    // Update DOM elements
    const elements = {
        platformName: document.querySelector('.platform-name'),
        version: document.querySelector('.version-info'),
        size: document.querySelector('.size-info'),
        requirements: document.querySelector('.requirements-info')
    };
    
    if (elements.platformName) elements.platformName.textContent = info.name;
    if (elements.version) elements.version.textContent = info.version;
    if (elements.size) elements.size.textContent = info.size;
    if (elements.requirements) elements.requirements.textContent = info.requirements;
}

// Analytics initialization
function initAnalytics() {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('config', 'G-XXXXXXXXXX', {
            page_title: document.title,
            page_location: window.location.href
        });
    }
    
    // Track download clicks
    document.querySelectorAll('.download-btn, .btn-primary').forEach(btn => {
        btn.addEventListener('click', function() {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'download_click', {
                    event_category: 'engagement',
                    event_label: this.textContent.trim()
                });
            }
        });
    });
    
    // Track scroll depth
    let maxScroll = 0;
    window.addEventListener('scroll', function() {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;
            if (maxScroll % 25 === 0) { // Track at 25%, 50%, 75%, 100%
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'scroll_depth', {
                        event_category: 'engagement',
                        event_label: maxScroll + '%'
                    });
                }
            }
        }
    });
}

// SEO optimization functions
function initSEOOptimization() {
    // Add structured data
    addStructuredData();
    
    // Optimize images
    optimizeImages();
    
    // Add meta tags dynamically if needed
    addDynamicMetaTags();
}

// Add structured data for BitChat APK
function addStructuredData() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "BitChat APK",
        "description": "Decentralized, encrypted Bluetooth mesh messaging app for offline communication without internet or servers.",
        "applicationCategory": "CommunicationApplication",
        "operatingSystem": "Android",
        "operatingSystemVersion": "8.0",
        "softwareVersion": "0.7.2",
        "fileSize": "10MB",
        "downloadUrl": "https://github.com/permissionlesstech/bitchat-android/releases",
        "author": {
            "@type": "Organization",
            "name": "Permissionless Tech",
            "url": "https://github.com/permissionlesstech"
        },
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
        },
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.5",
            "ratingCount": "150"
        },
        "softwareVersion": "0.7.2",
        "dateModified": "2025-07-20",
        "releaseNotes": "https://github.com/permissionlesstech/bitchat-android/releases"
    };
    
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);
}

// Optimize images for better performance
function optimizeImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Add loading="lazy" for images below the fold
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
        
        // Add alt text if missing
        if (!img.hasAttribute('alt')) {
            img.setAttribute('alt', 'BitChat APK - Secure Offline Messaging');
        }
    });
}

// Add dynamic meta tags
function addDynamicMetaTags() {
    // Update meta description based on current page
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        const currentPage = window.location.pathname;
        const descriptions = {
            '/': 'Download BitChat APK - The ultimate offline messaging app with Bluetooth mesh networking, end-to-end encryption, and no internet required.',
            '/download': 'Get BitChat APK for Android - Latest version v0.7.2 with enhanced security features and improved performance.',
            '/features': 'Explore BitChat APK features - Mesh networking, encryption, password-protected rooms, and cross-platform compatibility.',
            '/security': 'BitChat APK Security - Learn about our encryption protocols, privacy features, and security architecture.'
        };
        
        if (descriptions[currentPage]) {
            metaDescription.setAttribute('content', descriptions[currentPage]);
        }
    }
}

// Utility functions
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

// Performance monitoring
function monitorPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                const perfData = performance.getEntriesByType('navigation')[0];
                if (perfData && typeof gtag !== 'undefined') {
                    gtag('event', 'timing_complete', {
                        name: 'load',
                        value: Math.round(perfData.loadEventEnd - perfData.loadEventStart)
                    });
                }
            }, 0);
        });
    }
}

// Theme toggle functionality
function initThemeToggle() {
    const savedTheme = localStorage.getItem('bitchat-theme');
    const defaultTheme = 'dark';
    const currentTheme = savedTheme || defaultTheme;
    
    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // Create theme toggle button
    const themeToggle = document.createElement('button');
    themeToggle.className = 'theme-toggle';
    themeToggle.innerHTML = `
        <svg class="theme-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="1" x2="12" y2="3"/>
            <line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/>
            <line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
    `;
    themeToggle.setAttribute('aria-label', 'Toggle theme');
    themeToggle.setAttribute('title', 'Toggle light/dark theme');
    
    // Add to navigation
    const nav = document.querySelector('.nav');
    if (nav) {
        nav.appendChild(themeToggle);
    }
    
    // Theme toggle functionality
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        console.log('Theme toggle clicked. Current:', currentTheme, 'New:', newTheme);
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('bitchat-theme', newTheme);
        
        // Update button icon
        updateThemeIcon(themeToggle, newTheme);
        
        // Force a repaint to ensure CSS changes are applied
        document.body.offsetHeight;
        
        console.log('Theme switched successfully. DOM theme:', document.documentElement.getAttribute('data-theme'));
    });
    
    // Set initial icon
    updateThemeIcon(themeToggle, currentTheme);
}

function updateThemeIcon(button, theme) {
    const icon = button.querySelector('.theme-icon');
    if (theme === 'light') {
        icon.innerHTML = `
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        `;
    } else {
        icon.innerHTML = `
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="1" x2="12" y2="3"/>
            <line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/>
            <line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        `;
    }
}

// Initialize performance monitoring
monitorPerformance();

// Logo fallback functionality
function initLogoFallback() {
    const logoContainer = document.querySelector('.logo-container');
    if (!logoContainer) return;
    
    const svg = logoContainer.querySelector('.logo-svg');
    const fallback = logoContainer.querySelector('.logo-fallback');
    
    if (svg && fallback) {
        // Check if SVG loaded properly
        setTimeout(() => {
            const svgRect = svg.getBoundingClientRect();
            if (svgRect.width === 0 || svgRect.height === 0) {
                // SVG failed to load, show fallback
                svg.style.display = 'none';
                fallback.style.display = 'flex';
            }
        }, 100);
        
        // Also check for SVG errors
        svg.addEventListener('error', () => {
            svg.style.display = 'none';
            fallback.style.display = 'flex';
        });
    }
}

// Export functions for global access
window.BitChatAPK = {
    detectPlatform,
    getDownloadUrl,
    updateDownloadInfo
}; 