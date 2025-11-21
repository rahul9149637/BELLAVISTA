// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Animate hamburger icon
        const spans = mobileMenuToggle.querySelectorAll('span');
        spans[0].style.transform = navLinks.classList.contains('active') 
            ? 'rotate(45deg) translateY(9px)' 
            : 'none';
        spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
        spans[2].style.transform = navLinks.classList.contains('active') 
            ? 'rotate(-45deg) translateY(-9px)' 
            : 'none';
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const spans = mobileMenuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Header scroll effect
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll indicator animation
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    });
}

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe menu items
document.querySelectorAll('.menu-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(item);
});

// Observe gallery items
document.querySelectorAll('.gallery-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'scale(0.9)';
    item.style.transition = `all 0.5s ease ${index * 0.1}s`;
    observer.observe(item);
});

// Observe testimonial cards
document.querySelectorAll('.testimonial-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.2}s`;
    observer.observe(card);
});

// Form validation and submission
const reservationForm = document.getElementById('reservationForm');

if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            guests: document.getElementById('guests').value,
            message: document.getElementById('message').value
        };
        
        // Validate form
        if (!formData.name || !formData.email || !formData.phone || !formData.date || !formData.time || !formData.guests) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Date validation (must be in the future)
        const selectedDate = new Date(formData.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            showNotification('Please select a future date', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Reservation request submitted successfully! We will contact you soon.', 'success');
        reservationForm.reset();
    });
}

// Notification function
function showNotification(message, type) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// Gallery lightbox effect (simple version)
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="${img.src}" alt="${img.alt}">
            </div>
        `;
        
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease-out;
        `;
        
        const content = lightbox.querySelector('.lightbox-content');
        content.style.cssText = `
            position: relative;
            max-width: 90%;
            max-height: 90%;
        `;
        
        const lightboxImg = lightbox.querySelector('img');
        lightboxImg.style.cssText = `
            max-width: 100%;
            max-height: 90vh;
            border-radius: 8px;
        `;
        
        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.style.cssText = `
            position: absolute;
            top: -40px;
            right: 0;
            font-size: 40px;
            color: white;
            cursor: pointer;
            font-weight: 300;
        `;
        
        document.body.appendChild(lightbox);
        
        closeBtn.addEventListener('click', () => {
            lightbox.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => lightbox.remove(), 300);
        });
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.style.animation = 'fadeOut 0.3s ease-out';
                setTimeout(() => lightbox.remove(), 300);
            }
        });
    });
});

// Add fade animations to style
const fadeStyle = document.createElement('style');
fadeStyle.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(fadeStyle);

console.log('Bella Vista Restaurant - Website loaded successfully! 🍝');


// Counter Animation for Hero Stats
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    };
    
    updateCounter();
}

// Trigger counter animation when hero is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.querySelectorAll('.stat-number').forEach(counter => {
                animateCounter(counter);
            });
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const hero = document.querySelector('.hero');
if (hero) {
    heroObserver.observe(hero);
}

// Menu Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const menuCategories = document.querySelectorAll('.menu-category');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        menuCategories.forEach(category => {
            if (filter === 'all') {
                category.style.display = 'block';
                category.style.animation = 'fadeInUp 0.6s ease-out';
            } else {
                const categoryType = category.getAttribute('data-category');
                if (categoryType === filter) {
                    category.style.display = 'block';
                    category.style.animation = 'fadeInUp 0.6s ease-out';
                } else {
                    category.style.display = 'none';
                }
            }
        });
    });
});

// Create Animated Particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: radial-gradient(circle, rgba(255,107,53,0.8), transparent);
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: particleFloat ${Math.random() * 10 + 5}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        particlesContainer.appendChild(particle);
    }
}

// Add particle float animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes particleFloat {
        0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

// Initialize particles
createParticles();

// Add hover effect to menu items
document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Testimonial Card Tilt Effect
document.querySelectorAll('.testimonial-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// Enhanced Form Validation with Visual Feedback
const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'translateX(5px)';
        this.style.borderColor = '#ff6b35';
        this.style.boxShadow = '0 0 15px rgba(255, 107, 53, 0.3)';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'translateX(0)';
        if (this.value) {
            this.style.borderColor = '#27ae60';
        } else {
            this.style.borderColor = '#e0e0e0';
        }
        this.style.boxShadow = 'none';
    });
});

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            top: ${y}px;
            left: ${x}px;
            pointer-events: none;
            animation: ripple 0.6s ease-out;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Cursor Trail Effect
