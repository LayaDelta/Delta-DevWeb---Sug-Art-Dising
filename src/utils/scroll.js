export const smoothScrollTo = (id, offset = 0) => {
  const element = document.getElementById(id);
  if (!element) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = element.getBoundingClientRect().top + window.pageYOffset - offset;

  window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
};
