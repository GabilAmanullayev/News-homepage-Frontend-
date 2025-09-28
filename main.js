document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const navLists = document.querySelector('.nav-lists');

  if (!toggle || !navLists) {
    console.error('Nav toggle veya nav lists bulunamadı.');
    return;
  }

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isExpanded = navLists.classList.toggle('active');
    toggle.setAttribute('aria-expanded', isExpanded);
    if (isExpanded) {
      navLists.querySelector('li').focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (!navLists.contains(e.target) && !toggle.contains(e.target)) {
      navLists.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLists.classList.contains('active')) {
      navLists.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
});