let cursorTrail = [];
const trailLength = 10;

document.addEventListener('mousemove', (e) => {
    cursorTrail.push({ x: e.clientX, y: e.clientY });
    
    if (cursorTrail.length > trailLength) {
        cursorTrail.shift();
    }
    
    // Remove old trail elements
    document.querySelectorAll('.cursor-trail').forEach(el => el.remove());
    
    // Create new trail
    cursorTrail.forEach((pos, index) => {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.cssText = `
            position: fixed;
            width: ${10 - index}px;
            height: ${10 - index}px;
            background: radial-gradient(circle, rgba(255,107,53,${0.5 - index * 0.05}), transparent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${pos.x}px;
            top: ${pos.y}px;
            transform: translate(-50%, -50%);
        `;
        document.body.appendChild(trail);
        
        setTimeout(() => trail.remove(), 100);
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// Easter Egg: Konami Code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Activate special effect
        document.body.style.animation = 'rainbow 2s infinite';
        showNotification('🎉 Secret unlocked! You found the Konami Code!', 'success');
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

// Rainbow animation for easter egg
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

console.log('🍕 Bella Vista - Enhanced Edition Loaded! 🍝');
console.log('💡 Tip: Try the Konami Code for a surprise!');


// Loading Screen
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 1500);
});

// Back to Top Button
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Scroll Progress Bar
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

createScrollProgress();

// Newsletter Form Submission
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (email) {
            showNotification('🎉 Thank you for subscribing! Check your email for exclusive offers.', 'success');
            newsletterForm.reset();
            
            // Confetti effect
            createConfetti();
        }
    });
}

// Confetti Effect
function createConfetti() {
    const colors = ['#ff6b35', '#f7931e', '#ffd700', '#27ae60'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: 50%;
            left: 50%;
            opacity: 1;
            pointer-events: none;
            z-index: 10000;
            animation: confettiFall ${Math.random() * 3 + 2}s ease-out forwards;
        `;
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
}

// Add confetti animation
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        to {
            transform: translate(${Math.random() * 400 - 200}px, ${Math.random() * 600 + 400}px) rotate(${Math.random() * 720}deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// Enhanced Menu Item Click - Add to Cart Simulation
document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', function(e) {
        if (!e.target.closest('.menu-item-price')) return;
        
        const itemName = this.querySelector('h4').textContent;
        const itemPrice = this.querySelector('.menu-item-price').textContent;
        
        // Create floating notification
        const notification = document.createElement('div');
        notification.textContent = `${itemName} - ${itemPrice}`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out, slideOutRight 0.3s ease-out 2.7s;
        `;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
        
        // Add pulse effect to item
        this.style.animation = 'pulse 0.5s ease-out';
        setTimeout(() => {
            this.style.animation = '';
        }, 500);
    });
});

// Lazy Loading Images
const lazyImages = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));

