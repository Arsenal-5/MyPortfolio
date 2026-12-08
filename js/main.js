const header = document.getElementById('site-header');
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}

menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => setMenu(false))
);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false);
});

// Add subtle elevation to the sticky navbar when scrolled
window.addEventListener(
  'scroll',
  () => header.classList.toggle('scrolled', window.scrollY > 12),
  { passive: true }
);

// Highlight the nav link of the section currently on screen
const links = menu.querySelectorAll('a');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(a => {
      const active = a.getAttribute('href') === '#' + entry.target.id;
      a.classList.toggle('active', active);
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });

document.querySelectorAll('main section').forEach(s => observer.observe(s));

document.getElementById('year').textContent = new Date().getFullYear();
