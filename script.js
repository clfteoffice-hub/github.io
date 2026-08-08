/* ========================================
   LTC - Vocational Center for Learning, Testing and Excellence
   JavaScript Functions
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initMobileMenu();
    initStickyNavbar();
    initScrollAnimations();
    initScrollTop();
    initThemeToggle();
    initCounters();
    initCertificationFilter();
    initRegistrationForm();
    initContactForm();
});

/* ========================================
   MOBILE MENU
   ======================================== */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

/* ========================================
   STICKY NAVBAR
   ======================================== */
function initStickyNavbar() {
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
}

/* ========================================
   SCROLL ANIMATIONS
   ======================================== */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .stagger-children');
    
    if (animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animatedElements.forEach(el => observer.observe(el));
    }
}

/* ========================================
   SCROLL TO TOP
   ======================================== */
function initScrollTop() {
    const scrollTopBtn = document.querySelector('.scroll-top');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('active');
            } else {
                scrollTopBtn.classList.remove('active');
            }
        });
        
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/* ========================================
   DARK/LIGHT MODE TOGGLE
   ======================================== */
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    
    if (themeToggle) {
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('ltc-theme');
        if (savedTheme) {
            document.documentElement.setAttribute('data-theme', savedTheme);
            updateThemeIcon(savedTheme);
        }
        
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('ltc-theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }
}

function updateThemeIcon(theme) {
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.innerHTML = theme === 'dark' ? '☀️' : '🌙';
    }
}

/* ========================================
   ANIMATED COUNTERS
   ======================================== */
function initCounters() {
    const counters = document.querySelectorAll('.counter-number');
    
    if (counters.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // 60fps
                    
                    let current = 0;
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target + '+';
                        }
                    };
                    
                    updateCounter();
                    observer.unobserve(counter);
                }
            });
        }, {
            threshold: 0.5
        });
        
        counters.forEach(counter => observer.observe(counter));
    }
}

/* ========================================
   CERTIFICATION FILTER
   ======================================== */
function initCertificationFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const certificationCards = document.querySelectorAll('.certification-card');
    
    if (filterBtns.length > 0 && certificationCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                certificationCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filterValue === 'all' || category === filterValue) {
                        card.classList.remove('hidden');
                        card.style.animation = 'fadeInUp 0.5s ease';
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    }
}

/* ========================================
   REGISTRATION FORM
   ======================================== */
function initRegistrationForm() {
    const form = document.getElementById('registration-form');
    const programCategory = document.getElementById('program-category');
    const specificProgram = document.getElementById('specific-program');
    const successPopup = document.querySelector('.success-popup');
    const closePopupBtn = document.querySelector('.close-popup');
    
    // Program data for dynamic dropdown
    const programs = {
        'digital-skills': [
            'Basic Computer Literacy',
            'Microsoft Office Mastery',
            'Digital Marketing Fundamentals',
            'Social Media Management'
        ],
        'ai-technology': [
            'Introduction to AI',
            'Machine Learning Basics',
            'Python for AI',
            'AI Ethics & Governance'
        ],
        'web-development': [
            'HTML & CSS Fundamentals',
            'JavaScript Essentials',
            'React Development',
            'Full Stack Web Development'
        ],
        'data-analysis': [
            'Excel for Data Analysis',
            'SQL Database Management',
            'Data Visualization with Tableau',
            'Business Intelligence'
        ],
        'entrepreneurship': [
            'Business Planning',
            'Financial Literacy',
            'Startup Fundamentals',
            'E-commerce Development'
        ],
        'communication': [
            'Professional Communication',
            'Public Speaking',
            'Leadership Skills',
            'Customer Service Excellence'
        ],
        'it-certifications': [
            'CompTIA A+',
            'CCNA Networking',
            'AWS Cloud Practitioner',
            'CompTIA Security+'
        ],
        'business-certifications': [
            'PMP Certification Prep',
            'Digital Marketing Certified',
            'Google Analytics',
            'Agile & Scrum Master'
        ],
        'english-toefl': [
            'TOEFL iBT Preparation',
            'TOEFL Practice Tests',
            'TOEFL Speaking Focus',
            'TOEFL Writing Focus'
        ],
        'english-ielts': [
            'IELTS Academic Preparation',
            'IELTS General Training',
            'IELTS Speaking Mastery',
            'IELTS Writing Mastery'
        ]
    };
    
    if (programCategory && specificProgram) {
        // Update specific program dropdown when category changes
        programCategory.addEventListener('change', function() {
            const selectedCategory = this.value;
            
            // Clear current options
            specificProgram.innerHTML = '<option value="">Select a Program</option>';
            
            if (selectedCategory && programs[selectedCategory]) {
                programs[selectedCategory].forEach(program => {
                    const option = document.createElement('option');
                    option.value = program.toLowerCase().replace(/\s+/g, '-');
                    option.textContent = program;
                    specificProgram.appendChild(option);
                });
            }
        });
    }
    
    // Form validation and submission
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (validateRegistrationForm()) {
                // Show success popup
                if (successPopup) {
                    successPopup.classList.add('active');
                }
                
                // Reset form
                form.reset();
                
                // Close popup after 5 seconds
                setTimeout(() => {
                    if (successPopup) {
                        successPopup.classList.remove('active');
                    }
                }, 5000);
            }
        });
        
        // Real-time validation
        const inputs = form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });
        });
    }
    
    // Close popup button
    if (closePopupBtn && successPopup) {
        closePopupBtn.addEventListener('click', function() {
            successPopup.classList.remove('active');
        });
        
        successPopup.addEventListener('click', function(e) {
            if (e.target === successPopup) {
                successPopup.classList.remove('active');
            }
        });
    }
}

function validateRegistrationForm() {
    const form = document.getElementById('registration-form');
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Remove previous error
    field.classList.remove('error');
    const errorElement = field.nextElementSibling;
    if (errorElement && errorElement.classList.contains('error-message')) {
        errorElement.style.display = 'none';
    }
    
    // Check required
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Validate email
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Validate phone
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }
    
    // Show error
    if (!isValid) {
        field.classList.add('error');
        if (errorElement && errorElement.classList.contains('error-message')) {
            errorElement.textContent = errorMessage;
            errorElement.style.display = 'block';
        }
    }
    
    return isValid;
}

/* ========================================
   CONTACT FORM
   ======================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm()) {
                // Show success message
                alert('Thank you for your message! We will get back to you soon.');
                
                // Reset form
                form.reset();
            }
        });
        
        // Real-time validation
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateContactField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateContactField(this);
                }
            });
        });
    }
}

function validateContactForm() {
    const form = document.getElementById('contact-form');
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateContactField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateContactField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Remove previous error
    field.classList.remove('error');
    
    // Check required
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Validate email
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Show error
    if (!isValid) {
        field.classList.add('error');
    }
    
    return isValid;
}

/* ========================================
   NEWSLETTER SUBSCRIPTION
   ======================================== */
function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            if (email) {
                alert('Thank you for subscribing to our newsletter!');
                this.reset();
            }
        });
    }
}

/* ========================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ======================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});