// Keyboard Navigation Enhancement
document.addEventListener('keydown', (e) => {
    // Press 'M' to jump to menu
    if (e.key === 'm' || e.key === 'M') {
        document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Press 'C' to jump to contact
    if (e.key === 'c' || e.key === 'C') {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Press 'H' to jump to home
    if (e.key === 'h' || e.key === 'H') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// Add keyboard shortcuts hint
const addKeyboardHint = () => {
    const hint = document.createElement('div');
    hint.innerHTML = `
        <div style="position: fixed; bottom: 80px; right: 30px; background: rgba(0,0,0,0.8); color: white; padding: 1rem; border-radius: 8px; font-size: 0.85rem; z-index: 998; opacity: 0; transition: opacity 0.3s;" id="keyboardHint">
            <strong>Keyboard Shortcuts:</strong><br>
            H - Home | M - Menu | C - Contact
        </div>
    `;
    document.body.appendChild(hint);
    
    // Show hint on first visit
    setTimeout(() => {
        const hintEl = document.getElementById('keyboardHint');
        if (hintEl && !localStorage.getItem('keyboardHintShown')) {
            hintEl.style.opacity = '1';
            setTimeout(() => {
                hintEl.style.opacity = '0';
                localStorage.setItem('keyboardHintShown', 'true');
            }, 5000);
        }
    }, 3000);
};

addKeyboardHint();

// Smooth Reveal on Scroll for All Sections
const revealSections = document.querySelectorAll('section');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

revealSections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    sectionObserver.observe(section);
});

// Add Sound Effects (Optional - Commented out by default)
/*
const playSound = (soundType) => {
    const sounds = {
        click: 'data:audio/wav;base64,...',
        success: 'data:audio/wav;base64,...'
    };
    
    const audio = new Audio(sounds[soundType]);
    audio.volume = 0.3;
    audio.play().catch(() => {}); // Ignore errors
};

document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => playSound('click'));
});
*/

// Performance Monitoring
const logPerformance = () => {
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
    }
};

window.addEventListener('load', logPerformance);

// Add "View More" functionality for menu items
const addViewMoreButtons = () => {
    document.querySelectorAll('.menu-category').forEach(category => {
        const items = category.querySelectorAll('.menu-item');
        if (items.length > 4) {
            // Hide items after 4th
            items.forEach((item, index) => {
                if (index >= 4) {
                    item.style.display = 'none';
                    item.classList.add('hidden-item');
                }
            });
            
            // Add "View More" button
            const viewMoreBtn = document.createElement('button');
            viewMoreBtn.className = 'btn btn-secondary';
            viewMoreBtn.innerHTML = '<i class="fas fa-plus"></i> View More';
            viewMoreBtn.style.marginTop = '1rem';
            
            viewMoreBtn.addEventListener('click', function() {
                const hiddenItems = category.querySelectorAll('.hidden-item');
                hiddenItems.forEach(item => {
                    item.style.display = 'flex';
                    item.classList.remove('hidden-item');
                });
                this.remove();
            });
            
            category.querySelector('.menu-items').appendChild(viewMoreBtn);
        }
    });
};

// Uncomment to enable view more functionality
// addViewMoreButtons();

// Add Interactive Hover Sound (Subtle)
let hoverSoundEnabled = false;

document.querySelectorAll('.menu-item, .btn, .gallery-item').forEach(element => {
    element.addEventListener('mouseenter', () => {
        if (hoverSoundEnabled) {
            // Create subtle hover feedback
            element.style.transition = 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)';
        }
    });
});

// Add "Share" functionality
const addShareButton = () => {
    const shareBtn = document.createElement('button');
    shareBtn.innerHTML = '<i class="fas fa-share-alt"></i>';
    shareBtn.className = 'share-btn';
    shareBtn.style.cssText = `
        position: fixed;
        bottom: 90px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        transition: all 0.3s ease;
        z-index: 999;
    `;
    
    shareBtn.addEventListener('click', async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Bella Vista Restaurant',
                    text: 'Check out this amazing Italian restaurant!',
                    url: window.location.href
                });
            } catch (err) {
                console.log('Share cancelled');
            }
        } else {
            // Fallback: Copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            showNotification('Link copied to clipboard!', 'success');
        }
    });
    
    shareBtn.addEventListener('mouseenter', () => {
        shareBtn.style.transform = 'translateY(-5px)';
    });
    
    shareBtn.addEventListener('mouseleave', () => {
        shareBtn.style.transform = 'translateY(0)';
    });
    
    document.body.appendChild(shareBtn);
};

addShareButton();

console.log('🎨 Bella Vista - Ultra Enhanced Edition Loaded!');
console.log('⌨️  Keyboard Shortcuts: H (Home) | M (Menu) | C (Contact)');
console.log('🎮 Try the Konami Code for a surprise!');


// Live Stats Counter Animation
const animateStatsCounter = () => {
    const statValues = document.querySelectorAll('.stat-value');
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseFloat(entry.target.getAttribute('data-count'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        if (target > 100) {
                            entry.target.textContent = Math.floor(current).toLocaleString();
                        } else {
                            entry.target.textContent = current.toFixed(1);
                        }
                        requestAnimationFrame(updateCounter);
                    } else {
                        if (target > 100) {
                            entry.target.textContent = target.toLocaleString() + '+';
                        } else {
                            entry.target.textContent = target.toFixed(1);
                        }
                    }
                };
                
                updateCounter();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statValues.forEach(stat => statsObserver.observe(stat));
};

animateStatsCounter();

// Live Chat Widget
const chatButton = document.getElementById('chatButton');
const chatWindow = document.getElementById('chatWindow');
const chatClose = document.getElementById('chatClose');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatMessages = document.getElementById('chatMessages');

let chatOpen = false;

chatButton.addEventListener('click', () => {
    chatOpen = !chatOpen;
    if (chatOpen) {
        chatWindow.classList.add('active');
        document.querySelector('.chat-badge').style.display = 'none';
    } else {
        chatWindow.classList.remove('active');
    }
});

chatClose.addEventListener('click', () => {
    chatWindow.classList.remove('active');
    chatOpen = false;
});

