// Gentle staggered fade-in on load
const fadeEls = document.querySelectorAll('.intro > *, .projects > *');

fadeEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(12px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.06}s, transform 0.6s ease ${i * 0.06}s`;
});

window.addEventListener('load', () => {
    fadeEls.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
    });
});
