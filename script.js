// Header scroll effect
let lastScroll = 0;
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Mobile menu toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    
    mobileMenu.classList.toggle('active');
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (element) {
        const headerHeight = 80;
        const elementPosition = element.offsetTop;
        const offsetPosition = elementPosition - headerHeight;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
    
    // Close mobile menu if open
    if (mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
    }
}

// WhatsApp redirect
function openWhatsApp() {
    const phoneNumber = '5517991405210';
    const message = 'Gostaria de fazer um projeto';
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// Typing effect
const typingText = document.getElementById('typing-text');
const textToType = 'Desenvolvedor Web e Mobile';
let charIndex = 0;

function typeText() {
    if (charIndex < textToType.length) {
        typingText.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeText, 100);
    }
}

// Start typing when page loads
window.addEventListener('load', () => {
    setTimeout(typeText, 500);
});

// Project data
const projects = [
    {
        title: 'E-commerce Platform',
        description: 'Sistema completo de e-commerce com carrinho de compras, checkout, integração com gateways de pagamento, painel administrativo e muito mais. Desenvolvido com React no frontend e Laravel no backend.',
        image: 'assets/1.png',
        tags: ['React', 'Laravel', 'MySQL', 'Stripe']
    },
    {
        title: 'Task Manager App',
        description: 'Aplicativo mobile para gerenciamento de tarefas com sincronização em tempo real, notificações push, categorias personalizadas e interface intuitiva. Disponível para iOS e Android.',
        image: 'assets/2.png',
        tags: ['React Native', 'Firebase', 'TypeScript']
    },
    {
        title: 'Dashboard Analytics',
        description: 'Dashboard completo para análise de dados com gráficos interativos, relatórios customizáveis e exportação de dados. Integrado com APIs de dados em tempo real.',
        image: 'assets/3.png',
        tags: ['React', 'Chart.js', 'API', 'TailwindCSS']
    },
    {
        title: 'Social Network',
        description: 'Plataforma de rede social completa com feed de notícias, sistema de amizades, chat em tempo real, notificações e compartilhamento de mídia.',
        image: 'assets/4.png',
        tags: ['React', 'Node.js', 'Socket.io', 'MongoDB']
    }
];

// Project modal
function openProjectModal(projectIndex) {
    const modal = document.getElementById('project-modal');
    const project = projects[projectIndex];
    
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-image').src = project.image;
    document.getElementById('modal-description').textContent = project.description;
    
    const tagsContainer = document.getElementById('modal-tags');
    tagsContainer.innerHTML = '';
    project.tags.forEach(tag => {
        const span = document.createElement('span');
        span.textContent = tag;
        tagsContainer.appendChild(span);
    });
    
    modal.classList.add('active');
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    modal.classList.remove('active');
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('project-modal');
    if (e.target === modal) {
        closeProjectModal();
    }
});

// Contact form submission
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };
    
    // Simulate form submission
    console.log('Form submitted:', formData);
    
    // Show success message
    alert('Mensagem enviada com sucesso! ✅\nObrigado pelo contato! Responderei em breve.');
    
    // Reset form
    contactForm.reset();
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});