// Quick Replies
document.querySelectorAll('.quick-reply').forEach(button => {
    button.addEventListener('click', function() {
        const message = this.getAttribute('data-message');
        sendMessage(message, true);
    });
});

// Send Message Function
function sendMessage(text, isUser = true) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${isUser ? 'user-message' : 'bot-message'}`;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas ${isUser ? 'fa-user' : 'fa-robot'}"></i>
        </div>
        <div class="message-content">
            <p>${text}</p>
            <span class="message-time">${time}</span>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Auto-reply from bot
    if (isUser) {
        setTimeout(() => {
            const responses = {
                'I want to make a reservation': 'Great! You can make a reservation by filling out our contact form or calling us at +91 9122267302. What date would you prefer?',
                'What are your opening hours?': 'We\'re open Monday-Friday: 11:00 AM - 10:00 PM, and Saturday-Sunday: 12:00 PM - 11:00 PM. Looking forward to seeing you!',
                'Do you have vegetarian options?': 'Absolutely! We have many delicious vegetarian options including Margherita Pizza, Caprese Salad, Penne Arrabbiata, and more. Check our menu for details!'
            };
            
            const reply = responses[text] || 'Thank you for your message! Our team will get back to you shortly. You can also call us at +91 9122267302 for immediate assistance.';
            sendMessage(reply, false);
        }, 1000);
    }
}

// Chat Send Button
chatSend.addEventListener('click', () => {
    const message = chatInput.value.trim();
    if (message) {
        sendMessage(message, true);
        chatInput.value = '';
    }
});

// Chat Enter Key
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        chatSend.click();
    }
});

// Promo Popup
const promoPopup = document.getElementById('promoPopup');
const promoClose = document.getElementById('promoClose');

// Show promo after 5 seconds (only once per session)
setTimeout(() => {
    if (!sessionStorage.getItem('promoShown')) {
        promoPopup.classList.add('active');
        sessionStorage.setItem('promoShown', 'true');
    }
}, 5000);

promoClose.addEventListener('click', () => {
    promoPopup.classList.remove('active');
});

// Close promo when clicking outside
promoPopup.addEventListener('click', (e) => {
    if (e.target === promoPopup) {
        promoPopup.classList.remove('active');
    }
});

// Instagram Feed Interaction
document.querySelectorAll('.instagram-item').forEach(item => {
    item.addEventListener('click', function() {
        // Simulate opening Instagram
        const heartCount = this.querySelector('.instagram-stats span:first-child');
        const currentLikes = parseInt(heartCount.textContent.replace(/[^0-9.]/g, ''));
        heartCount.innerHTML = `<i class="fas fa-heart"></i> ${(currentLikes + 0.1).toFixed(1)}K`;
        
        // Add animation
        this.style.animation = 'pulse 0.5s ease-out';
        setTimeout(() => {
            this.style.animation = '';
        }, 500);
        
        showNotification('❤️ Liked! Follow us on Instagram @bellavista_restaurant', 'success');
    });
});

// Copy Promo Code
document.querySelector('.promo-code span')?.addEventListener('click', function() {
    const code = this.textContent;
    navigator.clipboard.writeText(code);
    showNotification('✅ Promo code copied: ' + code, 'success');
    
    // Visual feedback
    this.style.transform = 'scale(1.1)';
    setTimeout(() => {
        this.style.transform = 'scale(1)';
    }, 200);
});

// Add Weather Widget (Optional)
const addWeatherWidget = () => {
    const weatherWidget = document.createElement('div');
    weatherWidget.style.cssText = `
        position: fixed;
        top: 100px;
        left: 20px;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        padding: 1rem;
        border-radius: 12px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.1);
        z-index: 998;
        min-width: 150px;
    `;
    
    weatherWidget.innerHTML = `
        <div style="text-align: center;">
            <i class="fas fa-sun" style="font-size: 2rem; color: #f7931e;"></i>
            <p style="margin: 0.5rem 0 0 0; font-weight: 600;">Bhopal</p>
            <p style="margin: 0.3rem 0 0 0; font-size: 1.5rem; font-weight: 700; color: #ff6b35;">28°C</p>
            <p style="margin: 0.3rem 0 0 0; font-size: 0.85rem; color: #7f8c8d;">Perfect dining weather!</p>
        </div>
    `;
    
    document.body.appendChild(weatherWidget);
    
    // Hide on mobile
    if (window.innerWidth < 768) {
        weatherWidget.style.display = 'none';
    }
};

addWeatherWidget();

// Add Typing Indicator for Chat
function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message bot-message typing-indicator';
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <p style="padding: 0.5rem 1rem;">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </p>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    return typingDiv;
}

// Add typing animation CSS
const typingStyle = document.createElement('style');
typingStyle.textContent = `
    .typing-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        background: #999;
        border-radius: 50%;
        margin: 0 2px;
        animation: typingDot 1.4s infinite;
    }
    
    .typing-dot:nth-child(2) {
        animation-delay: 0.2s;
    }
    
    .typing-dot:nth-child(3) {
        animation-delay: 0.4s;
    }
    
    @keyframes typingDot {
        0%, 60%, 100% {
            transform: translateY(0);
        }
        30% {
            transform: translateY(-10px);
        }
    }
