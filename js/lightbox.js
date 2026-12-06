window.Lightbox = (function () {
  const dlg = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  const title = document.getElementById('lbTitle');
  const link = document.getElementById('lbLink');
  let list = [], cur = 0;

  function show(i) {
    cur = (i + list.length) % list.length;
    const s = list[cur];
    img.src = Gallery.imgUrl(s.img, 1600);
    img.alt = s.title;
    title.textContent = s.title;
    link.href = Gallery.shotUrl(s.id);
  }

  function open(items, id) {
    list = items;
    const i = list.findIndex(s => s.id === id);
    show(i < 0 ? 0 : i);
    dlg.showModal();
  }

  document.getElementById('lbClose').onclick = () => dlg.close();
  document.getElementById('lbPrev').onclick = () => show(cur - 1);
  document.getElementById('lbNext').onclick = () => show(cur + 1);

  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.classList.contains('lb') || e.target.classList.contains('lb-ph')) dlg.close();
  });
  dlg.addEventListener('keydown', e => {
    const rtl = document.documentElement.dir === 'rtl';
    if (e.key === 'ArrowRight') show(cur + (rtl ? -1 : 1));
    if (e.key === 'ArrowLeft') show(cur + (rtl ? 1 : -1));
  });

  return { open };
})();