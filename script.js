// ====================================
// 1. التمرير الناعم (Smooth Scrolling)
// ====================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// ====================================
// 2. شريط التنقل الثابت (Sticky Navbar)
// ====================================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    // يضيف كلاس 'scrolled' عندما يكون التمرير أبعد من 50 بكسل
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});