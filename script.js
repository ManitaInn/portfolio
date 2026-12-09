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

// Projects: scroll row with arrows + All / Team / Personal filter
const row = document.getElementById('project-row');
const cards = row.querySelectorAll('.card');
const arrows = document.querySelector('.arrows');
const [prevBtn, nextBtn] = arrows.querySelectorAll('.arrow');

function updateArrows() {
  const max = row.scrollWidth - row.clientWidth;
  arrows.hidden = max <= 1;                 // nothing to scroll: hide arrows
  prevBtn.disabled = row.scrollLeft <= 1;
  nextBtn.disabled = row.scrollLeft >= max - 1;
}

[prevBtn, nextBtn].forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = [...cards].find((c) => !c.hidden);
    const step = card ? card.offsetWidth + 20 : row.clientWidth;
    row.scrollBy({ left: step * Number(btn.dataset.dir) });
  });
});

row.addEventListener('scroll', updateArrows, { passive: true });
window.addEventListener('resize', updateArrows);

const filters = document.querySelectorAll('.filter');
filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    const type = btn.dataset.filter;
    filters.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    cards.forEach((c) => {
      c.hidden = type !== 'all' && c.dataset.type !== type;
    });
    row.scrollLeft = 0;
    updateArrows();
  });
});

updateArrows();
