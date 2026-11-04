/* ==================================================================
   COR & FLOR · Catálogo online
   Código compartilhado entre a home, a categoria e o produto:
   - dados do catálogo (estático + painel admin)
   - card de produto
   - "Minha seleção": a cliente junta peças e manda tudo num WhatsApp só
   - animações (revelar no scroll, menu, pétalas, botões flutuantes)
   ================================================================== */

const CF = {
  whats: '5561999219841',
  site: 'https://coreflor.com.br',
  storeKey: 'cf_selecao',
};

/* ---------- Ícones (traço, sem preenchimento) ---------- */
const ICON = {
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.16c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z"/></svg>',
  bag: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
  plus: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  arrow: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-6 6 6-6 6"/></svg>',
  left: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m5-6-6 6 6 6"/></svg>',
  x: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  up: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>',
  flower: '<svg viewBox="-50 -50 100 100" aria-hidden="true"><g fill="currentColor">' +
    [0, 45, 90, 135, 180, 225, 270, 315].map(r => `<path d="M0,-4 C-10,-6 -20,-18 -16,-32 C-10,-44 4,-44 6,-32 C8,-22 6,-12 0,-4Z" transform="rotate(${r})"/>`).join('') +
    '</g><circle r="4.5" fill="#FBF6F2"/><circle r="2.2" fill="currentColor"/></svg>',
  petal: '<svg viewBox="-25 -45 50 50" aria-hidden="true"><path d="M0,-4 C-10,-6 -20,-18 -16,-32 C-10,-44 4,-44 6,-32 C8,-22 6,-12 0,-4Z" fill="currentColor"/></svg>',
};

/* ---------- Categorias (mesmas regras do painel e do gerar-seo.mjs) ---------- */
const CATS = [
  { key: 'vestidos',    label: 'Vestidos & Saias',  test: p => /vestidos|vestido|saia/i.test(p.category) },
  { key: 'conjuntos',   label: 'Conjuntos',         test: p => /conjuntos|conjunto/i.test(p.category) },
  { key: 'blusas',      label: 'Blusas & Tops',     test: p => /blusas|blusa|regata|body|top/i.test(p.category) },
  { key: 'calcas',      label: 'Calças',            test: p => /calcas|calça/i.test(p.category) },
  { key: 'shorts',      label: 'Shorts',            test: p => /shorts|short/i.test(p.category) },
  { key: 'macacoes',    label: 'Macacões',          test: p => /macacoes|macacão|macacao/i.test(p.category) },
  { key: 'macaquinhos', label: 'Macaquinhos',       test: p => /macaquinhos|macaquinho/i.test(p.category) },
  { key: 'blazers',     label: 'Blazers & Coletes', test: p => /blazers|blazer|colete/i.test(p.category) },
];
const catOf = p => CATS.find(c => c.test(p)) || null;
const catLabel = p => (catOf(p)?.label) || (p.category ? p.category.charAt(0).toUpperCase() + p.category.slice(1) : 'Coleção');

/* ---------- Utilidades ---------- */
const BRL = n => 'R$ ' + Number(n || 0).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const productUrl = p => 'produto.html?id=' + encodeURIComponent(p.id);
const productAbsUrl = p => CF.site + '/' + productUrl(p);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Catálogo final = products-data.js + o que foi editado no painel admin
   (status ativo/inativo, estoque, preços, fotos, produtos novos). */
const catalogReady = (typeof applyProductOverrides === 'function' && typeof products !== 'undefined')
  ? applyProductOverrides(products).catch(() => products)
  : Promise.resolve(typeof products !== 'undefined' ? products : []);

const findProduct = id => (typeof products !== 'undefined' ? products : []).find(p => String(p.id) === String(id));

/* ==================================================================
   WHATSAPP
   Sem emojis na mensagem (viram "�" no caminho); rótulos em *negrito*.
   ================================================================== */
const waLink = msg => `https://wa.me/${CF.whats}?text=${encodeURIComponent(msg)}`;
const WA_GERAL = waLink('Olá! Vim pelo catálogo online da Cor & Flor e gostaria de atendimento.');

