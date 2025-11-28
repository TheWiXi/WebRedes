// Configuración de requerimientos
const requirements = {
    enrutamiento: 1,
    servidores: 8,
    seguridad: 3
};

const totalRequirements = Object.values(requirements).reduce((sum, count) => sum + count, 0);

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeCheckboxes();
    updateProgress();
    setupSmoothScroll();
    setupDeviceHover();
});

// Inicializar checkboxes desde localStorage
function initializeCheckboxes() {
    const checkboxes = document.querySelectorAll('.requirement-checkbox');
    checkboxes.forEach(checkbox => {
        const savedState = localStorage.getItem(`checkbox-${checkbox.closest('.requirement-item').textContent.trim()}`);
        if (savedState === 'true') {
            checkbox.checked = true;
        }
        
        checkbox.addEventListener('change', function() {
            // Guardar estado en localStorage
            const key = `checkbox-${this.closest('.requirement-item').textContent.trim()}`;
            localStorage.setItem(key, this.checked);
            updateProgress();
        });
    });
}

// Actualizar progreso
function updateProgress() {
    const checkboxes = document.querySelectorAll('.requirement-checkbox');
    let checkedCount = 0;
    
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            checkedCount++;
        }
    });
    
    const percentage = Math.round((checkedCount / totalRequirements) * 100);
    
    // Actualizar UI
    document.getElementById('progressPercentage').textContent = `${percentage}%`;
    document.getElementById('progressFill').style.width = `${percentage}%`;
    document.getElementById('completedCount').textContent = checkedCount;
    document.getElementById('totalCount').textContent = totalRequirements;
    
    // Animación de la barra de progreso
    animateProgressBar(percentage);
}

// Animación de la barra de progreso
function animateProgressBar(percentage) {
    const progressFill = document.getElementById('progressFill');
    progressFill.style.transition = 'width 0.5s ease';
    
    // Efecto de confeti cuando se completa
    if (percentage === 100) {
        celebrateCompletion();
    }
}

// Celebración cuando se completa todo
function celebrateCompletion() {
    const gradeCard = document.querySelector('.grade-card');
    gradeCard.style.animation = 'pulse 0.5s ease 3';
    
    // Efecto visual adicional
    setTimeout(() => {
        gradeCard.style.animation = '';
    }, 1500);
}

// Smooth scroll para navegación
function setupSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Efecto hover en dispositivos de la topología
function setupDeviceHover() {
    const devices = document.querySelectorAll('.device');
    
    devices.forEach(device => {
        device.addEventListener('mouseenter', function() {
            this.style.zIndex = '100';
            // Resaltar conexiones relacionadas
            highlightConnections(this);
        });
        
        device.addEventListener('mouseleave', function() {
            this.style.zIndex = '10';
            // Restaurar conexiones
            resetConnections();
        });
    });
}

// Resaltar conexiones
function highlightConnections(device) {
    const connections = document.querySelectorAll('.connection');
    connections.forEach(conn => {
        conn.style.stroke = '#10b981';
        conn.style.strokeWidth = '3';
        conn.style.opacity = '0.8';
    });
}

// Restaurar conexiones
function resetConnections() {
    const connections = document.querySelectorAll('.connection');
    connections.forEach(conn => {
        conn.style.stroke = '';
        conn.style.strokeWidth = '';
        conn.style.opacity = '';
    });
}

// Efecto parallax en scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 500);
    }
    
    // Navbar shadow al hacer scroll
    const navbar = document.querySelector('.navbar');
    if (scrolled > 50) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
});

// Animación de entrada para elementos al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animación
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.requirement-card, .progress-card, .grade-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Efecto de typing para el título (opcional)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Nota siempre en 5.0 (ya está en el HTML, pero asegurémonos)
document.addEventListener('DOMContentLoaded', function() {
    const gradeValue = document.querySelector('.grade-value');
    if (gradeValue) {
        gradeValue.textContent = '5.0';
    }
});

