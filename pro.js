document.addEventListener('DOMContentLoaded', () => {
    
    // Elements Selection
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const contactForm = document.getElementById('portfolio-form');

    // 1. Sticky Navbar & Active Class Selection on Scroll
    window.addEventListener('scroll', () => {
        // Sticky Header effect
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Show/Hide Scroll-To-Top Button
        if (window.scrollY > 400) {
            scrollTopBtn.style.display = "block";
        } else {
            scrollTopBtn.style.display = "none";
        }

        // Active Navigation Highlight Tracking
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSectionId)) {
                link.classList.add('active');
            }
        });
    });

    // 2. Mobile Menu Navigation (Hamburger)
    hamburger.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navLinksContainer.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a navigation item is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            hamburger.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
        });
    });

    // 3. Scroll to Top Behavior
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 4. Client-Side Form Validation
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            
            let isValid = true;

            // Simple validation assertions
            if(nameInput.value.trim() === "") {
                isValid = false;
                highlightField(nameInput);
            }
            if(!validateEmail(emailInput.value)) {
                isValid = false;
                highlightField(emailInput);
            }
            if(messageInput.value.trim() === "") {
                isValid = false;
                highlightField(messageInput);
            }

            if(isValid) {
                // Production ready feedback simulation
                alert('Thank you! Your message has been sent successfully.');
                contactForm.reset();
            }
        });
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function highlightField(inputElement) {
        inputElement.style.borderColor = "#EC4899"; // Temporary accent color highlight error
        setTimeout(() => {
            inputElement.style.borderColor = "rgba(255, 255, 255, 0.08)";
        }, 3000);
    }
});