function msgPeca(p, o = {}) {
  const linhas = [
    p.outOfStock
      ? 'Olá! Vi no catálogo da Cor & Flor uma peça que está esgotada e gostaria de saber se ela volta:'
      : 'Olá! Vim pelo catálogo da Cor & Flor e quero pedir esta peça:',
    '',
    `*Peça:* ${p.name}`,
  ];
  if (o.piece) linhas.push(`*Opção:* ${o.piece}`);
  linhas.push(`*Cor:* ${o.color || 'A combinar'}`);
  linhas.push(`*Tamanho:* ${o.size || 'A combinar'}`);
  if (o.qty && o.qty > 1) linhas.push(`*Quantidade:* ${o.qty}`);
  linhas.push(`*Valor:* ${BRL(o.price ?? p.price)}`);
  linhas.push(`*Link:* ${productAbsUrl(p)}`);
  linhas.push('', p.outOfStock ? 'Pode me avisar quando chegar?' : 'Pode confirmar a disponibilidade e me passar as opções de entrega?');
  return linhas.join('\n');
}

function msgSelecao(itens) {
  const linhas = ['Olá! Montei minha seleção no catálogo da Cor & Flor:', ''];
  let total = 0;
  itens.forEach((it, i) => {
    total += it.price * it.qty;
    linhas.push(`*${i + 1}. ${it.name}*`);
    const det = [];
    if (it.piece) det.push(`Opção: ${it.piece}`);
    det.push(`Cor: ${it.color || 'A combinar'}`);
    det.push(`Tamanho: ${it.size || 'A combinar'}`);
    det.push(`Qtd: ${it.qty}`);
    linhas.push(det.join(' | '));
    linhas.push(`${BRL(it.price * it.qty)}  ${CF.site}/produto.html?id=${encodeURIComponent(it.id)}`, '');
  });
  linhas.push(`*Total estimado:* ${BRL(total)}`, '', 'Pode confirmar a disponibilidade e me passar as opções de pagamento e entrega?');
  return linhas.join('\n');
}

/* ==================================================================
   MINHA SELEÇÃO (guardada só neste navegador)
   ================================================================== */
const Selecao = {
  itens: [],
  load() {
    try { this.itens = JSON.parse(localStorage.getItem(CF.storeKey) || '[]'); } catch { this.itens = []; }
    if (!Array.isArray(this.itens)) this.itens = [];
  },
  save() {
    try { localStorage.setItem(CF.storeKey, JSON.stringify(this.itens)); } catch { /* modo privado */ }
    renderSelecao();
  },
  key: it => [it.id, it.piece || '', it.color || '', it.size || ''].join('|'),
  add(p, o = {}) {
    const it = {
      id: String(p.id), name: p.name, image: p.image,
      price: Number(o.price ?? p.price) || 0,
      piece: o.piece || '', color: o.color || '', size: o.size || '',
      qty: Math.max(1, Number(o.qty) || 1),
    };
    const k = this.key(it);
    const ja = this.itens.find(x => this.key(x) === k);
    if (ja) ja.qty += it.qty; else this.itens.push(it);
    this.save();
    const btn = $('#open-sel');
    if (btn) { btn.classList.remove('is-bump'); void btn.offsetWidth; btn.classList.add('is-bump'); }
  },
  has: id => Selecao.itens.some(x => x.id === String(id)),
  count() { return this.itens.reduce((a, b) => a + b.qty, 0); },
  total() { return this.itens.reduce((a, b) => a + b.price * b.qty, 0); },
};

