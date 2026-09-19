document.getElementById('year').textContent = new Date().getFullYear();

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach((item) => revealObserver.observe(item));

const meter = document.querySelector('.scroll-meter i');
const sections = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.nav-links a')];
let scrollTicking = false;

function syncScroll() {
  const total = document.documentElement.scrollHeight - innerHeight;
  meter.style.transform = 'scaleX(' + (total > 0 ? scrollY / total : 0) + ')';
  let current = '';
  sections.forEach((section) => {
    if (scrollY >= section.offsetTop - 180) current = section.id;
  });
  links.forEach((link) => link.classList.toggle('active', link.hash === '#' + current));
}

addEventListener('scroll', () => {
  if (!scrollTicking) {
    requestAnimationFrame(() => {
      syncScroll();
      scrollTicking = false;
    });
    scrollTicking = true;
  }
}, { passive: true });
syncScroll();

if (!reducedMotion && matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = 'perspective(1100px) rotateX(' + (-y * 6) + 'deg) rotateY(' + (x * 8) + 'deg) translateY(-3px)';
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = 'perspective(1100px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}
