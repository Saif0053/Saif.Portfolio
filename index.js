<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>

window.addEventListener('load', () => {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
});

// Simple form submission prevention
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! This is a demo form.');
});