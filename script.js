// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Skills: fade in one by one when scrolled into view
const grid = document.getElementById('skills');
grid.querySelectorAll('.skill').forEach((el, i) => el.style.setProperty('--i', i));

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      grid.classList.add('is-visible');
      io.disconnect();
    }
  }, { threshold: 0.2 });
  io.observe(grid);
} else {
  grid.classList.add('is-visible');
}

// Projects: All / Team / Personal filter
const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');

filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    const type = btn.dataset.filter;
    filters.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    projects.forEach((p) => {
      p.hidden = type !== 'all' && p.dataset.type !== type;
    });
  });
});
