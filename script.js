// Language switching functionality
document.getElementById('languageSelector').addEventListener('change', function() {
    const selectedLanguage = this.value;
    changeLanguage(selectedLanguage);
});

function changeLanguage(language) {
    // Update all elements with data attributes
    document.querySelectorAll('[data-tamil]').forEach(element => {
        if (language === 'tamil') {
            element.textContent = element.getAttribute('data-tamil');
            element.classList.add('tamil-font');
            element.classList.remove('hindi-font');
        } else if (language === 'english') {
            element.textContent = element.getAttribute('data-english');
            element.classList.remove('tamil-font', 'hindi-font');
        } else if (language === 'hindi') {
            element.textContent = element.getAttribute('data-hindi');
            element.classList.add('hindi-font');
            element.classList.remove('tamil-font');
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = language === 'tamil' ? 'ta' :
        language === 'hindi' ? 'hi' : 'en';

    // Store language preference
    localStorage.setItem('preferredLanguage', language);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.backgroundColor = '#1b5e20';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        navbar.style.backgroundColor = 'transparent';
        navbar.style.boxShadow = 'none';
    }
});

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Initialize with saved language preference
document.addEventListener('DOMContentLoaded', function() {
    const savedLanguage = localStorage.getItem('preferredLanguage') || 'tamil';
    document.getElementById('languageSelector').value = savedLanguage;
    changeLanguage(savedLanguage);
});

// Form submission handling (if any forms are added later)
document.addEventListener('submit', function(e) {
    e.preventDefault();
    // Form handling logic can be added here
});