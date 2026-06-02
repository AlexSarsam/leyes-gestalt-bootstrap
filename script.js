// Smooth scroll para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Toggle modo oscuro / claro
const themeToggleBtn = document.querySelector('[data-bs-theme-toggle]');
const htmlEl = document.documentElement;

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const isDark = htmlEl.getAttribute('data-bs-theme') === 'dark';
        htmlEl.setAttribute('data-bs-theme', isDark ? 'light' : 'dark');
        themeToggleBtn.textContent = isDark ? ' Modo Oscuro' : ' Modo Claro';
    });
}
