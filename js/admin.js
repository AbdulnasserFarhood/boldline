/* لوحة التحكم: بتعدّل نسخة من البيانات وبتطلّع shots.js جديد */
(function () {
  const KEY = 'bl-draft';
  const $ = (s, r = document) => r.querySelector(s);
  const esc = Gallery.esc;
  const clone = o => JSON.parse(JSON.stringify(o));
  const ORIGINAL = JSON.stringify(window.SHOTS);
  const CATS = CONTENT.sections.map(s => ({ key: s.key, title: s.ar.title }));
  const SIZE = { m: 'عادي', l: 'كبير', xl: 'عرض كامل' };

  /* ── تحميل المسودة المحفوظة بالمتصفح ── */
  let shots = null;
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (d && Array.isArray(d.shots) && JSON.stringify(d.shots) !== ORIGINAL) {
      if (d.base === ORIGINAL || confirm('ملف shots.js تغيّر من آخر مرة اشتغلت هون.\n\nموافق = كمّل على المسودة القديمة\nإلغاء = ابدأ من الملف الجديد')) shots = d.shots;
    }
  } catch (e) {}
  if (!shots) shots = clone(window.SHOTS);

  let tab = 'featured';

  function commit() {
    try { localStorage.setItem(KEY, JSON.stringify({ base: ORIGINAL, shots })); } catch (e) {}
    render();
  }

  /* ── أدوات الترتيب ── */
  function items() {
    return tab === 'featured'
      ? shots.filter(s => s.featured).sort((a, b) => a.featured - b.featured)
      : shots.filter(s => s.cat === tab);
  }
  function renumber() {
    shots.filter(s => s.featured).sort((a, b) => a.featured - b.featured).forEach((s, i) => { s.featured = i + 1; });
  }
  function applyOrder(list) {
    if (tab === 'featured') list.forEach((s, i) => { s.featured = i + 1; });
    else { let k = 0; shots = shots.map(s => (s.cat === tab ? list[k++] : s)); }
    commit();
  }
  function move(id, to) {
    const list = items();
    const from = list.findIndex(s => s.id === id);
    if (from < 0) return;
    to = Math.max(0, Math.min(list.length - 1, to));
    const [it] = list.splice(from, 1);
    list.splice(to, 0, it);
    applyOrder(list);
  }
  function toggleStar(s) {
    if (s.featured) delete s.featured;
    else s.featured = Math.max(0, ...shots.map(x => x.featured || 0)) + 1;
    renumber(); commit();
  }
  function insertTop(s) {
    const j = shots.findIndex(x => x.cat === s.cat);
    if (j < 0) shots.push(s); else shots.splice(j, 0, s);
  }
  function clean(o) {
    const s = { ...o };
    if (!s.thumb) delete s.thumb;
    if (!s.fit) delete s.fit;
    if (!s.pos || s.pos === '50% 50%') delete s.pos;
    if (!s.zoom || s.zoom == 1) delete s.zoom;
    if (!s.size || s.size === 'm') delete s.size;
    if (!s.hidden) delete s.hidden;
    if (!s.featured) delete s.featured;
    return s;
  }

  /* ── العرض ── */
  function card(s, i) {
    const pos = s.pos || '50% 50%';
    const fit = s.fit === 'contain';
    const st = `object-position:${pos};transform-origin:${pos};transform:scale(${fit ? 1 : (s.zoom || 1)});object-fit:${fit ? 'contain' : 'cover'}`;
    const tags = [SIZE[s.size || 'm']];
    if (s.thumb) tags.push('ثمبنيل خاص');
    if (s.pos || s.zoom) tags.push('قص مخصص');
    return `<li class="card${s.hidden ? ' is-hidden' : ''}" draggable="true" data-id="${s.id}">
      <div class="thumb">
        <img src="${esc(Gallery.imgUrl(s.thumb || s.img, 600))}" style="${esc(st)}" alt="" draggable="false" loading="lazy">
        <span class="badge">${i + 1}</span>${s.hidden ? '<span class="badge hid">مخفي</span>' : ''}
      </div>
      <div class="meta"><b>${esc(s.title)}</b><small>${tags.join(' · ')}</small></div>
      <div class="tools">
        <button type="button" data-act="top" title="لأول القائمة">⤒</button>
        <button type="button" data-act="up" title="خطوة لقدّام">↑</button>
        <button type="button" data-act="down" title="خطوة لورا">↓</button>
        <button type="button" data-act="star" class="${s.featured ? 'on' : ''}" title="مشاريع مختارة">★</button>
        <button type="button" data-act="hide" title="${s.hidden ? 'إظهار' : 'إخفاء'}">${s.hidden ? '◉' : '◌'}</button>
        <button type="button" data-act="edit" class="wide">تعديل</button>
      </div>
    </li>`;
  }

  function renderTabs() {
    const all = [{ key: 'featured', title: '★ المختارة', n: shots.filter(s => s.featured).length }]
      .concat(CATS.map(c => ({ ...c, n: shots.filter(s => s.cat === c.key).length })));
    $('#tabs').innerHTML = all.map(x =>
      `<button type="button" data-tab="${x.key}" class="${x.key === tab ? 'on' : ''}">${esc(x.title)}<span>${x.n}</span></button>`).join('');
  }

  function renderGrid() {
    const list = items();
    $('#hint').textContent = tab === 'featured'
      ? 'اسحب لترتيب المشاريع المختارة. رقم 1 بيطلع كبير، و3 تصاميم بيعطوا أنظف شكل.'
      : 'اسحب الكروت أو استعمل الأسهم. الترتيب هون = الترتيب على الموقع.';
    $('#grid').innerHTML = list.length
      ? list.map(card).join('')
      : `<li class="empty">${tab === 'featured' ? 'ما في مشاريع مختارة. اكبس ★ على أي تصميم.' : 'القسم فاضي.'}</li>`;
  }

  function status() {
    const changed = JSON.stringify(shots) !== ORIGINAL;
    const el = $('#status');
    el.textContent = changed ? '● في تعديلات لسا ما انصدّرت' : 'مطابق لملف shots.js';
    el.classList.toggle('warn', changed);
  }

  function render() { renderTabs(); renderGrid(); status(); }

  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2600);
  }

  /* ── أحداث الشبكة ── */
  $('#tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-tab]');
    if (b) { tab = b.dataset.tab; render(); }
  });

  const grid = $('#grid');
  grid.addEventListener('click', e => {
    const b = e.target.closest('button[data-act]');
    if (!b) return;
    const id = +b.closest('.card').dataset.id;
    const list = items();
    const i = list.findIndex(s => s.id === id);
    const s = list[i];
    switch (b.dataset.act) {
      case 'top': move(id, 0); break;
      case 'up': move(id, i - 1); break;
      case 'down': move(id, i + 1); break;
      case 'star': toggleStar(s); break;
      case 'hide': if (s.hidden) delete s.hidden; else s.hidden = true; commit(); break;
      case 'edit': openEdit(s); break;
    }
  });

  let dragId = null;
  grid.addEventListener('dragstart', e => {
    const li = e.target.closest('.card');
    if (!li) return;
    dragId = +li.dataset.id;
    li.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', li.dataset.id);
  });
  grid.addEventListener('dragover', e => {
    const li = e.target.closest('.card');
    if (!li || dragId === null) return;
    e.preventDefault();
    grid.querySelectorAll('.over').forEach(x => x.classList.remove('over'));
    if (+li.dataset.id !== dragId) li.classList.add('over');
  });
  grid.addEventListener('drop', e => {
    const li = e.target.closest('.card');
    if (!li || dragId === null) return;
    e.preventDefault();
    const to = items().findIndex(s => s.id === +li.dataset.id);
    const id = dragId; dragId = null;
    move(id, to);
  });
  grid.addEventListener('dragend', () => {
    dragId = null;
    grid.querySelectorAll('.over,.dragging').forEach(x => x.classList.remove('over', 'dragging'));
  });

  /* ── نافذة التعديل ── */
  const ed = $('#editDlg'), ef = $('#editForm'), F = n => ef.elements[n];
  const fpIn = $('#fpIn'), fpImg = $('#fpImg'), fpDot = $('#fpDot');
  let editing = null, draft = null;

  function openEdit(s) {
    editing = s; draft = clone(s);
    F('title').value = s.title || '';
    F('cat').value = s.cat;
    F('size').value = s.size || 'm';
    F('thumb').value = s.thumb || '';
    F('img').value = s.img || '';
    F('contain').checked = s.fit === 'contain';
    F('hidden').checked = !!s.hidden;
    F('zoom').value = s.zoom || 1;
    syncPreview();
    ed.showModal();
  }
  function readForm() {
    draft.title = F('title').value.trim();
    draft.cat = F('cat').value;
    draft.size = F('size').value;
    draft.thumb = Gallery.normPath(F('thumb').value);
    draft.img = Gallery.normPath(F('img').value);
    draft.fit = F('contain').checked ? 'contain' : '';
    draft.hidden = F('hidden').checked;
    draft.zoom = +F('zoom').value;
  }
  const setSrc = (im, src) => { if (im.getAttribute('src') !== src) im.src = src; };
  function syncPreview() {
    readForm();
    const src = Gallery.imgUrl(draft.thumb || draft.img, 1200);
    const pos = draft.pos || '50% 50%';
    const [x, y] = pos.split(' ');
    setSrc(fpImg, src);
    fpDot.style.left = x; fpDot.style.top = y;
    $('#zoomOut').textContent = draft.zoom.toFixed(2) + '×';
    ed.querySelectorAll('.pv img').forEach(im => {
      setSrc(im, src);
      Object.assign(im.style, {
        objectPosition: pos, transformOrigin: pos,
        objectFit: draft.fit ? 'contain' : 'cover',
        transform: draft.fit ? 'none' : `scale(${draft.zoom})`
      });
    });
  }

  let picking = false;
  function pick(e) {
    const r = fpImg.getBoundingClientRect();
    const c = v => Math.max(0, Math.min(100, Math.round(v)));
    draft.pos = c((e.clientX - r.left) / r.width * 100) + '% ' + c((e.clientY - r.top) / r.height * 100) + '%';
    syncPreview();
  }
  fpIn.addEventListener('pointerdown', e => { picking = true; fpIn.setPointerCapture(e.pointerId); pick(e); });
  fpIn.addEventListener('pointermove', e => { if (picking) pick(e); });
  fpIn.addEventListener('pointerup', () => { picking = false; });
  $('#centerBtn').onclick = () => { delete draft.pos; F('zoom').value = 1; syncPreview(); };

  ef.addEventListener('input', syncPreview);
  ef.addEventListener('submit', e => {
    e.preventDefault();
    readForm();
    const next = clean(draft);
    const i = shots.indexOf(editing);
    if (i < 0) return ed.close();
    if (next.cat !== editing.cat) { shots.splice(i, 1); insertTop(next); }
    else shots[i] = next;
    ed.close(); commit(); toast('انحفظ ✓');
  });
  $('#editCancel').onclick = $('#editX').onclick = () => ed.close();
  $('#delBtn').onclick = () => {
    if (!confirm('حذف «' + editing.title + '» من الموقع؟')) return;
    shots.splice(shots.indexOf(editing), 1);
    renumber(); ed.close(); commit();
  };

  /* ── إضافة تصميم ── */
  const ad = $('#addDlg'), af = $('#addForm'), A = n => af.elements[n];
  $('#addBtn').onclick = () => {
    af.reset();
    if (tab !== 'featured') A('cat').value = tab;
    ad.showModal();
  };
  $('#addCancel').onclick = $('#addX').onclick = () => ad.close();
  af.addEventListener('submit', e => {
    e.preventDefault();
    const m = A('shot').value.match(/(?:shots\/)?(\d{5,})/);
    if (!m) return alert('ما لقيت رقم الشوت بالرابط.');
    const id = +m[1];
    if (shots.some(s => s.id === id)) return alert('هالتصميم موجود أصلاً.');
    const s = { id, img: Gallery.normPath(A('img').value), title: A('title').value.trim(), cat: A('cat').value };
    insertTop(s);
    tab = s.cat;
    ad.close(); commit(); toast('انضاف لأول القسم ✓');
  });

  /* ── التصدير ── */
  const ORDER = ['id', 'img', 'thumb', 'pos', 'zoom', 'title', 'cat', 'size', 'featured', 'fit', 'hidden'];
  const HEADER = `/*
  هاد الملف انعمل من لوحة التحكم (admin.html). الأسهل تعدّل من هناك.

  id       رقم الشوت على دريبل
  img      الصورة الأصلية (بتطلع بالعرض المكبّر)
  thumb    صورة الواجهة (اختياري): رابط، أو مسار دريبل، أو img/thumbs/name.jpg
  pos      نقطة التركيز بالقص، مثلاً "30% 60%"
  zoom     تكبير الثمبنيل، مثلاً 1.3
  title    الاسم
  cat      القسم: ${CATS.map(c => c.key).join(' | ')}
  size     "m" عادي | "l" كبير | "xl" بعرض الصفحة
  featured رقم = ترتيبه بـ "مشاريع مختارة" (الأول بيطلع كبير)
  fit      "contain" = بلا قص
  hidden   true = مخفي عن الموقع بس محفوظ

  ترتيب السطور داخل كل قسم = ترتيب العرض على الموقع.
*/
`;
  function line(s) {
    const keys = ORDER.filter(k => k in s).concat(Object.keys(s).filter(k => !ORDER.includes(k)));
    return '  { ' + keys.map(k => k + ': ' + JSON.stringify(s[k])).join(', ') + ' }';
  }
  function buildFile() {
    const known = new Set(CATS.map(c => c.key));
    const groups = CATS.map(c => [c.title, shots.filter(s => s.cat === c.key)]);
    groups.push(['أخرى', shots.filter(s => !known.has(s.cat))]);
    const body = groups.filter(g => g[1].length)
      .map(([title, list]) => `\n  /* ───── ${title} ───── */\n` + list.map(line).join(',\n'))
      .join(',\n');
    return HEADER + 'window.SHOTS = [' + body + '\n];\n';
  }

  $('#exportBtn').onclick = () => {
    const url = URL.createObjectURL(new Blob([buildFile()], { type: 'text/javascript' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'shots.js' });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('نزل الملف. استبدل فيه js/data/shots.js وارفعه.');
  };
  $('#copyBtn').onclick = async () => {
    try { await navigator.clipboard.writeText(buildFile()); toast('انْسخ الكود ✓'); }
    catch (e) { toast('ما زبط النسخ، استعمل التنزيل'); }
  };
  $('#resetBtn').onclick = () => {
    if (!confirm('أكيد؟ رح يرجع كل شي متل ملف shots.js الحالي.')) return;
    shots = clone(window.SHOTS);
    try { localStorage.removeItem(KEY); } catch (e) {}
    render();
  };

  /* ── البداية ── */
  const catOpts = CATS.map(c => `<option value="${c.key}">${esc(c.title)}</option>`).join('');
  document.querySelectorAll('select[name=cat]').forEach(s => { s.innerHTML = catOpts; });
  render();
})();