`;
document.head.appendChild(typingStyle);

// Add Voice Search (Optional)
const addVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window) {
        const recognition = new webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        
        const voiceBtn = document.createElement('button');
        voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
        voiceBtn.style.cssText = `
            position: fixed;
            bottom: 150px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #e74c3c, #c0392b);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            transition: all 0.3s ease;
            z-index: 999;
        `;
        
        voiceBtn.addEventListener('click', () => {
            recognition.start();
            voiceBtn.style.background = 'linear-gradient(135deg, #27ae60, #229954)';
            voiceBtn.innerHTML = '<i class="fas fa-microphone-slash"></i>';
        });
        
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            showNotification('🎤 You said: ' + transcript, 'success');
            
            // Process voice command
            if (transcript.toLowerCase().includes('menu')) {
                document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
            } else if (transcript.toLowerCase().includes('contact')) {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }
        };
        
        recognition.onend = () => {
            voiceBtn.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
            voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
        };
        
        document.body.appendChild(voiceBtn);
    }
};

// Uncomment to enable voice search
// addVoiceSearch();

// Add Print Menu Button
const addPrintButton = () => {
    const printBtn = document.createElement('button');
    printBtn.innerHTML = '<i class="fas fa-print"></i> Print Menu';
    printBtn.className = 'btn btn-secondary';
    printBtn.style.cssText = `
        position: fixed;
        bottom: 210px;
        right: 30px;
        z-index: 999;
        padding: 0.8rem 1.2rem;
        font-size: 0.9rem;
    `;
    
    printBtn.addEventListener('click', () => {
        window.print();
    });
    
    document.body.appendChild(printBtn);
};

addPrintButton();

// Add Scroll Animations for Stats
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.stat-box, .feature-card, .instagram-item');
    
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s ease ${index * 0.1}s`;
    });
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(el => scrollObserver.observe(el));
};

animateOnScroll();

console.log('🚀 Bella Vista - ULTIMATE Edition Loaded!');
console.log('💬 Live Chat: Click the chat button to get started');
console.log('🎁 Promo Code: BELLA15 for 15% off');
console.log('⌨️  Shortcuts: H (Home) | M (Menu) | C (Contact)');


// ============================================
// RESERVATION SYSTEM WITH EMAIL NOTIFICATIONS
// ============================================

// Configuration - REPLACE WITH YOUR EMAIL
const ADMIN_EMAIL = 'rahulbellavista11@gmail.com'; // Your email to receive notifications
const RESTAURANT_PHONE = '+91 9122267302';

// Initialize EmailJS (You need to set this up at emailjs.com)
// Steps to setup:
// 1. Go to https://www.emailjs.com/
// 2. Create a free account
// 3. Add an email service (Gmail recommended)
// 4. Create an email template
// 5. Get your Public Key and replace below

const EMAILJS_CONFIG = {
    serviceID: 'service_6267j38',           // Your Service ID
    templateID: '_ejs-test-mail-service_',  // Your Template ID (Working!)
    publicKey: '61Xjrt13AjsE3vh61'          // Your Public Key
};

// Reservation Storage
class ReservationManager {
    constructor() {
        this.storageKey = 'bellavista_reservations';
    }
    
    // Save reservation
    save(reservation) {
        const reservations = this.getAll();
        reservation.id = 'RES-' + Date.now();
        reservation.timestamp = new Date().toISOString();
        reservation.status = 'pending';
        reservations.push(reservation);
        localStorage.setItem(this.storageKey, JSON.stringify(reservations));
        return reservation;
    }
    
