const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');

if (menu && nav) {
  const setMenuOpen = (open) => {
    menu.setAttribute('aria-expanded', String(open));
    nav.dataset.open = String(open);
  };

  setMenuOpen(false);
  menu.hidden = false;
  menu.closest('.masthead').classList.add('menu-ready');
  menu.addEventListener('click', () => setMenuOpen(menu.getAttribute('aria-expanded') === 'false'));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menu.focus();
    }
  });
}

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('has-entered');
        reveal.unobserve(entry.target);
      }
    }
  }, { threshold: 0.14 });

  document.querySelectorAll('[data-reveal]').forEach((element) => reveal.observe(element));
}

