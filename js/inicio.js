VISTAS.push(() => {
  const s = stats();
  document.querySelectorAll('[data-stat]').forEach(el => { const k = el.dataset.stat; el.textContent = k === 'prom' ? s.prom + ' min' : s[k]; });
});
