// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
        navLinks.classList.remove('active'); // close menu on click
    });
});

// Simple Form Validation
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
    const name = form.querySelector('input[name="name"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    const message = form.querySelector('textarea[name="message"]').value.trim();

    if (!name || !email || !message) {
        alert("Please fill out all fields.");
        e.preventDefault();
    }
});

// Initialize Swipers for each service card with debugging
document.addEventListener('DOMContentLoaded', function() {
    const swipers = document.querySelectorAll('.service-swiper');
    console.log('Found Swiper containers:', swipers.length); // Debug: Check if Swiper containers are found
    swipers.forEach((swiperEl, index) => {
        console.log(`Initializing Swiper ${index + 1}`); // Debug: Track each Swiper init
        try {
            new Swiper(swiperEl, {
                loop: true,
                autoplay: {
                    delay: 2000,
                    disableOnInteraction: false,
                },
                slidesPerView: 1,
                spaceBetween: 0,
                observer: true,
                observeParents: true,
                observeSlideChildren: true,
                on: {
                    init: function() {
                        console.log(`Swiper ${index + 1} initialized successfully`);
                    },
                    slideChange: function() {
                        console.log(`Swiper ${index + 1} changed slide`);
                    }
                }
            });
        } catch (error) {
            console.error(`Error initializing Swiper ${index + 1}:`, error);
        }
    });
});