function injectShell() {
  const shell = document.createElement('div');
  shell.innerHTML = `
    <div class="veil-bg" id="sel-veil"></div>
    <aside class="drawer" id="sel-drawer" aria-hidden="true" aria-label="Minha seleção" role="dialog">
      <header class="drawer__head">
        <h3>Minha <em>seleção</em></h3>
        <button class="ic-btn" id="sel-close" aria-label="Fechar seleção">${ICON.x}</button>
      </header>
      <p class="drawer__hint">${ICON.wa}<span>Junte as peças que amou e envie tudo de uma vez no WhatsApp. A gente confirma tamanho, cor e entrega com você.</span></p>
      <ul class="drawer__list" id="sel-list"></ul>
      <footer class="drawer__foot" id="sel-foot">
        <div class="drawer__total"><span>Total estimado</span><strong id="sel-total">R$ 0,00</strong></div>
        <a class="btn btn--wa btn--block" id="sel-send" href="#" target="_blank" rel="noopener">${ICON.wa} Enviar pedido no WhatsApp</a>
        <p class="drawer__note">Nenhum pagamento é feito no site. O pedido é finalizado no atendimento.</p>
      </footer>
    </aside>
    <div class="toast" id="toast" role="status" aria-live="polite"><span id="toast-msg"></span><button type="button" id="toast-act">Ver seleção</button></div>
    <a class="float-wa" href="${WA_GERAL}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">${ICON.wa}</a>
    <button class="to-top" id="to-top" aria-label="Voltar ao topo">
      <svg viewBox="0 0 52 52" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><circle class="prog" cx="26" cy="26" r="24" fill="none" stroke-width="2"/></svg>
      ${ICON.up}
    </button>`;
  document.body.append(...shell.children);
}

function renderSelecao() {
  const list = $('#sel-list'); if (!list) return;
  const n = Selecao.count();
  $$('[data-sel-count]').forEach(el => { el.textContent = n; el.classList.toggle('is-on', n > 0); });
  $('#sel-foot').style.display = n ? '' : 'none';
  if (!n) {
    list.innerHTML = `<li class="drawer__empty">${ICON.flower}<h4>Sua seleção está vazia</h4><p>Toque no <b>+</b> das peças que você amou para montar seu pedido.</p></li>`;
  } else {
    list.innerHTML = Selecao.itens.map((it, i) => `
      <li class="sel-item">
        <a href="produto.html?id=${encodeURIComponent(it.id)}"><img src="${esc(it.image)}" alt="${esc(it.name)}" loading="lazy"></a>
        <div>
          <h4>${esc(it.name)}</h4>
          <p>${[it.piece, it.color && 'Cor ' + it.color, it.size ? 'Tam. ' + it.size : 'Tamanho a combinar'].filter(Boolean).map(esc).join(' · ')}</p>
          <span class="price__now">${BRL(it.price * it.qty)}</span>
        </div>
        <div class="sel-item__side">
          <button class="sel-remove" data-sel-rm="${i}">Remover</button>
          <div class="qty"><button data-sel-q="${i}" data-d="-1" aria-label="Diminuir">−</button><span>${it.qty}</span><button data-sel-q="${i}" data-d="1" aria-label="Aumentar">+</button></div>
        </div>
      </li>`).join('');
  }
  $('#sel-total').textContent = BRL(Selecao.total());
  $('#sel-send').href = n ? waLink(msgSelecao(Selecao.itens)) : WA_GERAL;
  $$('.card__add').forEach(b => {
    const on = Selecao.has(b.dataset.add);
    b.classList.toggle('is-on', on);
    b.innerHTML = on ? ICON.check : ICON.plus;
  });
}

function openSel()  { $('#sel-drawer').classList.add('is-open'); $('#sel-veil').classList.add('is-open'); $('#sel-drawer').setAttribute('aria-hidden', 'false'); document.body.classList.add('is-locked'); }
function closeSel() { $('#sel-drawer').classList.remove('is-open'); $('#sel-veil').classList.remove('is-open'); $('#sel-drawer').setAttribute('aria-hidden', 'true'); document.body.classList.remove('is-locked'); }

let _toastT;
function toast(msg, withAction = true) {
  const t = $('#toast'); if (!t) return;
  $('#toast-msg').textContent = msg;
  $('#toast-act').style.display = withAction ? '' : 'none';
  t.classList.add('is-on');
  clearTimeout(_toastT);
  _toastT = setTimeout(() => t.classList.remove('is-on'), 3600);
}

/* ==================================================================
   CARD DE PRODUTO
   ================================================================== */
