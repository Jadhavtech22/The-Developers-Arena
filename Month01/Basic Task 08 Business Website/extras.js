// Save as extras.js (mobile nav, reveal animation, loader control)


// Mobile nav toggle
const mbtns = document.querySelectorAll('.mobile-menu-toggle');
mbtns.forEach(btn => btn.addEventListener('click', () => {
document.querySelector('.navbar').classList.toggle('open');
}));


// Reveal on scroll
const io = new IntersectionObserver((entries) => {
entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('reveal'));
}, {threshold: 0.12});
document.querySelectorAll('.card, .plan, .testimonial, .post-card').forEach(el => io.observe(el));


// Simple admin table click demo
document.addEventListener('click', (e) => {
const row = e.target.closest('.table-section tbody tr');
if (row) alert('Row clicked: ' + row.cells[0].innerText);
});