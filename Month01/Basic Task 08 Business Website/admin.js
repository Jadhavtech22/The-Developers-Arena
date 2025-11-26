// Save as admin.js (small interactive helpers)
document.querySelectorAll('.sidebar li').forEach(li => li.addEventListener('click', () => {
document.querySelectorAll('.sidebar li').forEach(i=>i.classList.remove('active'));
li.classList.add('active');
}));