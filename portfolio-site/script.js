// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Animate skill bars on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillBars = entry.target.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = width;
                }, 200);
            });
        }
    });
}, observerOptions);

// Observe skills section
const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    observer.observe(skillsSection);
}

// Animate elements on scroll
const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Observe all sections for animation
document.querySelectorAll('section').forEach(section => {
    animateOnScroll.observe(section);
});

// Contact form handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const subject = this.querySelectorAll('input[type="text"]')[1].value;
        const message = this.querySelector('textarea').value;
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Lütfen tüm alanları doldurun.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Lütfen geçerli bir e-posta adresi girin.', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Mesajınız gönderiliyor...', 'info');
        
        setTimeout(() => {
            showNotification('Mesajınız başarıyla gönderildi!', 'success');
            this.reset();
        }, 2000);
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Typing animation for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing animation when page loads
window.addEventListener('load', () => {
    // Code typing animation only
    const codeAnimation = document.querySelector('.code-animation');
    if (codeAnimation) {
        const codeLines = codeAnimation.querySelectorAll('.code-line');
        let currentLineIndex = 0;
        let currentCharIndex = 0;
        
        // Store original text and clear all lines
        codeLines.forEach(line => {
            const originalText = line.textContent;
            line.setAttribute('data-original-text', originalText);
            line.textContent = '';
        });
        
        function typeNextCharacter() {
            if (currentLineIndex >= codeLines.length) {
                // Animation complete
                return;
            }
            
            const currentLine = codeLines[currentLineIndex];
            const lineText = currentLine.getAttribute('data-original-text');
            
            if (currentCharIndex < lineText.length) {
                // Add next character
                currentLine.textContent += lineText[currentCharIndex];
                currentCharIndex++;
                
                // Continue typing
                setTimeout(typeNextCharacter, 100);
            } else {
                // Line complete, move to next line
                currentLineIndex++;
                currentCharIndex = 0;
                
                // Add delay before starting next line
                setTimeout(typeNextCharacter, 300);
            }
        }
        
        // Start the typing animation
        setTimeout(typeNextCharacter, 1000);
    }
});

// Modern scroll effects
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Enhanced parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.3;
        hero.style.transform = `translateY(${rate}px)`;
        
        // Add fade effect based on scroll
        const opacity = Math.max(0.3, 1 - (scrolled / 500));
        hero.style.opacity = opacity;
    }
    
    // Parallax effect for code animation
    const codeAnimation = document.querySelector('.code-animation');
    if (codeAnimation) {
        const rate = scrolled * 0.2;
        codeAnimation.style.transform = `translateY(${rate}px) rotateY(${scrolled * 0.01}deg)`;
    }
    
    // Floating effect for sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        if (rect.top < windowHeight && rect.bottom > 0) {
            const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
            const translateY = Math.sin(progress * Math.PI) * 20;
            section.style.transform = `translateY(${translateY}px)`;
        }
    });
    
    // Scale effect for cards on scroll
    const cards = document.querySelectorAll('.education-card, .experience-item, .project-card, .skill-item');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        if (rect.top < windowHeight && rect.bottom > 0) {
            const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
            const scale = 0.95 + (progress * 0.05);
            card.style.transform = `scale(${scale})`;
        }
    });
    
    // Text reveal effect
    const textElements = document.querySelectorAll('.section-title, .about-text p, .education-description, .experience-description');
    textElements.forEach(element => {
        const rect = element.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        if (rect.top < windowHeight && rect.bottom > 0) {
            const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
            if (progress > 0.3) {
                element.style.opacity = Math.min(1, progress * 2);
                element.style.transform = `translateY(${(1 - progress) * 30}px)`;
            }
        }
    });
    
    // Background color shift effect
    const body = document.body;
    const scrollPercent = scrolled / (document.documentElement.scrollHeight - window.innerHeight);
    const hue = 220 + (scrollPercent * 20); // Subtle color shift
    body.style.setProperty('--scroll-hue', `${hue}deg`);
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add CSS for loading animation
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    body:not(.loaded) {
        overflow: hidden;
    }
    
    body:not(.loaded)::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    body:not(.loaded)::after {
        content: 'KT';
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 3rem;
        font-weight: 700;
        color: white;
        z-index: 10001;
        animation: pulse 1.5s infinite;
    }
    
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
    }
    
    .loaded::before,
    .loaded::after {
        display: none !important;
    }
