document.addEventListener('DOMContentLoaded', function() {
    // Voeg deze regel toe aan het begin van de DOMContentLoaded callback
    initTypewriter();
    // 1. Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // 2. Smooth scrolling for anchor links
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

    // 3. Header scroll effect
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', function() {
            header.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // 4. Programma filters en effecten
    const programItems = document.querySelectorAll('.programma-item');
    if (programItems.length > 0) {
        initProgramFilters();
        initNeonHoverEffects();
        initScrollAnimations();
    }

    // 5. Tab functionaliteit
    const tabButtons = document.querySelectorAll('.tab-button');
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                tabButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                const filter = this.getAttribute('data-tab');
                programItems.forEach(item => {
                    item.style.display = (filter === 'all' || item.classList.contains(filter)) ? 'flex' : 'none';
                });
            });
        });
    }

    // 6. Form submission handling
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Bedankt voor je bericht! We nemen zo snel mogelijk contact met je op.');
            form.reset();
        });
    });

    // Helper functies
    function initProgramFilters() {
        const typeFilter = document.getElementById('type-filter');
        const durationFilter = document.getElementById('duration-filter');
        const searchFilter = document.getElementById('search-filter');
        const resetFiltersBtn = document.getElementById('reset-filters');
        const noResultsMessage = document.querySelector('.no-results');

        function filterPrograms() {
            const typeValue = typeFilter?.value || 'all';
            const durationValue = durationFilter?.value || 'all';
            const searchValue = searchFilter?.value.toLowerCase() || '';
            let visibleItems = 0;

            programItems.forEach(item => {
                const itemType = item.classList.contains('trajecten') ? 'trajecten' :
                    item.classList.contains('workshops') ? 'workshops' : 'events';
                const itemDuration = item.getAttribute('data-duration') || '';
                const itemSearchText = item.getAttribute('data-search')?.toLowerCase() || item.textContent.toLowerCase();

                const shouldShow = (typeValue === 'all' || itemType === typeValue) &&
                    (durationValue === 'all' || itemDuration === durationValue) &&
                    (itemSearchText.includes(searchValue) || item.textContent.toLowerCase().includes(searchValue));

                item.style.display = shouldShow ? 'flex' : 'none';
                if (shouldShow) visibleItems++;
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

        filterPrograms(); // Initial filter
    }

    function initNeonHoverEffects() {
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

    // Voeg deze functie toe binnen de DOMContentLoaded event listener
    function initTypewriter() {
        const text = "Gratis trajecten, workshops en events voor jongeren in muziek, performance en branding";
        const typewriter = document.getElementById('typewriter');
        let i = 0;
        const speed = 50; // milliseconden per karakter

        function type() {
            if (i < text.length) {
                typewriter.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }

        type();
    }
});