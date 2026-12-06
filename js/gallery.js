/* بناء الشبكات من البيانات */
window.Gallery = (function () {
  const CDN = 'https://cdn.dribbble.com/userupload/';
  const imgUrl = (path, w) => CDN + path + '?resize=' + w + 'x0';
  const shotUrl = id => 'https://dribbble.com/shots/' + id;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const lists = {}; // اسم القائمة → مصفوفة التصاميم (للعرض المكبّر)

  function tile(s, size) {
    size = size || s.size || 'm';
    const w = size === 'm' ? 800 : 1400;
    const fit = s.fit === 'contain' ? ' contain' : '';
    return `<button class="tile ${size}${fit}" type="button" data-id="${s.id}">
      <img src="${imgUrl(s.img, w)}" alt="${esc(s.title)}" loading="lazy">
      <span class="cap">${esc(s.title)}</span>
    </button>`;
  }

  function featured() {
    return SHOTS.filter(s => s.featured).sort((a, b) => a.featured - b.featured);
  }

  function renderFeatured(el) {
    const list = featured();
    lists.featured = list;
    // الأول كبير، والباقي عادي
    el.innerHTML = list.map((s, i) => tile(s, i === 0 ? 'l' : 'm')).join('');
  }

  function renderSections(el, nav, lang) {
    el.innerHTML = '';
    nav.innerHTML = '';
    CONTENT.sections.forEach(sec => {
      const items = SHOTS.filter(s => s.cat === sec.key);
      if (!items.length) return;
      lists[sec.key] = items;
      const t = sec[lang];

      nav.insertAdjacentHTML('beforeend', `<a href="#sec-${sec.key}" data-sec="${sec.key}">${esc(t.title)}</a>`);
      el.insertAdjacentHTML('beforeend', `
        <section class="wrap" id="sec-${sec.key}" aria-labelledby="h-${sec.key}">
          <div class="head">
            <h2 id="h-${sec.key}">${esc(t.title)}<sup>${items.length}</sup></h2>
            <p>${esc(t.desc)}</p>
          </div>
          <div class="gallery" data-list="${sec.key}">${items.map(s => tile(s)).join('')}</div>
        </section>`);
    });
  }

  return { renderFeatured, renderSections, lists, imgUrl, shotUrl };
})();