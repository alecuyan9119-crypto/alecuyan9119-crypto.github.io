window.TOB = window.TOB || {};
window.TOB.sayfalar = window.TOB.sayfalar || {};
window.TOB.sayfalar.iletisim = (main, { q, g, AZ, MOBIL }) => {
  const kutu = q('[data-hrt]', main), ic = q('[data-hrt-k]', main);
  if (kutu && ic && !AZ && !MOBIL) g.fromTo(ic, { yPercent: -15 }, { yPercent: 15, ease: 'none', scrollTrigger: { trigger: kutu, start: 'top bottom', end: 'bottom top', scrub: .5 } });
};
