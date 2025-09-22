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

// Initialize Swipers for each service card
document.addEventListener('DOMContentLoaded', function() {
    const swipers = document.querySelectorAll('.service-swiper');
    swipers.forEach(swiperEl => {
        new Swiper(swiperEl, {
            loop: true,
            autoplay: {
                delay: 2000,
                disableOnInteraction: false,
            },
            slidesPerView: 1,
        });
    });
});