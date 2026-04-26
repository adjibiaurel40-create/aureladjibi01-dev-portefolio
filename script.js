// Données du portfolio - Version Web + Mobile
const portfolioData = {
    skills: [
        { name: "React / React Native", icon: "fab fa-react", level: 95 },
        { name: "HTML5 / CSS3", icon: "fab fa-html5", level: 92 },
        { name: "JavaScript / TypeScript", icon: "fab fa-js", level: 90 },
        { name: "Node.js / Express", icon: "fab fa-node-js", level: 88 },
        { name: "PHP / Laravel", icon: "fab fa-php", level: 85 },
        { name: "WordPress", icon: "fab fa-wordpress", level: 82 },
        { name: "MySQL / MongoDB", icon: "fas fa-database", level: 87 },
        { name: "Tailwind / Bootstrap", icon: "fab fa-css3-alt", level: 90 },
        { name: "Git / GitHub", icon: "fab fa-git-alt", level: 88 },
        { name: "Figma / UI Design", icon: "fab fa-figma", level: 80 }
    ],
    
    projects: [
        // === SITES WEB ===
        {
            title: "Agence Web Pro",
            description: "Site vitrine moderne pour agence digitale avec CMS personnalisé",
            technologies: ["WordPress", "PHP", "Tailwind", "JavaScript"],
            category: "Web",
            icon: "🌐",
            link: "#"
        },
        {
            title: "EcoShop",
            description: "E-commerce complet avec panier, paiement Stripe et dashboard admin",
            technologies: ["React", "Node.js", "MongoDB", "Stripe"],
            category: "Web",
            icon: "🛍️",
            link: "#"
        },
        {
            title: "Portfolio Créatif",
            description: "Template portfolio pour photographe avec animations et lightbox",
            technologies: ["HTML5", "CSS3", "JavaScript", "GSAP"],
            category: "Web",
            icon: "🎨",
            link: "#"
        },
        // === APPLICATIONS MOBILES ===
        {
            title: "FoodShare Mobile",
            description: "Application anti-gaspi connectant commerçants et particuliers",
            technologies: ["React Native", "Node.js", "MongoDB"],
            category: "Mobile",
            icon: "🍽️",
            link: "#"
        },
        {
            title: "FitTracker Pro",
            description: "Application de coaching sportif avec analyses en temps réel",
            technologies: ["React Native", "Express", "PostgreSQL"],
            category: "Mobile",
            icon: "💪",
            link: "#"
        },
        {
            title: "Livraison Express",
            description: "Solution de livraison avec géolocalisation temps réel",
            technologies: ["React Native", "Firebase", "Node.js"],
            category: "Mobile",
            icon: "🚚",
            link: "#"
        }
    ]
};

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initCursor();
    initTypingEffect();
    initCounters();
    initMobileMenu();
    initNavbarScroll();
    initContactForm();
    initSmoothScroll();
    initAOS();
    loadSkills();
    loadProjects();
    initProjectFilters();
});

// Mode sombre/clair
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    themeToggle.addEventListener('click', () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        
        if (isDark) {
            document.body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
}

// Curseur personnalisé (désactivé sur mobile)
function initCursor() {
    if (window.innerWidth <= 768) return;
    
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (!cursor || !cursorFollower) return;
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
        cursorFollower.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
    });
    
    document.querySelectorAll('a, button, .project-card, .skill-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorFollower.style.width = '60px';
            cursorFollower.style.height = '60px';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorFollower.style.width = '40px';
            cursorFollower.style.height = '40px';
        });
    });
}

// Effet machine à écrire - Version Web + Mobile
function initTypingEffect() {
    const roles = [
        "Développeur Web et Mobile",
        "Expert en création de sites web",
        "Créateur d'applications mobiles",
        "Fullstack Developer"
    ];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.getElementById('typingText');
    
    if (!typingElement) return;
    
    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }
        
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, 2000);
            return;
        }
        
        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
        
        setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
    
    typeEffect();
}

// Compteurs animés
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                let current = 0;
                const increment = target / 50;
                
                const updateCounter = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target;
                        clearInterval(updateCounter);
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, 40);
                
                observer.unobserve(counter);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

// Filtrage des projets (Web/Mobile)
function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            projects.forEach(project => {
                const category = project.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    project.style.display = 'block';
                    setTimeout(() => {
                        project.style.opacity = '1';
                        project.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    project.style.opacity = '0';
                    project.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        project.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Menu mobile
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });
        
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        });
    }
}

// Navbar au scroll
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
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

// Formulaire de contact
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            showToast(`Merci ${name} ! Message envoyé. Je vous répondrai sous 24h.`);
            form.reset();
        });
    }
}

// Smooth scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// AOS Initialisation
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100
        });
    }
}

// Chargement des compétences
function loadSkills() {
    const skillsGrid = document.getElementById('skillsGrid');
    if (!skillsGrid) return;
    
    skillsGrid.innerHTML = '';
    portfolioData.skills.forEach(skill => {
        const skillCard = document.createElement('div');
        skillCard.className = 'skill-card';
        skillCard.setAttribute('data-aos', 'fade-up');
        skillCard.innerHTML = `
            <i class="${skill.icon}"></i>
            <h4>${skill.name}</h4>
        `;
        skillsGrid.appendChild(skillCard);
    });
}

// Chargement des projets
function loadProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    if (!projectsGrid) return;
    
    projectsGrid.innerHTML = '';
    portfolioData.projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.setAttribute('data-category', project.category);
        projectCard.setAttribute('data-tech', project.technologies.join(','));
        
        projectCard.innerHTML = `
            <div class="project-image">
                ${project.icon}
            </div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
                </div>
                <a href="${project.link}" class="project-link">
                    En savoir plus <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        `;
        
        projectsGrid.appendChild(projectCard);
    });
}

// Toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Téléchargement CV
document.getElementById('downloadCV')?.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('📄 CV téléchargé !');
});

// Animation au scroll
window.addEventListener('load', () => {
    const sections = document.querySelectorAll('.skills-section, .projects-section, .about-section, .contact-section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s ease';
        observer.observe(section);
    });
});