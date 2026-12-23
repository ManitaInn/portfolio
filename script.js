// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Projects: show arrow buttons only when there are more cards than fit
// (only on the home page, where the projects row exists)
const row = document.getElementById('projects-row');
if (row) {
  const arrows = document.querySelector('.arrows');
  const [prev, next] = arrows.querySelectorAll('.arrow');

  function updateArrows() {
    const max = row.scrollWidth - row.clientWidth;
    arrows.hidden = max <= 1;
    prev.disabled = row.scrollLeft <= 1;
    next.disabled = row.scrollLeft >= max - 1;
  }

  [prev, next].forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = row.querySelector('.project');
      const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
      row.scrollBy({ left: (card.offsetWidth + gap) * Number(btn.dataset.dir) });
    });
  });

  row.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);
  updateArrows();
}