`;

document.head.appendChild(loadingStyle);

// Add hover effects for project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Enhanced scroll progress indicator
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.appendChild(progressBar);

// Update scroll progress with enhanced effects
window.addEventListener('scroll', () => {
    const scrolled = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = scrolled + '%';
    
    // Add glow effect based on scroll progress
    if (scrolled > 50) {
        progressBar.style.boxShadow = `0 2px 20px rgba(0, 0, 0, 0.3)`;
    } else {
        progressBar.style.boxShadow = `0 2px 10px rgba(0, 0, 0, 0.1)`;
    }
});

// Add theme toggle functionality (optional)
const themeToggle = document.createElement('button');
themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
themeToggle.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #2563eb, #3b82f6);
    color: white;
    border: none;
    cursor: pointer;
    box-shadow: 0 5px 15px rgba(37, 99, 235, 0.3);
    z-index: 1000;
    transition: all 0.3s ease;
`;

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const icon = themeToggle.querySelector('i');
    if (document.body.classList.contains('dark-theme')) {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
});

document.body.appendChild(themeToggle);

// Add dark theme styles
const darkThemeStyle = document.createElement('style');
darkThemeStyle.textContent = `
    .dark-theme {
        background-color: #1a1a1a !important;
        color: #ffffff !important;
    }
    
    .dark-theme .navbar {
        background: rgba(26, 26, 26, 0.95) !important;
    }
    
    .dark-theme .nav-link {
        color: #ffffff !important;
    }
    
    .dark-theme .about,
    .dark-theme .experience,
    .dark-theme .projects {
        background: #1a1a1a !important;
    }
    
    .dark-theme .education,
    .dark-theme .skills,
    .dark-theme .contact {
        background: #2a2a2a !important;
    }
    
    .dark-theme .section-title {
        color: #ffffff !important;
    }
    
    .dark-theme .about-text p,
    .dark-theme .education-description,
    .dark-theme .experience-description,
    .dark-theme .project-content p,
    .dark-theme .contact-info p {
        color: #d1d5db !important;
    }
`;

document.head.appendChild(darkThemeStyle);

// Contact form functionality
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const subject = contactForm.querySelector('input[placeholder="Konu"]').value;
            const message = contactForm.querySelector('textarea').value;
            
            // Validate form
            if (!name || !email || !subject || !message) {
                showNotification('Lütfen tüm alanları doldurun.', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Lütfen geçerli bir e-posta adresi girin.', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Gönderiliyor...';
            submitBtn.disabled = true;
            
            try {
                // Send email using EmailJS or similar service
                // For now, we'll simulate sending and show success message
                await sendEmail(name, email, subject, message);
                
                showNotification('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağım.', 'success');
                contactForm.reset();
                
            } catch (error) {
                showNotification('Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin.', 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});

// Initialize EmailJS
(function() {
    emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
})();

// Email sending function
async function sendEmail(name, email, subject, message) {
    try {
        const templateParams = {
            to_email: 'ktursin@gmail.com',
            from_name: name,
            from_email: email,
            subject: subject,
            message: message
        };
        
        // Send email using EmailJS
        const response = await emailjs.send(
            'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
            'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
            templateParams
        );
        
        console.log('Email sent successfully:', response);
        return response;
        
    } catch (error) {
        console.error('Email sending failed:', error);
        throw error;
    }
}



 