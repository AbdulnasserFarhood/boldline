window.Lightbox = (function () {
  const dlg = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  const title = document.getElementById('lbTitle');
  const count = document.getElementById('lbCount');
  const link = document.getElementById('lbLink');
  let list = [], cur = 0;

  function preload(i) {
    const s = list[(i + list.length) % list.length];
    if (s) new Image().src = Gallery.imgUrl(s.img, 1600);
  }

  function show(i) {
    if (!list.length) return;
    cur = (i + list.length) % list.length;
    const s = list[cur];
    img.src = Gallery.imgUrl(s.img, 1600); // دايماً الصورة الأصلية
    img.alt = s.title;
    title.textContent = s.title;
    count.textContent = (cur + 1) + ' / ' + list.length;
    link.href = s.url || Gallery.shotUrl(s.id);
    img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
    preload(cur + 1); preload(cur - 1);
  }

  function open(items, id) {
    list = items || [];
    const i = list.findIndex(s => s.id === id);
    show(i < 0 ? 0 : i);
    dlg.showModal();
  }

  const rtl = () => document.documentElement.dir === 'rtl';

  document.getElementById('lbClose').onclick = () => dlg.close();
  document.getElementById('lbPrev').onclick = () => show(cur - 1);
  document.getElementById('lbNext').onclick = () => show(cur + 1);

  dlg.addEventListener('click', e => {
    const c = e.target.classList;
    if (e.target === dlg || c.contains('lb') || c.contains('lb-ph')) dlg.close();
  });
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(cur + (rtl() ? -1 : 1));
    if (e.key === 'ArrowLeft') show(cur + (rtl() ? 1 : -1));
  });

  /* سحب بالإصبع */
  let x0 = null;
  dlg.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) < 50) return;
    show(cur + ((dx < 0) !== rtl() ? 1 : -1));
  });

  return { open };
})();
