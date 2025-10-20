// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navIcon = document.querySelector('.mobile-menu-btn i[data-lucide]');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            
            // Toggle between menu and X icons using Lucide
            if (navIcon) {
                if (mobileMenu.classList.contains('active')) {
                    navIcon.setAttribute('data-lucide', 'x');
                } else {
                    navIcon.setAttribute('data-lucide', 'menu');
                }
                // Recreate icons to update the display
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            }
        });
    }

    // Close mobile menu when clicking on links
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            if (navIcon) {
                navIcon.classList.remove('active');
            }
        });
    });

    // Accordion functionality
    const accordionTriggers = document.querySelectorAll('.accordion-trigger');
    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const icon = this.querySelector('.accordion-icon');
            
            // Close all other accordions
            accordionTriggers.forEach(otherTrigger => {
                if (otherTrigger !== this) {
                    const otherContent = otherTrigger.nextElementSibling;
                    const otherIcon = otherTrigger.querySelector('.accordion-icon');
                    otherContent.classList.remove('active');
                    if (otherIcon) {
                        otherIcon.classList.remove('active');
                    }
                }
            });
            
            // Toggle current accordion
            content.classList.toggle('active');
            if (icon) {
                icon.classList.toggle('active');
            }
        });
    });

    // Contact form handling
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Basic validation
            const requiredFields = this.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#dc2626';
                } else {
                    field.style.borderColor = '';
                }
            });
            
            if (isValid) {
                // Here you would typically send the data to a server
                console.log('Form data:', data);
                alert('Thank you for your message! We will get back to you within 24 hours.');
                this.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll effect to navigation
    let lastScrollTop = 0;
    const nav = document.querySelector('.nav');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            nav.style.background = 'rgba(253, 252, 248, 0.98)';
            nav.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
        } else {
            nav.style.background = 'rgba(253, 252, 248, 0.95)';
            nav.style.boxShadow = 'none';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });

    // Icon replacement function
    function replaceIcons() {
        // Replace any emoji-like icons with proper SVG icons
        const iconElements = document.querySelectorAll('[data-icon]');
        iconElements.forEach(element => {
            const iconName = element.getAttribute('data-icon');
            // This would be expanded to include actual SVG content
            // For now, we'll ensure proper styling
            element.style.fontFamily = 'inherit';
            element.style.fontSize = 'inherit';
        });
    }

    // Initialize icon replacement
    replaceIcons();
});