    // Get all reservations
    getAll() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    }
    
    // Delete reservation
    delete(id) {
        let reservations = this.getAll();
        reservations = reservations.filter(r => r.id !== id);
        localStorage.setItem(this.storageKey, JSON.stringify(reservations));
    }
    
    // Clear all
    clearAll() {
        localStorage.removeItem(this.storageKey);
    }
    
    // Get statistics
    getStats() {
        const reservations = this.getAll();
        const today = new Date().toDateString();
        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        
        return {
            total: reservations.length,
            today: reservations.filter(r => new Date(r.timestamp).toDateString() === today).length,
            week: reservations.filter(r => new Date(r.timestamp) >= weekAgo).length
        };
    }
    
    // Export to CSV
    exportCSV() {
        const reservations = this.getAll();
        if (reservations.length === 0) {
            alert('No reservations to export');
            return;
        }
        
        const headers = ['ID', 'Name', 'Email', 'Phone', 'Date', 'Time', 'Guests', 'Message', 'Timestamp'];
        const rows = reservations.map(r => [
            r.id,
            r.name,
            r.email,
            r.phone,
            r.date,
            r.time,
            r.guests,
            r.message || 'N/A',
            new Date(r.timestamp).toLocaleString()
        ]);
        
        let csv = headers.join(',') + '\n';
        rows.forEach(row => {
            csv += row.map(cell => `"${cell}"`).join(',') + '\n';
        });
        
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bella-vista-reservations-${Date.now()}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
    }
}

const reservationManager = new ReservationManager();

