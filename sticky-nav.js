(() => {
  const masthead = document.querySelector('.masthead');
  if (!masthead) return;
  const update = () => {
    const offset = Math.ceil(masthead.getBoundingClientRect().height) + 12;
    document.documentElement.style.setProperty('--masthead-clearance', offset + 'px');
  };
  update();
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(masthead);
  else window.addEventListener('resize', update, {passive: true});
})();
