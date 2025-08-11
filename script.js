// Smooth scroll para seções
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Animação de fade-in quando elementos entram na viewport
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observar seções para animação
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Observar cards para animação
    const cards = document.querySelectorAll('.competitor-card, .suggestion-card, .strategy-card, .summary-point, .testimonial-card');
    cards.forEach(card => {
        observer.observe(card);
    });
}

// Contador animado para números de sucesso
function animateCounters() {
    const counters = document.querySelectorAll('.number-card h3');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
        const suffix = counter.textContent.replace(/[\d]/g, '');
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target + suffix;
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current) + suffix;
            }
        }, 20);
    });
}

// Observar seção de números para iniciar animação
function observeNumbers() {
    const numbersSection = document.querySelector('.success-numbers');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    if (numbersSection) {
        observer.observe(numbersSection);
    }
}

// Formulário de contato
function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Coletar dados do formulário
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Validação básica
            if (!data.name || !data.email || !data.phone) {
                alert('Por favor, preencha todos os campos obrigatórios.');
                return;
            }
            
            // Validação de email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                alert('Por favor, insira um email válido.');
                return;
            }
            
            // Simular envio (aqui você integraria com um backend real)
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;
            
            // Simular delay de envio
            setTimeout(() => {
                // Criar mensagem para WhatsApp
                const message = `Olá! Gostaria de solicitar um orçamento:
                
Nome: ${data.name}
Email: ${data.email}
Telefone: ${data.phone}
Veículo: ${data.vehicle || 'Não informado'}
Descrição: ${data.message || 'Não informado'}`;
                
                const whatsappUrl = `https://wa.me/5531999347385?text=${encodeURIComponent(message)}`;
                
                // Abrir WhatsApp
                window.open(whatsappUrl, '_blank');
                
                // Resetar formulário
                form.reset();
                
                // Restaurar botão
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Mostrar mensagem de sucesso
                showSuccessMessage();
                
            }, 2000);
        });
    }
}

// Mostrar mensagem de sucesso
function showSuccessMessage() {
    const message = document.createElement('div');
    message.className = 'success-message';
    message.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: #10b981;
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        ">
            <i class="fas fa-check-circle"></i>
            Solicitação enviada com sucesso!
        </div>
    `;
    
    document.body.appendChild(message);
    
    // Remover mensagem após 5 segundos
    setTimeout(() => {
        message.remove();
    }, 5000);
}

// Adicionar CSS para animação da mensagem de sucesso
function addSuccessMessageCSS() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
}

// Efeito parallax suave no hero
function setupParallax() {
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Destacar seção ativa no scroll
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Lazy loading para imagens
function setupLazyLoading() {
    const images = document.querySelectorAll('img[src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// Adicionar CSS para lazy loading
function addLazyLoadingCSS() {
    const style = document.createElement('style');
    style.textContent = `
        img {
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        img.loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);
}

// Scroll to top button
function setupScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 90px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 15px rgba(30, 64, 175, 0.3);
    `;
    
    document.body.appendChild(scrollBtn);
    
    // Mostrar/esconder botão baseado no scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top ao clicar
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Validação em tempo real do formulário
function setupFormValidation() {
    const form = document.getElementById('contactForm');
    if (form) {
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearValidation);
        });
    }
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    // Remover validação anterior
    clearValidation(e);
    
    if (!value) {
        showFieldError(field, 'Este campo é obrigatório');
        return;
    }
    
    // Validação específica por tipo
    if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Email inválido');
            return;
        }
    }
    
    if (field.type === 'tel') {
        const phoneRegex = /^[\d\s\(\)\-\+]{10,}$/;
        if (!phoneRegex.test(value)) {
            showFieldError(field, 'Telefone inválido');
            return;
        }
    }
    
    // Se chegou até aqui, campo é válido
    showFieldSuccess(field);
}

function clearValidation(e) {
    const field = e.target;
    const errorMsg = field.parentNode.querySelector('.field-error');
    if (errorMsg) {
        errorMsg.remove();
    }
    field.style.borderColor = '';
}

function showFieldError(field, message) {
    field.style.borderColor = 'var(--danger-color)';
    
    const errorMsg = document.createElement('div');
    errorMsg.className = 'field-error';
    errorMsg.textContent = message;
    errorMsg.style.cssText = `
        color: var(--danger-color);
        font-size: 0.8rem;
        margin-top: 0.25rem;
    `;
    
    field.parentNode.appendChild(errorMsg);
}

function showFieldSuccess(field) {
    field.style.borderColor = 'var(--success-color)';
}

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas as funcionalidades
    observeElements();
    observeNumbers();
    setupContactForm();
    setupParallax();
    highlightActiveSection();
    setupLazyLoading();
    setupScrollToTop();
    setupFormValidation();
    
    // Adicionar CSS necessário
    addSuccessMessageCSS();
    addLazyLoadingCSS();
    
    // Marcar imagens como carregadas imediatamente (para imagens já visíveis)
    const visibleImages = document.querySelectorAll('img');
    visibleImages.forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        }
    });
    
    console.log('Landing page carregada com sucesso!');
});

// Função para analytics (Google Analytics, Facebook Pixel, etc.)
function trackEvent(eventName, eventData = {}) {
    // Aqui você pode integrar com Google Analytics, Facebook Pixel, etc.
    console.log('Event tracked:', eventName, eventData);
    
    // Exemplo para Google Analytics (gtag)
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
    
    // Exemplo para Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, eventData);
    }
}

// Rastrear cliques em botões importantes
document.addEventListener('click', function(e) {
    const target = e.target.closest('button, a');
    if (target) {
        if (target.textContent.includes('Solicitar Orçamento')) {
            trackEvent('lead_form_started');
        }
        if (target.textContent.includes('WhatsApp')) {
            trackEvent('whatsapp_click');
        }
        if (target.href && target.href.includes('wa.me')) {
            trackEvent('whatsapp_click');
        }
    }
});

// Performance monitoring
function monitorPerformance() {
    // Monitorar tempo de carregamento
    window.addEventListener('load', function() {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log('Page load time:', loadTime + 'ms');
        
        // Enviar para analytics se necessário
        trackEvent('page_load_time', {
            load_time: loadTime,
            page: window.location.pathname
        });
    });
}

// Inicializar monitoramento de performance
monitorPerformance();

