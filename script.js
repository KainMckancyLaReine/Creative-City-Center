document.addEventListener('DOMContentLoaded', function() {
    // 1. Mobile menu toggle (jouw originele code)
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    mobileMenuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // 2. Smooth scrolling for anchor links (jouw originele code)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Header scroll effect (jouw originele code)
    const header = document.querySelector('header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. NIEUWE: Geavanceerde programma filters
    const typeFilter = document.getElementById('type-filter');
    const durationFilter = document.getElementById('duration-filter');
    const searchFilter = document.getElementById('search-filter');
    const resetFiltersBtn = document.getElementById('reset-filters');
    const noResultsMessage = document.querySelector('.no-results');
    const programItems = document.querySelectorAll('.programma-item');

    // Filter functie
    function filterPrograms() {
        const typeValue = typeFilter ? typeFilter.value : 'all';
        const durationValue = durationFilter ? durationFilter.value : 'all';
        const searchValue = searchFilter ? searchFilter.value.toLowerCase() : '';

        let visibleItems = 0;

        programItems.forEach(item => {
            const itemType = item.classList.contains('trajecten') ? 'trajecten' :
                item.classList.contains('workshops') ? 'workshops' : 'events';
            const itemDuration = item.getAttribute('data-duration') || '';
            const itemSearchText = item.getAttribute('data-search') ? item.getAttribute('data-search').toLowerCase() :
                item.textContent.toLowerCase();

            const typeMatch = typeValue === 'all' || itemType === typeValue;
            const durationMatch = durationValue === 'all' || itemDuration === durationValue;
            const searchMatch = itemSearchText.includes(searchValue) ||
                item.textContent.toLowerCase().includes(searchValue);

            if (typeMatch && durationMatch && searchMatch) {
                item.style.display = 'flex';
                visibleItems++;
            } else {
                item.style.display = 'none';
            }
        });

        // Toon "geen resultaten" bericht indien nodig
        if (noResultsMessage) {
            if (visibleItems === 0) {
                noResultsMessage.style.display = 'block';
            } else {
                noResultsMessage.style.display = 'none';
            }
        }
    }

    // Event listeners voor filters
    if (typeFilter) typeFilter.addEventListener('change', filterPrograms);
    if (durationFilter) durationFilter.addEventListener('change', filterPrograms);
    if (searchFilter) searchFilter.addEventListener('input', filterPrograms);

    // Reset filters
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', function() {
            if (typeFilter) typeFilter.value = 'all';
            if (durationFilter) durationFilter.value = 'all';
            if (searchFilter) searchFilter.value = '';
            filterPrograms();
        });
    }

    // 5. NIEUWE: Neon hover effecten voor programma items
    programItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            if (this.classList.contains('trajecten')) {
                this.style.boxShadow = '0 0 15px rgba(7, 28, 234, 0.7)';
            } else if (this.classList.contains('workshops')) {
                this.style.boxShadow = '0 0 15px rgba(228, 48, 33, 0.7)';
            } else if (this.classList.contains('events')) {
                this.style.boxShadow = '0 0 15px rgba(237, 244, 80, 0.7)';
            }
        });

        item.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });

    // 6. Jouw originele tab functionaliteit (aangepast voor compatibiliteit)
    const tabButtons = document.querySelectorAll('.tab-button');
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                tabButtons.forEach(btn => btn.classList.remove('active'));

                // Add active class to clicked button
                this.classList.add('active');

                const filter = this.getAttribute('data-tab');

                // Filter items
                programItems.forEach(item => {
                    if (filter === 'all' || item.classList.contains(filter)) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // 7. Form submission handling (jouw originele code)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Bedankt voor je bericht! We nemen zo snel mogelijk contact met je op.');
            form.reset();
        });
    });

    // Initialiseer filters
    if (programItems.length > 0) filterPrograms();
});