function cardHTML(p, i = 0, reveal = true) {
  const off = p.originalPrice && p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
  const badge = p.outOfStock ? '<span class="card__badge card__badge--out">Esgotada</span>'
    : off ? `<span class="card__badge card__badge--sale">-${off}%</span>`
    : p.badge && p.badge !== 'TESTE' ? `<span class="card__badge">${esc(p.badge === 'NOVO' ? 'Novidade' : p.badge === 'EXCLUSIVO' ? 'Exclusiva' : p.badge === 'SALE' ? 'Oferta' : p.badge)}</span>` : '';
  const fotos = (p.images && p.images.length ? p.images : [p.image]).filter(Boolean);
  const alt = fotos[1] ? `<img class="alt" src="${esc(fotos[1])}" alt="" loading="lazy" decoding="async">` : '';
  const sw = (p.colors || []).slice(0, 4).map(c => `<span style="background:${esc(c.hex || c)}" title="${esc(c.name || '')}"></span>`).join('');
  const on = Selecao.has(p.id);
  return `
    <article class="card${reveal ? ' reveal' : ''}${p.outOfStock ? ' is-out' : ''}" style="--d:${(i % 4) * 0.08}s">
      <div class="card__frame">
      <a class="card__media" href="${productUrl(p)}" aria-label="${esc(p.name)}">
        ${badge}
        <img src="${esc(fotos[0])}" alt="${esc(p.name)}" loading="lazy" decoding="async" onload="this.parentNode.classList.add('is-loaded')">
        ${alt}
      </a>
      <div class="card__quick">
        <a class="btn btn--wa" href="${waLink(msgPeca(p))}" target="_blank" rel="noopener" >${ICON.wa} ${p.outOfStock ? 'Avise-me' : 'Pedir'}</a>
        <button class="card__add${on ? ' is-on' : ''}" data-add="${esc(p.id)}" aria-label="Adicionar ${esc(p.name)} à minha seleção">${on ? ICON.check : ICON.plus}</button>
      </div>
      </div>
      <div class="card__info">
        <span class="card__cat">${esc(catLabel(p))}</span>
        <h3 class="card__name"><a href="${productUrl(p)}">${esc(p.name)}</a></h3>
        <div class="card__row">
          <div class="price">
            <span class="price__now">${BRL(p.price)}</span>
            ${off ? `<span class="price__was">${BRL(p.originalPrice)}</span>` : ''}
          </div>
          <div class="swatches">${sw}</div>
        </div>
      </div>
    </article>`;
}

/* Adicionar pelo card: sem escolher tamanho, fica "a combinar" no WhatsApp */
function addFromCard(id) {
  const p = findProduct(id); if (!p) return;
  if (Selecao.has(id)) { openSel(); return; }
  const o = {};
  if ((p.sizes || []).length === 1) o.size = p.sizes[0];
  if ((p.colors || []).length === 1) o.color = p.colors[0].name;
  Selecao.add(p, o);
  toast(`${p.name} entrou na sua seleção`);
}

/* ==================================================================
   ANIMAÇÕES E INTERFACE
   ================================================================== */
const revealIO = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    revealIO.unobserve(e.target);
  });
}, { rootMargin: '0px 0px -8% 0px', threshold: .08 }) : null;

function observeReveals(root = document) {
  $$('.reveal, .reveal-img, .split, [data-inview]', root).forEach(el => {
    if (el.classList.contains('is-in')) return;
    if (revealIO) revealIO.observe(el); else el.classList.add('is-in');
  });
}

/* Quebra o título em palavras para elas subirem uma a uma */
function splitWords(el) {
  if (el.dataset.split) return;
  el.dataset.split = '1';
  let i = 0;
  const walk = node => {
    Array.from(node.childNodes).forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.style.setProperty('--i', i++); s.textContent = part;
          w.append(s); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el);
}

function initNav() {
  const nav = $('#nav'); if (!nav) return;
  let last = window.scrollY, ticking = false;
  const toTop = $('#to-top');
  const prog = toTop ? $('circle.prog', toTop) : null;
  const update = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 20);
    const menuOpen = $('#mmenu')?.classList.contains('is-open');
    nav.classList.toggle('is-hidden', !menuOpen && y > 400 && y > last + 4);
    if (y < last - 4 || y < 400) nav.classList.remove('is-hidden');
    last = y;
    if (toTop) {
      toTop.classList.toggle('is-on', y > 700);
      const max = document.documentElement.scrollHeight - innerHeight;
      if (prog) prog.style.strokeDashoffset = 151 - 151 * Math.min(1, y / (max || 1));
    }
    $('.mbar')?.classList.toggle('is-on', y > 520);
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
  toTop?.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  const mm = $('#mmenu');
  const setMenu = open => {
    if (!mm) return;
    mm.classList.toggle('is-open', open);
    mm.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.classList.toggle('is-locked', open);
  };
  $('#burger')?.addEventListener('click', () => setMenu(true));
  $('#mmenu-close')?.addEventListener('click', () => setMenu(false));
  $$('#mmenu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
}

