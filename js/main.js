const toggleBtn = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

toggleBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-active');
    toggleBtn.classList.toggle('is-active');
    toggleBtn.setAttribute('aria-expanded', isOpen);
});

// Optional: close menu if a nav link is clicked
document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('is-active');
        toggleBtn.classList.remove('is-active');
        toggleBtn.setAttribute('aria-expanded', 'false');
    });
});