(function () {
  const $ = s => document.querySelector(s);
  const esc = Gallery.esc;
  const root = document.documentElement;

  /* معاينة مسودة لوحة التحكم: index.html?draft */
  if (/[?&]draft\b/.test(location.search)) {
    try {
      const d = JSON.parse(localStorage.getItem('bl-draft'));
      if (d && Array.isArray(d.shots)) window.SHOTS = d.shots;
    } catch (e) {}
    document.body.insertAdjacentHTML('beforeend',
      '<div class="draft-bar">وضع المعاينة: هاد شكل المسودة، مش الموقع المنشور.<a href="admin.html">ارجع للوحة التحكم</a></div>');
  }

  let lang = 'ar';
  try { const saved = localStorage.getItem('bl-lang'); if (saved === 'ar' || saved === 'en') lang = saved; } catch (e) {}

  const swap = fn => (document.startViewTransition ? document.startViewTransition(fn) : fn());

  function render() {
    const t = CONTENT.text[lang];
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-t]').forEach(el => { el.innerHTML = t[el.dataset.t] ?? ''; });
    $('#langBtn').textContent = t.lang;
    $('#langBtn').setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    $('#themeBtn').setAttribute('aria-label', t.theme || 'Theme');
    $('#lbClose').setAttribute('aria-label', t.close);
    $('#lbPrev').setAttribute('aria-label', t.prev);
    $('#lbNext').setAttribute('aria-label', t.next);

    Gallery.renderFeatured($('#featured'));
    Gallery.renderSections($('#sections'), $('#subnav'), lang);

    const vis = Gallery.visible();
    const stats = [
      [vis.length, t.statWorks],
      [CONTENT.brands.length, t.statBrands],
      [CONTENT.sections.filter(sec => vis.some(s => s.cat === sec.key)).length, t.statCats]
    ];
    $('#stats').innerHTML = stats.map(([n, label]) => `<li><b>${n}</b><span>${esc(label)}</span></li>`).join('');

    const brands = CONTENT.brands.map(b => `<li>${esc(b)}</li>`).join('');
    $('#brands').innerHTML = brands + brands.replace(/<li>/g, '<li aria-hidden="true">');

    $('#history').innerHTML = CONTENT.history.map(h =>
      `<li><time>${esc(h[lang].years)}</time><div><b>${esc(h[lang].role)}</b><span>${esc(h.org)}</span></div></li>`).join('');
    $('#contactLinks').innerHTML = CONTENT.contact.map(c =>
      `<a class="btn ${c.primary ? 'solid' : 'ghost'}" href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c[lang])}</a>`).join('');

    watchSections();
  }

  /* فتح العرض المكبّر */
  document.addEventListener('click', e => {
    const tile = e.target.closest('.tile');
    if (!tile) return;
    const listName = tile.closest('[data-list]').dataset.list;
    Lightbox.open(Gallery.lists[listName], +tile.dataset.id);
  });

  /* تبديل اللغة */
  $('#langBtn').addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('bl-lang', lang); } catch (e) {}
    swap(render);
  });

  /* تبديل الوضع الفاتح/الداكن */
  $('#themeBtn').addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    swap(() => { root.dataset.theme = next; });
    try { localStorage.setItem('bl-theme', next); } catch (e) {}
  });

  /* ظل الهيدر بعد السكرول */
  const head = $('.site-head');
  const onScroll = () => head.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* تمييز القسم الحالي بالشريط */
  let observer;
  function watchSections() {
    if (observer) observer.disconnect();
    if (!('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const key = en.target.id.replace('sec-', '');
        document.querySelectorAll('.subnav a').forEach(a => a.classList.toggle('active', a.dataset.sec === key));
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('#sections section').forEach(s => observer.observe(s));
  }

  $('#year').textContent = new Date().getFullYear();
  render();
})();
