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

// Fade in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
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

// Form submission handler
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const nome = formData.get('nome');
    const telefone = formData.get('telefone');
    const email = formData.get('email');
    const veiculo = formData.get('veiculo');
    const peca = formData.get('peca');
    const mensagem = formData.get('mensagem');
    
    // Create WhatsApp message
    let whatsappMessage = `*Nova Solicitação de Orçamento*%0A%0A`;
    whatsappMessage += `*Nome:* ${nome}%0A`;
    whatsappMessage += `*Telefone:* ${telefone}%0A`;
    if (email) whatsappMessage += `*E-mail:* ${email}%0A`;
    if (veiculo) whatsappMessage += `*Veículo:* ${veiculo}%0A`;
    if (peca) whatsappMessage += `*Peça:* ${peca}%0A`;
    if (mensagem) whatsappMessage += `*Mensagem:* ${mensagem}%0A`;
    whatsappMessage += `%0A_Enviado pelo site_`;
    
    // Open WhatsApp
    window.open(`https://wa.me/5531999347385?text=${whatsappMessage}`, '_blank');
    
    // Show success message
    alert('Redirecionando para o WhatsApp...');
    
    // Reset form
    this.reset();
});

// Add floating animation to cards on hover
document.querySelectorAll('.feature-card, .stat-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Typewriter effect for hero title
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

// Initialize typewriter effect when page loads
window.addEventListener('load', function() {
    const heroTitle = document.querySelector('.hero-title');
    const originalText = heroTitle.textContent;
    typeWriter(heroTitle, originalText, 80);
});

// Add parallax effect to header
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('header');
    const rate = scrolled * -0.5;
    
    if (header) {
        header.style.transform = `translateY(${rate}px)`;
    }
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (element.textContent.includes('+')) {
            element.textContent = Math.floor(current) + '+';
        } else if (element.textContent.includes('★')) {
            element.textContent = current.toFixed(1) + '★';
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Animate counters when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const number = entry.target;
            const text = number.textContent;
            let target = 0;
            
            if (text.includes('15+')) target = 15;
            else if (text.includes('50K+')) target = 50000;
            else if (text.includes('5K+')) target = 5000;
            else if (text.includes('4.8★')) target = 4.8;
            
            if (target > 0) {
                animateCounter(number, target);
                statsObserver.unobserve(entry.target);
            }
        }
    });
});

document.querySelectorAll('.stat-number').forEach(stat => {
    statsObserver.observe(stat);
});

// Add click effect to buttons
document.querySelectorAll('.cta-primary, .keyword-tag').forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect CSS
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add loading screen
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Add search functionality simulation
function simulateSearch() {
    const searchTerms = [
        'peças hyundai bh',
        'autopeças kia',
        'desmanche hyundai',
        'peças originais kia'
    ];
    
    console.log('Termos de busca otimizados:', searchTerms);
}

// Add conversion tracking simulation
function trackConversion(action) {
    console.log(`Conversão registrada: ${action}`);
    // Here you would integrate with Google Analytics, Facebook Pixel, etc.
}

// Track form submissions
document.getElementById('contactForm').addEventListener('submit', function() {
    trackConversion('formulario_enviado');
});

// Track WhatsApp clicks
document.querySelector('.whatsapp-float').addEventListener('click', function() {
    trackConversion('whatsapp_clicado');
});

// Track CTA clicks
document.querySelectorAll('.cta-primary').forEach(cta => {
    cta.addEventListener('click', function() {
        trackConversion('cta_clicado');
    });
});

// Add mobile menu toggle (if needed for future expansion)
function toggleMobileMenu() {
    // Future implementation for mobile navigation
    console.log('Menu mobile toggled');
}

// Add lazy loading for future images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}