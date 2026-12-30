const navbar = document.getElementById('mainNavbar');
const backToTop = document.getElementById('backToTop');
const typingText = document.getElementById('typingText');
const year = document.getElementById('year');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const projectFilters = document.getElementById('projectFilters');
const projectItems = document.querySelectorAll('.project-item');

const roles = ['Web Developer', 'Android App Developer', 'Network Enthusiast'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

year.textContent = new Date().getFullYear();

function updateNavbar() {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  backToTop.classList.toggle('show', window.scrollY > 500);
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function typeRole() {
  const currentRole = roles[roleIndex];
  const speed = isDeleting ? 45 : 85;

  if (!isDeleting) {
    typingText.textContent = currentRole.slice(0, charIndex + 1);
    charIndex += 1;

    if (charIndex === currentRole.length) {
      isDeleting = true;
      window.setTimeout(typeRole, 1400);
      return;
    }
  } else {
    typingText.textContent = currentRole.slice(0, charIndex - 1);
    charIndex -= 1;

    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  window.setTimeout(typeRole, speed);
}

typeRole();

const educationCard = document.getElementById('educationCard');

if (educationCard) {
  const toggleFlip = () => educationCard.classList.toggle('flipped');

  educationCard.addEventListener('click', toggleFlip);
  educationCard.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleFlip();
    }
  });
}

const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(element => revealObserver.observe(element));

projectFilters.addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');

  if (!button) return;

  projectFilters.querySelectorAll('button').forEach(item => {
    item.classList.remove('active', 'btn-primary');
    item.classList.add('btn-outline-primary');
  });

  button.classList.remove('btn-outline-primary');
  button.classList.add('btn-primary', 'active');

  const filter = button.dataset.filter;

  projectItems.forEach(item => {
    const shouldShow = filter === 'all' || item.dataset.category === filter;
    item.classList.toggle('d-none', !shouldShow);
  });
});

contactForm.addEventListener('submit', event => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.classList.add('was-validated');
    return;
  }

  contactForm.classList.add('was-validated');
  formStatus.textContent = 'Thanks! Your message was prepared successfully.';
  contactForm.reset();
  contactForm.classList.remove('was-validated');

  window.setTimeout(() => {
    formStatus.textContent = '';
  }, 4000);
});
