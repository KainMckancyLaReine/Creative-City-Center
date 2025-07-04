document.addEventListener('DOMContentLoaded', function() {
    // Initialiseer alle functionaliteit
    initTypewriter();
    initMobileMenu();
    initSmoothScroll();
    initHeaderScroll();
    initProgramFilters();
    initNeonHoverEffects();
    initScrollAnimations();
    initFormHandling();
});

function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

function initHeaderScroll() {
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', function() {
            header.classList.toggle('scrolled', window.scrollY > 50);
        });
    }
}

function initProgramFilters() {
    const programItems = document.querySelectorAll('.programma-item');
    const typeFilter = document.getElementById('type-filter');
    const durationFilter = document.getElementById('duration-filter');
    const searchFilter = document.getElementById('search-filter');
    const resetFiltersBtn = document.getElementById('reset-filters');
    const noResultsMessage = document.querySelector('.no-results');

    function filterPrograms() {
        const typeValue = typeFilter?.value || 'all';
        const durationValue = durationFilter?.value || 'all';
        const searchValue = (searchFilter?.value || '').toLowerCase();
        let visibleItems = 0;

        programItems.forEach(item => {
            const typeMatch = typeValue === 'all' || item.classList.contains(typeValue);
            const durationMatch = durationValue === 'all' || item.getAttribute('data-duration') === durationValue;
            const searchMatch = searchValue === '' || 
                              item.getAttribute('data-search')?.toLowerCase().includes(searchValue) ||
                              item.textContent.toLowerCase().includes(searchValue);

            const isVisible = typeMatch && durationMatch && searchMatch;
            item.style.display = isVisible ? 'flex' : 'none';
            if (isVisible) visibleItems++;
        });

        if (noResultsMessage) {
            noResultsMessage.style.display = visibleItems === 0 ? 'block' : 'none';
        }
    }

    if (typeFilter) typeFilter.addEventListener('change', filterPrograms);
    if (durationFilter) durationFilter.addEventListener('change', filterPrograms);
    if (searchFilter) searchFilter.addEventListener('input', filterPrograms);
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            if (typeFilter) typeFilter.value = 'all';
            if (durationFilter) durationFilter.value = 'all';
            if (searchFilter) searchFilter.value = '';
            filterPrograms();
        });
    }

    filterPrograms();
}

function initNeonHoverEffects() {
    const programItems = document.querySelectorAll('.programma-item');
    
    programItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const color = this.classList.contains('trajecten') ? '7, 28, 234' :
                         this.classList.contains('workshops') ? '228, 48, 33' : '237, 244, 80';
            this.style.boxShadow = `0 0 15px rgba(${color}, 0.7)`;
        });

        item.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
}

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                if (entry.target.classList.contains('programma-item')) {
                    const color = entry.target.classList.contains('trajecten') ? 'blue' :
                                entry.target.classList.contains('workshops') ? 'red' : 'yellow';
                    entry.target.style.animation = `neonPulse${color} 2s ease-out`;
                }
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.programma-item, .section-header').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

function initFormHandling() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Bedankt voor je bericht! We nemen zo snel mogelijk contact met je op.');
            form.reset();
        });
    });
}

function initTypewriter() {
    const typewriter = document.getElementById('typewriter');
    if (!typewriter) return;

    const text = "Gratis trajecten, workshops en events voor jongeren in muziek, performance en branding";
    let i = 0;
    const speed = 50;

    function type() {
        if (i < text.length) {
            typewriter.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}