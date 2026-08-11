/* =========================================================
   R BARATH — PORTFOLIO / main.js
   ========================================================= */

/* ---- mobile nav toggle ---- */
const navMenu = document.getElementById('myNavMenu');

function myMenuFunction() {
    navMenu.classList.toggle('responsive_nav');
}

/* ---- active link highlight on click ---- */
document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
        document.querySelectorAll('.nav-link').forEach((l) => l.classList.remove('active-link'));
        link.classList.add('active-link');
        if (navMenu.classList.contains('responsive_nav')) {
            navMenu.classList.remove('responsive_nav');
        }
    });
});

/* ---- typed.js hero role rotator ---- */
if (window.Typed) {
    const typed = new Typed('.typedText', {
        strings: ['R Barath.', 'a Frontend Developer.', 'a CS Undergrad.', 'a Problem Solver.'],
        typeSpeed: 70,
        backSpeed: 40,
        backDelay: 1400,
        loop: true,
        smartBackspace: true,
    });
}

/* ---- scroll reveal ---- */
if (window.ScrollReveal) {
    const sr = ScrollReveal({
        distance: '40px',
        duration: 900,
        easing: 'cubic-bezier(.2,.9,.3,1)',
        reset: false,
    });

    sr.reveal('.featured-text-card', { origin: 'top', delay: 100 });
    sr.reveal('.featured-name', { origin: 'left', delay: 200 });
    sr.reveal('.featured-text-info', { origin: 'left', delay: 300 });
    sr.reveal('.featured-text-btn', { origin: 'left', delay: 400 });
    sr.reveal('.social_icons', { origin: 'left', delay: 500 });
    sr.reveal('.featured-image', { origin: 'right', delay: 200 });

    sr.reveal('.top-header', { origin: 'top' });
    sr.reveal('.about-info', { origin: 'left', delay: 150 });
    sr.reveal('.skills-box', { origin: 'right', interval: 120 });
    sr.reveal('.project-box', { origin: 'bottom', interval: 120 });
    sr.reveal('.contact-info', { origin: 'left', delay: 150 });
    sr.reveal('.form-control', { origin: 'right', delay: 150 });
}

/* ---- highlight nav link matching section in view ---- */
const sections = document.querySelectorAll('main section[id]');

window.addEventListener('scroll', () => {
    let current = 'home';
    sections.forEach((section) => {
        const top = window.scrollY;
        const offset = section.offsetTop - 140;
        const height = section.offsetHeight;
        if (top >= offset && top < offset + height) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach((link) => {
        link.classList.remove('active-link');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active-link');
        }
    });
});