// Enhanced Form Submission
console.log('🔍 Looking for reservation form...');
const reservationFormElement = document.getElementById('reservationForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

console.log('Form element:', reservationFormElement);
console.log('Form status element:', formStatus);
console.log('Submit button:', submitBtn);

if (reservationFormElement) {
    console.log('✅ Reservation form found! Attaching event listener...');
    reservationFormElement.addEventListener('submit', async (e) => {
        console.log('🚀 Form submitted!');
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            guests: document.getElementById('guests').value,
            message: document.getElementById('message').value.trim()
        };
        
        console.log('📋 Form data collected:', formData);
        
        // Validate
        if (!validateReservation(formData)) {
            console.log('❌ Validation failed');
            return;
        }
        
        console.log('✅ Validation passed');
        
        // Show loading
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Create reservation object
        const savedReservation = {
            id: 'RES-' + Date.now(),
            timestamp: new Date().toISOString(),
            status: 'pending',
            ...formData
        };
        
        console.log('📦 Reservation object created:', savedReservation);
        
        // Try to save to local storage (optional)
        try {
            reservationManager.save(formData);
            console.log('💾 Saved to localStorage');
        } catch (storageError) {
            console.warn('⚠️ LocalStorage blocked, but continuing...', storageError);
        }
        
        // Send email using EmailJS directly
        console.log('📧 Preparing to send email...');
        console.log('Service ID:', EMAILJS_CONFIG.serviceID);
        console.log('Template ID:', EMAILJS_CONFIG.templateID);
        console.log('Admin Email:', ADMIN_EMAIL);
        
        const emailParams = {
            to_email: ADMIN_EMAIL,
            from_name: 'Bella Vista Reservation System',
            message: `
🎉 NEW RESERVATION!

Booking ID: ${savedReservation.id}
Time: ${new Date(savedReservation.timestamp).toLocaleString()}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CUSTOMER DETAILS:
Name: ${savedReservation.name}
Email: ${savedReservation.email}
Phone: ${savedReservation.phone}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RESERVATION:
Date: ${savedReservation.date}
Time: ${savedReservation.time}
Guests: ${savedReservation.guests}

Special Requests: ${savedReservation.message || 'None'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Call: ${savedReservation.phone}
Email: ${savedReservation.email}
            `
        };
        
        console.log('📧 Email params:', emailParams);
        
        try {
            console.log('🚀 Sending email via EmailJS...');
            
            const response = await emailjs.send(
                EMAILJS_CONFIG.serviceID,
                EMAILJS_CONFIG.templateID,
                emailParams
            );
            
            console.log('✅ Email sent successfully!', response);
            
            // Show success message
            showFormStatus('success', `
                ✅ Reservation Confirmed!<br>
                <strong>Booking ID: ${savedReservation.id}</strong><br>
                📧 Email sent to: ${ADMIN_EMAIL}<br>
                We'll contact you at ${formData.phone} within 24 hours.
            `);
            
            // Reset form
            reservationFormElement.reset();
            
            // Show confetti
            createConfetti();
            
            // Update admin panel if open
            try {
                updateAdminPanel();
            } catch (e) {
                console.warn('Admin panel update skipped');
            }
            
        } catch (error) {
            console.error('❌ Email sending failed:', error);
            console.error('Error details:', error.text || error.message);
            
            showFormStatus('error', `
                ❌ Email sending failed!<br>
                Error: ${error.text || error.message || 'Unknown error'}<br>
                Your booking ID: ${savedReservation.id}<br>
                Please call us at ${RESTAURANT_PHONE} to confirm.
            `);
        } finally {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
}

// Validate Reservation
function validateReservation(data) {
    console.log('🔍 Validating form data...');
    
    // Name validation
    if (!data.name || data.name.length < 2) {
        console.log('❌ Name validation failed:', data.name);
        showFormStatus('error', '❌ Please enter a valid name (minimum 2 characters)');
        return false;
    }
    console.log('✅ Name valid:', data.name);
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        console.log('❌ Email validation failed:', data.email);
        showFormStatus('error', '❌ Please enter a valid email address');
        return false;
    }
    console.log('✅ Email valid:', data.email);
    
    // Phone validation
    const phoneRegex = /^[\d\s\+\-\(\)]+$/;
    if (!data.phone || !phoneRegex.test(data.phone) || data.phone.replace(/\D/g, '').length < 10) {
        console.log('❌ Phone validation failed:', data.phone);
        showFormStatus('error', '❌ Please enter a valid phone number (minimum 10 digits)');
        return false;
    }
    console.log('✅ Phone valid:', data.phone);
    
    // Date validation
    if (!data.date) {
        console.log('❌ Date not selected');
        showFormStatus('error', '❌ Please select a date');
        return false;
    }
    
    const selectedDate = new Date(data.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        showFormStatus('error', '❌ Please select a future date');
        return false;
    }
    
    // Check if date is too far in future (6 months)
    const sixMonthsLater = new Date();
    sixMonthsLater.setMonth(sixMonthsLater.getMonth() + 6);
    if (selectedDate > sixMonthsLater) {
        showFormStatus('error', '❌ Reservations can only be made up to 6 months in advance');
        return false;
    }
    
    return true;
}

// Show Form Status
function showFormStatus(type, message) {
    formStatus.className = `form-status ${type}`;
    formStatus.innerHTML = message;
    formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    if (type === 'success') {
        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 10000);
    }
}

// Send Email Notification to Admin
async function sendEmailNotification(reservation) {
    // Using EmailJS with proper template parameters
    const templateParams = {
        to_email: ADMIN_EMAIL,
        from_name: 'Bella Vista Reservation System',
        message: `
🎉 NEW RESERVATION RECEIVED!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 BOOKING DETAILS:
Booking ID: ${reservation.id}
Received: ${new Date(reservation.timestamp).toLocaleString()}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 CUSTOMER INFORMATION:
Name: ${reservation.name}
Email: ${reservation.email}
Phone: ${reservation.phone}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📅 RESERVATION DETAILS:
Date: ${reservation.date}
Time: ${reservation.time}
Number of Guests: ${reservation.guests}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💬 SPECIAL REQUESTS:
${reservation.message || 'None'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚡ QUICK ACTIONS:
📞 Call: ${reservation.phone}
📧 Email: ${reservation.email}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Best regards,
Bella Vista Reservation System
        `
    };
    
    console.log('📧 Sending admin notification to:', ADMIN_EMAIL);
    console.log('Template params:', templateParams);
    
    try {
        const response = await emailjs.send(
            EMAILJS_CONFIG.serviceID,
            EMAILJS_CONFIG.templateID,
            templateParams
        );
        console.log('✅ Email sent successfully:', response);
        return response;
    } catch (error) {
        console.error('❌ Email sending failed:', error);
        throw error;
    }
}

// Send Confirmation Email to Customer
async function sendCustomerConfirmation(reservation) {
    const templateParams = {
        to_email: reservation.email,
        from_name: 'Bella Vista Restaurant',
        message: `
Dear ${reservation.name},

Thank you for choosing Bella Vista! 🍕

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ YOUR RESERVATION IS CONFIRMED

Booking ID: ${reservation.id}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📅 RESERVATION DETAILS:
Date: ${reservation.date}
Time: ${reservation.time}
Number of Guests: ${reservation.guests}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📍 LOCATION:
Bella Vista Restaurant
Minal Shopping Street
Bhopal, Madhya Pradesh

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📞 CONTACT US:
Phone: ${RESTAURANT_PHONE}
Email: ${ADMIN_EMAIL}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⏰ IMPORTANT:
We will contact you within 24 hours to confirm your reservation.

If you need to make any changes, please contact us immediately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

We look forward to serving you!

Best regards,
Bella Vista Team

🍝 Authentic Italian Cuisine Since 1995
        `
    };
    
    console.log('📧 Sending customer confirmation to:', reservation.email);
    
    try {
        const response = await emailjs.send(
            EMAILJS_CONFIG.serviceID,
            EMAILJS_CONFIG.templateID,
            templateParams
        );
        console.log('✅ Customer email sent successfully:', response);
        return response;
    } catch (error) {
        console.error('❌ Customer email failed:', error);
        // Don't throw error for customer email - admin email is more important
        return null;
    }
}

// ============================================
// ADMIN PANEL
// ============================================

const adminPanelBtn = document.getElementById('adminPanelBtn');
const adminModal = document.getElementById('adminModal');
const adminClose = document.getElementById('adminClose');
const exportBtn = document.getElementById('exportBtn');
const clearBtn = document.getElementById('clearBtn');

// Open Admin Panel
adminPanelBtn.addEventListener('click', () => {
    adminModal.classList.add('active');
    updateAdminPanel();
});

// Close Admin Panel
adminClose.addEventListener('click', () => {
    adminModal.classList.remove('active');
});

// Close on outside click
adminModal.addEventListener('click', (e) => {
    if (e.target === adminModal) {
        adminModal.classList.remove('active');
    }
});

// Update Admin Panel
function updateAdminPanel() {
    const stats = reservationManager.getStats();
    
    // Update stats
    document.getElementById('todayReservations').textContent = stats.today;
    document.getElementById('weekReservations').textContent = stats.week;
    document.getElementById('totalReservations').textContent = stats.total;
    
    // Update reservations list
    const reservationsList = document.getElementById('reservationsList');
    const reservations = reservationManager.getAll().reverse(); // Show newest first
    
    if (reservations.length === 0) {
        reservationsList.innerHTML = '<p class="no-reservations">No reservations yet</p>';
        return;
    }
    
    reservationsList.innerHTML = reservations.map(r => `
        <div class="reservation-card">
            <div class="reservation-header">
                <span class="reservation-id">${r.id}</span>
                <span class="reservation-date-badge">
                    ${new Date(r.timestamp).toLocaleDateString()}
                </span>
            </div>
            <div class="reservation-details">
                <div class="detail-item">
                    <i class="fas fa-user"></i>
                    <span><strong>Name:</strong> ${r.name}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-envelope"></i>
                    <span><strong>Email:</strong> ${r.email}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-phone"></i>
                    <span><strong>Phone:</strong> ${r.phone}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-calendar"></i>
                    <span><strong>Date:</strong> ${r.date}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-clock"></i>
                    <span><strong>Time:</strong> ${r.time}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-users"></i>
                    <span><strong>Guests:</strong> ${r.guests}</span>
                </div>
            </div>
            ${r.message ? `<div style="margin-top: 1rem; padding: 0.8rem; background: #f5f5f5; border-radius: 8px;">
                <strong><i class="fas fa-comment"></i> Special Requests:</strong><br>
                ${r.message}
            </div>` : ''}
            <div class="reservation-actions">
                <button class="btn-call" onclick="window.location.href='tel:${r.phone}'">
                    <i class="fas fa-phone"></i> Call
                </button>
                <button class="btn-email" onclick="window.location.href='mailto:${r.email}'">
                    <i class="fas fa-envelope"></i> Email
                </button>
                <button class="btn-delete" onclick="deleteReservation('${r.id}')">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `).join('');
}

// Delete Reservation
window.deleteReservation = function(id) {
    if (confirm('Are you sure you want to delete this reservation?')) {
        reservationManager.delete(id);
        updateAdminPanel();
        showNotification('Reservation deleted', 'success');
    }
};

// Export CSV
exportBtn.addEventListener('click', () => {
    reservationManager.exportCSV();
});

// Clear All
clearBtn.addEventListener('click', () => {
    if (confirm('⚠️ Are you sure you want to delete ALL reservations? This cannot be undone!')) {
        if (confirm('Really sure? This will permanently delete all reservation data!')) {
            reservationManager.clearAll();
            updateAdminPanel();
            showNotification('All reservations cleared', 'success');
        }
    }
});

// Keyboard shortcut to open admin panel (Ctrl+Shift+A)
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        adminPanelBtn.click();
    }
});

console.log('📋 Reservation System Loaded!');
console.log('🔑 Admin Panel: Click the shield icon (bottom left) or press Ctrl+Shift+A');
console.log('📧 Configure EmailJS at https://www.emailjs.com/ for email notifications');
