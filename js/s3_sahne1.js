(function () {
  'use strict';
  const T = window.TOB = window.TOB || {}; T.s3 = T.s3 || {};
  const TUR = { kelime: { soluk: .14, kuyruk: 2 }, harf: { soluk: .16, kuyruk: 6 } };
  T.s3.sahne1 = {
    kur(main, { q, g, AZ, MOBIL }) {
      if (AZ) return;
      const aydinlat = (el, tetik) => {
        const h = el.dataset.ay === 'harf', { soluk, kuyruk } = TUR[el.dataset.ay];
        const s = SplitText.create(el, { type: h ? 'words,chars' : 'words', wordsClass: 'kelime', charsClass: 'harf' });
        const p = h ? s.chars : s.words; g.set(p, { opacity: soluk });
        g.to(p, { opacity: 1, ease: 'none', duration: kuyruk, stagger: 1, scrollTrigger: { scrub: true, ...tetik } });
      };
      const giris = q('#ndn-b', main); giris && aydinlat(giris, { trigger: giris, start: 'center 88%', end: 'center 52%' });
      const aln = q('[data-aln]', main);
      const ay = aln && q('[data-ay]', aln);
      aln && aydinlat(ay, MOBIL ? { trigger: ay, start: 'top 85%', end: 'center 50%' } : { trigger: aln, start: 'top 50%', end: () => '+=' + .9 * innerHeight });
    },
  };
})();
