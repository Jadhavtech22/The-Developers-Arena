// Save as script.js (dark mode + smooth scroll)


// Dark mode toggler
document.querySelectorAll('.toggle-theme').forEach(btn => {
btn.addEventListener('click', () => {
document.body.classList.toggle('dark');
btn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});
});


// Smooth scroll for same-page anchors
document.querySelectorAll('a[href^="#"]').forEach(a => {
a.addEventListener('click', function(e) {
e.preventDefault();
const t = document.querySelector(this.getAttribute('href'));
if (t) t.scrollIntoView({behavior:'smooth'});
});
});


// Preloader hide
window.addEventListener('load', () => {
const pre = document.getElementById('preloader');
if (pre) pre.style.display = 'none';
});