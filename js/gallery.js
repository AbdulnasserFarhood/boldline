/* بناء الشبكات من البيانات */
window.Gallery = (function () {
  const CDN = 'https://cdn.dribbble.com/userupload/';
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // بيقبل رابط دريبل كامل، أو المسار بعد userupload/، أو أي رابط/مسار صورة عادي
  function normPath(p) {
    p = String(p || '').trim();
    const m = p.match(/cdn\.dribbble\.com\/userupload\/([^?#]+)/);
    return m ? m[1] : p;
  }
  function imgUrl(p, w) {
    p = normPath(p);
    const dribbble = !/^(https?:|data:|blob:|\/|\.)/.test(p) && p.includes('/file/');
    return dribbble ? CDN + p + '?resize=' + w + 'x0' : p;
  }
  const shotUrl = id => 'https://dribbble.com/shots/' + id;
  const visible = () => SHOTS.filter(s => !s.hidden);

  const lists = {}; // اسم القائمة → التصاميم (للعرض المكبّر)

  function tile(s, size) {
    size = size || s.size || 'm';
    const w = size === 'm' ? 900 : 1600;
    const fit = s.fit === 'contain' ? ' contain' : '';
    const vars = [];
    if (s.pos) vars.push('--pos:' + s.pos);
    if (s.zoom && s.zoom != 1) vars.push('--zoom:' + s.zoom);
    const style = vars.length ? ` style="${esc(vars.join(';'))}"` : '';
    // الثمبنيل للواجهة، والصورة الأصلية للعرض المكبّر
    return `<button class="tile ${size}${fit}" type="button" data-id="${s.id}"${style}>
      <img src="${esc(imgUrl(s.thumb || s.img, w))}" alt="${esc(s.title)}" loading="lazy" decoding="async">
      <span class="cap"><b>${esc(s.title)}</b><i aria-hidden="true">↗</i></span>
    </button>`;
  }

  function featured() {
    return visible().filter(s => s.featured).sort((a, b) => a.featured - b.featured);
  }

  function renderFeatured(el) {
    const list = featured();
    lists.featured = list;
    el.closest('section').hidden = !list.length;
    el.innerHTML = list.map((s, i) => tile(s, i === 0 ? 'l' : 'm')).join('');
  }

  function renderSections(el, nav, lang) {
    el.innerHTML = '';
    nav.innerHTML = '';
    CONTENT.sections.forEach(sec => {
      const items = visible().filter(s => s.cat === sec.key);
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

  return { renderFeatured, renderSections, lists, imgUrl, normPath, shotUrl, visible, esc };
})();