function initPetals(host, n = 12) {
  if (!host || reduceMotion) return;
  const colors = ['#D4679A', '#EFC6D6', '#C4956A', '#9B3068'];
  const mobile = innerWidth < 720;
  for (let i = 0; i < (mobile ? Math.ceil(n / 2) : n); i++) {
    const el = document.createElement('span');
    el.className = 'petal';
    el.innerHTML = ICON.petal;
    const s = 10 + Math.random() * 14;
    el.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;color:${colors[i % colors.length]};` +
      `animation-duration:${12 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s;` +
      `--dx:${(Math.random() * 160 - 80).toFixed(0)}px;--rot:${(Math.random() * 720 - 360).toFixed(0)}deg`;
    host.append(el);
  }
}

/* Vídeos só baixam quando chegam perto da tela e pausam fora dela */
function initVideos() {
  const vids = $$('video[data-src]'); if (!vids.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) {
      if (!v.src) { v.src = v.dataset.src; v.load(); }
      v.play?.().catch(() => {});
    } else v.pause?.();
  }), { rootMargin: '200px 0px' });
  vids.forEach(v => io.observe(v));
}

/* Desestimula cópia (clique direito, seleção, atalhos), sem afetar formulários */
function initProtection() {
  const editable = t => t instanceof Element && t.closest('input, textarea, select, [contenteditable="true"]');
  ['contextmenu', 'copy', 'cut', 'selectstart', 'dragstart'].forEach(ev =>
    document.addEventListener(ev, e => { if (!editable(e.target)) e.preventDefault(); }));
  const blocked = new Set(['c', 'a', 'x', 's', 'p', 'u']);
  document.addEventListener('keydown', e => {
    if (editable(e.target)) return;
    if ((e.ctrlKey || e.metaKey) && blocked.has(e.key.toLowerCase())) e.preventDefault();
  });
}

function initFooter() {
  const d = $('#footer-date');
  if (d) d.textContent = new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function hideVeil() {
  const v = $('#veil');
  document.documentElement.classList.add('is-ready');
  if (v) v.classList.add('is-done');
}

/* ---------- Eventos globais (delegação) ---------- */
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) { e.preventDefault(); addFromCard(add.dataset.add); return; }
  const q = e.target.closest('[data-sel-q]');
  if (q) {
    const it = Selecao.itens[+q.dataset.selQ];
    if (it) { it.qty += +q.dataset.d; if (it.qty < 1) Selecao.itens.splice(+q.dataset.selQ, 1); Selecao.save(); }
    return;
  }
  const rm = e.target.closest('[data-sel-rm]');
  if (rm) { Selecao.itens.splice(+rm.dataset.selRm, 1); Selecao.save(); return; }
  if (e.target.closest('#open-sel, #toast-act, [data-open-sel]')) { e.preventDefault(); $('#toast')?.classList.remove('is-on'); openSel(); return; }
  if (e.target.closest('#sel-close, #sel-veil')) closeSel();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSel(); });

/* ---------- Partida ---------- */
Selecao.load();
injectShell();
renderSelecao();
initNav();
initFooter();
initProtection();
initVideos();
$$('[data-split]').forEach(el => { splitWords(el); el.classList.add('split'); });
observeReveals();
$$('a[data-wa]').forEach(a => { a.href = WA_GERAL; a.target = '_blank'; a.rel = 'noopener'; });

/* O véu de abertura sai assim que a página pinta (no máximo 1,4 s) */
if (document.readyState === 'complete') setTimeout(hideVeil, 350);
else addEventListener('load', () => setTimeout(hideVeil, 250));
setTimeout(hideVeil, 1400);
addEventListener('pageshow', e => { if (e.persisted) { hideVeil(); Selecao.load(); renderSelecao(); } });
