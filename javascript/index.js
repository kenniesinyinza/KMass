const skillsSection = document.querySelector('.skills');
const skillCards = document.querySelectorAll('.skill-card');
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.main-nav a');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            skillsSection.classList.add('visible');
            skillObserver.unobserve(skillsSection);
        }
    });
}, { threshold: 0.25 });

skillObserver.observe(skillsSection);

skillCards.forEach((card) => {
    card.addEventListener('click', () => {
        skillCards.forEach((otherCard) => {
            if (otherCard !== card) {
                otherCard.classList.remove('active');
                otherCard.setAttribute('aria-expanded', 'false');
            }
        });

        const isActive = card.classList.toggle('active');
        card.setAttribute('aria-expanded', String(isActive));
    });
});

menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

const sections = document.querySelectorAll('main section[id]');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            navLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
            });
        }
    });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach((section) => sectionObserver.observe(section));

document.getElementById('contactForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    const subject = encodeURIComponent('New portfolio message from ' + name);
    const body = encodeURIComponent(
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n\n' +
        'Message:\n' + message
    );

    form.reset();
    formStatus.textContent = 'Opening your email app with the prepared message.';
    window.location.href = 'mailto:Kenniesinyinza@gmail.com?subject=' + subject + '&body=' + body;
});
