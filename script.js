document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove 'active' class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add 'active' class to the clicked button
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                // If filter is 'all' or card category matches filter, show it
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none'; // Hide it
                }
            });
        });
    });

    // --- Active Nav Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.header nav ul a');

    const observerOptions = {
        root: null, // observes intersections relative to the viewport
        rootMargin: '0px',
        threshold: 0.5 // trigger when 50% of the section is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Remove active class from all links
                navLinks.forEach(link => {
                    link.classList.remove('nav-active');
                });

                // Add active class to the matching link
                document.querySelector(`.header nav ul a[href="#${id}"]`).classList.add('nav-active');
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    // --- Fade-in on Scroll Animation ---
    const animatedSections = document.querySelectorAll('.fade-in-section');

    const animationObserverOptions = {
        root: null,
        threshold: 0.1, // Trigger when 10% of the section is visible
    };

    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, animationObserverOptions);

    animatedSections.forEach(section => animationObserver.observe(section));

    // --- Back to Top Button ---
    const backToTopButton = document.getElementById('back-to-top-btn');
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        // Add scrolled class to header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Show button if user has scrolled down more than 300px
        if (window.scrollY > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });
    // The smooth scroll is handled by CSS `scroll-behavior: smooth;`
    // and the button's `href="#"`.

    // --- Light/Dark Mode Toggle ---
    const themeToggleButton = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');

    // Apply saved theme on load
    if (currentTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
        themeToggleButton.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

    themeToggleButton.addEventListener('click', () => {
        let theme = document.body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);

        themeToggleButton.innerHTML = theme === 'light' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    });

    // --- Preloader ---
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
    });
});
