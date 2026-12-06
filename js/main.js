(function () {
  const $ = s => document.querySelector(s);
  let lang = 'ar';
  try { const saved = localStorage.getItem('bl-lang'); if (saved === 'ar' || saved === 'en') lang = saved; } catch (e) {}

  function render() {
    const t = CONTENT.text[lang];
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-t]').forEach(el => { el.innerHTML = t[el.dataset.t]; });
    $('#langBtn').textContent = t.lang;
    $('#langBtn').setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    $('#lbClose').setAttribute('aria-label', t.close);
    $('#lbPrev').setAttribute('aria-label', t.prev);
    $('#lbNext').setAttribute('aria-label', t.next);

    Gallery.renderFeatured($('#featured'));
    Gallery.renderSections($('#sections'), $('#subnav'), lang);

    $('#brands').innerHTML = CONTENT.brands.map(b => `<li>${b}</li>`).join('');
    $('#history').innerHTML = CONTENT.history.map(h =>
      `<li><time>${h[lang].years}</time><div><b>${h[lang].role}</b><span>${h.org}</span></div></li>`).join('');
    $('#contactLinks').innerHTML = CONTENT.contact.map(c =>
      `<a class="btn ${c.primary ? 'solid' : 'ghost'}" href="${c.url}" target="_blank" rel="noopener">${c[lang]}</a>`).join('');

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
    render();
  });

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