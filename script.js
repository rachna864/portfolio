// Highlights the section you're reading in the top bar. Icons are inline Lucide SVGs (ISC licence), so nothing loads from a CDN.
{
  const links = [...document.querySelectorAll('.nav a')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach(a => a.removeAttribute('aria-current'));
        const a = map.get(e.target.id);
        if (a) a.setAttribute('aria-current', 'true');
      }
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) navObserver.observe(el); });
  }
}

// Soft fade-in as cards and sections scroll into view. Skipped for people who prefer less motion.
{
  const items = document.querySelectorAll('.case, .card, .principles li, .problem, .side li, .job, .skills > div, .edu li, .metrics li');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }
}
