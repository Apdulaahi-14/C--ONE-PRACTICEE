/* ══════════════════════════════════════════════════════════════
   PharmaCare — Pharmacy Management System · prototype interactions
   ══════════════════════════════════════════════════════════════ */

/* ─────────────── data ─────────────── */
const MEDICINES = [
  { name: 'Paracetamol 500mg', generic: 'Acetaminophen', category: 'Analgesics', batch: 'PC-2201', expiry: '2028-04-30', stock: 480, reorder: 100, buy: 0.90, sell: 2.00, supplier: 'Somali Medical Supply' },
  { name: 'Amoxicillin 500mg', generic: 'Amoxicillin', category: 'Antibiotics', batch: 'AM-1180', expiry: '2027-08-31', stock: 12, reorder: 60, buy: 2.20, sell: 4.50, supplier: 'Somali Medical Supply' },
  { name: 'Azithromycin 250mg', generic: 'Azithromycin', category: 'Antibiotics', batch: 'AZ-4471', expiry: '2027-11-30', stock: 96, reorder: 40, buy: 3.10, sell: 5.80, supplier: 'Dahab Pharma Wholesale' },
  { name: 'Metformin 850mg', generic: 'Metformin HCl', category: 'Antidiabetics', batch: 'MF-3320', expiry: '2028-01-31', stock: 210, reorder: 80, buy: 2.40, sell: 4.50, supplier: 'Al-Nuur Pharmaceuticals' },
  { name: 'Insulin Glargine', generic: 'Insulin glargine', category: 'Antidiabetics', batch: 'IG-3310', expiry: '2027-02-02', stock: 4, reorder: 12, buy: 14.00, sell: 22.00, supplier: 'Al-Nuur Pharmaceuticals' },
  { name: 'Artemether/Lumefantrine', generic: 'Coartem', category: 'Antimalarials', batch: 'AL-7742', expiry: '2027-09-30', stock: 15, reorder: 30, buy: 4.20, sell: 7.00, supplier: 'Somali Medical Supply' },
  { name: 'Ceftriaxone 1g', generic: 'Ceftriaxone sodium', category: 'Antibiotics', batch: 'CR-8821', expiry: '2027-01-14', stock: 40, reorder: 25, buy: 5.60, sell: 9.50, supplier: 'Dahab Pharma Wholesale' },
  { name: 'Salbutamol Inhaler', generic: 'Salbutamol', category: 'Respiratory', batch: 'SB-2204', expiry: '2027-03-11', stock: 8, reorder: 15, buy: 6.40, sell: 10.50, supplier: 'Horn Medical Distributors' },
  { name: 'Vitamin C 1000mg', generic: 'Ascorbic acid', category: 'Vitamins', batch: 'VC-5521', expiry: '2028-06-30', stock: 320, reorder: 60, buy: 1.20, sell: 3.00, supplier: 'Dahab Pharma Wholesale' },
  { name: 'Diclofenac Gel 50g', generic: 'Diclofenac sodium', category: 'Analgesics', batch: 'DG-1180', expiry: '2027-02-21', stock: 26, reorder: 20, buy: 2.80, sell: 5.00, supplier: 'Horn Medical Distributors' },
  { name: 'Oral Rehydration Salts', generic: 'ORS sachets', category: 'Vitamins', batch: 'OR-9032', expiry: '2027-12-31', stock: 10, reorder: 40, buy: 0.35, sell: 0.90, supplier: 'Somali Medical Supply' },
  { name: 'Omeprazole 20mg', generic: 'Omeprazole', category: 'Analgesics', batch: 'OM-6614', expiry: '2028-03-31', stock: 148, reorder: 50, buy: 1.60, sell: 3.40, supplier: 'Al-Nuur Pharmaceuticals' },
  { name: 'Cetirizine 10mg', generic: 'Cetirizine HCl', category: 'Respiratory', batch: 'CT-2280', expiry: '2027-10-31', stock: 0, reorder: 30, buy: 0.70, sell: 1.80, supplier: 'Somali Medical Supply' },
  { name: 'Amlodipine 5mg', generic: 'Amlodipine besylate', category: 'Analgesics', batch: 'AP-4408', expiry: '2028-05-31', stock: 175, reorder: 60, buy: 1.10, sell: 2.60, supplier: 'Dahab Pharma Wholesale' },
  { name: 'Ibuprofen 400mg', generic: 'Ibuprofen', category: 'Analgesics', batch: 'IB-7712', expiry: '2028-02-29', stock: 265, reorder: 80, buy: 0.80, sell: 2.20, supplier: 'Somali Medical Supply' },
  { name: 'Ferrous Sulphate 200mg', generic: 'Iron supplement', category: 'Vitamins', batch: 'FS-3384', expiry: '2027-07-31', stock: 54, reorder: 40, buy: 0.60, sell: 1.50, supplier: 'Al-Nuur Pharmaceuticals' }
];

const PAGE_META = {
  dashboard:  { eyebrow: 'Overview',  title: 'Dashboard' },
  inventory:  { eyebrow: 'Inventory', title: 'Medicines' },
  pos:        { eyebrow: 'Counter',   title: 'Point of Sale' },
  suppliers:  { eyebrow: 'Purchasing', title: 'Suppliers' },
  customers:  { eyebrow: 'Patients',  title: 'Customers' },
  reports:    { eyebrow: 'Analytics', title: 'Reports' },
  settings:   { eyebrow: 'System',    title: 'Settings' }
};

const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const money = n => '$' + n.toFixed(2);

/* ─────────────── navigation ─────────────── */
const app = $('#app');

function showScreen(name) {
  if (!PAGE_META[name]) return;
  $$('.screen').forEach(s => s.classList.toggle('is-active', s.id === 'screen-' + name));
  $$('.nav__item').forEach(n => n.classList.toggle('is-active', n.dataset.screen === name));
  $('#pageEyebrow').textContent = PAGE_META[name].eyebrow;
  $('#pageTitle').textContent = PAGE_META[name].title;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (name === 'dashboard' || name === 'reports') drawCharts();
}

document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-screen]');
  if (trigger) { showScreen(trigger.dataset.screen); }
});

/* ─────────────── login / logout ─────────────── */
$('#loginForm').addEventListener('submit', e => {
  e.preventDefault();
  $('#loginScreen').classList.add('is-hidden');
  app.classList.remove('is-hidden');
  showScreen('dashboard');
  drawCharts();
  toast('Signed in as Abdi Hassan — Pharmacist');
});

$('#logoutBtn').addEventListener('click', () => {
  app.classList.add('is-hidden');
  $('#loginScreen').classList.remove('is-hidden');
});

/* ─────────────── charts ─────────────── */
function chartCanvas(svg, fallbackW, fallbackH) {
  const rect = svg.getBoundingClientRect();
  const W = Math.round(rect.width) || fallbackW;
  const H = Math.round(rect.height) || fallbackH;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  return { W, H };
}

function revenueChart() {
  const svg = $('#revenueChart');
  if (!svg) return;
  const { W, H } = chartCanvas(svg, 620, 200);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const sales = [820, 1040, 760, 1180, 960, 1612, 1284];
  const buys  = [400, 520, 380, 610, 470, 720, 540];
  const top = 16, bottom = H - 24, left = 8, right = W - 8;
  const max = 1800;
  const slot = (right - left) / days.length;
  const barW = Math.max(9, Math.min(16, slot * 0.2));
  let out = '';

  for (let i = 0; i <= 3; i++) {
    const v = max / 3 * i;
    const y = bottom - (v / max) * (bottom - top);
    out += `<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="#eef3f7" stroke-width="1" stroke-dasharray="${i === 0 ? '0' : '3 5'}"/>`;
    out += `<text x="${left + 1}" y="${y - 6}" font-size="9" fill="#9aadbc" font-weight="600">$${Math.round(v)}</text>`;
  }

  days.forEach((d, i) => {
    const cx = left + slot * i + slot / 2;
    const hS = (sales[i] / max) * (bottom - top);
    const hB = (buys[i] / max) * (bottom - top);
    out += `<defs><linearGradient id="gs${i}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2bb3ad"/><stop offset="100%" stop-color="#0e7490"/>
      </linearGradient></defs>`;
    out += `<rect x="${cx - barW - 2}" y="${bottom - hS}" width="${barW}" height="${hS}" rx="4" fill="url(#gs${i})"/>`;
    out += `<rect x="${cx + 2}" y="${bottom - hB}" width="${barW}" height="${hB}" rx="4" fill="#dbeafe"/>`;
    out += `<text x="${cx}" y="${bottom + 16}" font-size="9.5" fill="#8296a8" text-anchor="middle" font-weight="600">${d}</text>`;
  });

  svg.innerHTML = out;
}

function monthlyChart() {
  const svg = $('#monthlyChart');
  if (!svg) return;
  const { W, H } = chartCanvas(svg, 620, 240);

  const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const vals = [22.4, 26.1, 24.8, 31.2, 28.6, 34.0, 30.4, 36.2, 33.1, 38.0, 35.4, 38.4];
  const top = 16, bottom = H - 26, left = 8, right = W - 8;
  const max = 44;
  const slot = (right - left) / vals.length;
  const barW = Math.max(10, Math.min(26, slot * 0.52));
  let out = '';

  for (let i = 0; i <= 4; i++) {
    const v = max / 4 * i;
    const y = bottom - (v / max) * (bottom - top);
    out += `<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="#eef3f7" stroke-dasharray="${i === 0 ? '0' : '3 5'}"/>`;
    out += `<text x="${left + 1}" y="${y - 6}" font-size="9" fill="#9aadbc" font-weight="600">$${Math.round(v)}k</text>`;
  }

  vals.forEach((v, i) => {
    const h = (v / max) * (bottom - top);
    const x = left + slot * i + (slot - barW) / 2;
    const isLast = i === vals.length - 1;
    out += `<defs><linearGradient id="m${i}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${isLast ? '#0e7490' : '#3fc1ba'}"/>
        <stop offset="100%" stop-color="${isLast ? '#0b5262' : '#14919b'}"/>
      </linearGradient></defs>`;
    out += `<rect x="${x}" y="${bottom - h}" width="${barW}" height="${h}" rx="5" fill="url(#m${i})" opacity="${isLast ? 1 : 0.85}"/>`;
    out += `<text x="${x + barW / 2}" y="${bottom + 16}" font-size="9.5" fill="#8296a8" text-anchor="middle" font-weight="600">${months[i]}</text>`;
  });

  svg.innerHTML = out;
}

function donut(el, segments, width = 15) {
  if (!el) return;
  const r = 62, c = 2 * Math.PI * r;
  let offset = 0;
  el.innerHTML = `<circle cx="70" cy="70" r="${r}" stroke="#eef3f7" stroke-width="${width}"/>` +
    segments.map(s => {
      const len = (s.value / 100) * c;
      const el_ = `<circle cx="70" cy="70" r="${r}" stroke="${s.color}" stroke-width="${width}"
        stroke-dasharray="${Math.max(len - 3, 1)} ${c - Math.max(len - 3, 1)}"
        stroke-dashoffset="${-offset}" />`;
      offset += len;
      return el_;
    }).join('');
}

function drawCharts() {
  revenueChart();
  monthlyChart();
  donut($('#stockDonut'), [
    { value: 85.6, color: '#14919b' },
    { value: 4.8,  color: '#f59e0b' },
    { value: 6.4,  color: '#8b5cf6' },
    { value: 3.2,  color: '#ef4444' }
  ]);
  donut($('#categoryDonut'), [
    { value: 32, color: '#14919b' },
    { value: 26, color: '#3b82f6' },
    { value: 21, color: '#8b5cf6' },
    { value: 21, color: '#f59e0b' }
  ]);
}

/* ─────────────── inventory ─────────────── */
function stockState(m) {
  if (m.stock === 0) return 'out';
  if (new Date(m.expiry) - new Date() < 1000 * 60 * 60 * 24 * 60) return 'expiring';
  if (m.stock <= m.reorder) return 'low';
  return 'in';
}

function stockCell(m) {
  const pct = Math.min(100, Math.round((m.stock / Math.max(m.reorder * 4, 1)) * 100));
  const state = m.stock === 0 ? 'out' : (m.stock <= m.reorder ? 'low' : '');
  return `<div class="stock-cell">
      <strong>${m.stock} <span style="font-weight:500;color:#8296a8;font-size:11px">units</span></strong>
      <div class="stock-bar ${state ? 'stock-bar--' + state : ''}"><i style="width:${state === 'out' ? 4 : pct}%"></i></div>
    </div>`;
}

function statusBadge(m) {
  const s = stockState(m);
  if (s === 'out') return '<span class="badge badge--danger">Out of stock</span>';
  if (s === 'expiring') return '<span class="badge badge--info">Expiring soon</span>';
  if (s === 'low') return '<span class="badge badge--warn">Low stock</span>';
  return '<span class="badge badge--ok">In stock</span>';
}

function renderInventory() {
  const body = $('#medicineBody');
  if (!body) return;
  const q = $('#inventorySearch').value.trim().toLowerCase();
  const cat = $('#categoryFilter').value;
  const status = $('#statusFilter').value;

  const rows = MEDICINES.filter(m => {
    const matchQ = !q || (m.name + ' ' + m.generic + ' ' + m.batch).toLowerCase().includes(q);
    const matchCat = cat === 'all' || m.category === cat;
    const matchStatus = status === 'all' || stockState(m) === status;
    return matchQ && matchCat && matchStatus;
  });

  $('#rowCount').textContent = rows.length;

  if (!rows.length) {
    body.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:34px;color:#8296a8">No medicines match your filters.</td></tr>`;
    return;
  }

  body.innerHTML = rows.map(m => {
    const exp = new Date(m.expiry);
    const expStr = exp.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    return `<tr>
      <td><div class="cell-main"><span class="avatar avatar--sq">${m.name.slice(0, 2).toUpperCase()}</span>
        <div><b>${m.name}</b><small>${m.generic}</small></div></div></td>
      <td><span class="chip">${m.category}</span></td>
      <td>${m.batch}<br><small>Exp ${expStr}</small></td>
      <td class="ta-c">${stockCell(m)}</td>
      <td class="ta-r">${money(m.buy)}</td>
      <td class="ta-r"><b>${money(m.sell)}</b></td>
      <td><small>${m.supplier}</small></td>
      <td>${statusBadge(m)}</td>
      <td class="ta-r"><button class="icon-btn icon-btn--sm" title="Edit"><svg viewBox="0 0 24 24"><use href="#i-edit"/></svg></button></td>
    </tr>`;
  }).join('');
}

['inventorySearch', 'categoryFilter', 'statusFilter'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', renderInventory);
});

/* ─────────────── POS ─────────────── */
const cart = new Map();
let payment = 'Cash';

function visibleProducts() {
  const q = $('#posSearch').value.trim().toLowerCase();
  const activeChip = $('.chip-filter.is-active');
  const cat = activeChip ? activeChip.textContent.trim() : 'All';
  return MEDICINES.filter(m => {
    const matchQ = !q || (m.name + ' ' + m.generic).toLowerCase().includes(q);
    const matchCat = cat === 'All' || m.category === cat;
    return matchQ && matchCat;
  });
}

function renderProducts() {
  const grid = $('#productGrid');
  if (!grid) return;
  const items = visibleProducts();
  grid.innerHTML = items.map((m, i) => `
    <button class="product ${m.stock === 0 ? 'is-out' : ''}" data-med="${i}" data-name="${m.name}">
      <span class="product__icon"><svg viewBox="0 0 24 24"><use href="#i-pill"/></svg></span>
      <span class="product__name">${m.name}</span>
      <span class="product__meta">${m.category} · ${m.stock} in stock</span>
      <span class="product__foot">
        <span class="product__price">${money(m.sell)}</span>
        <span class="product__add"><svg viewBox="0 0 24 24"><use href="#i-plus"/></svg></span>
      </span>
    </button>`).join('');

  $$('.product', grid).forEach(btn => {
    btn.addEventListener('click', () => {
      const m = items[Number(btn.dataset.med)];
      addToCart(m);
    });
  });
}

function addToCart(m) {
  if (!m || m.stock === 0) return;
  const line = cart.get(m.name) || { price: m.sell, qty: 0, stock: m.stock, name: m.name };
  if (line.qty >= line.stock) { toast('No more stock available for ' + m.name); return; }
  line.qty += 1;
  cart.set(m.name, line);
  renderCart();
}

function renderCart() {
  const wrap = $('#cartItems');
  if (!wrap) return;

  if (!cart.size) {
    wrap.innerHTML = `<div class="cart-empty">
        <svg viewBox="0 0 24 24"><use href="#i-cart"/></svg>
        <p>Cart is empty.<br>Select a medicine to begin.</p>
      </div>`;
  } else {
    wrap.innerHTML = [...cart.values()].map(l => `
      <div class="cart-item" data-name="${l.name}">
        <div>
          <p class="cart-item__name">${l.name}</p>
          <p class="cart-item__meta">${money(l.price)} each</p>
        </div>
        <div class="cart-item__right">
          <div class="qty">
            <button data-act="dec">−</button><span>${l.qty}</span><button data-act="inc">+</button>
          </div>
          <span class="cart-item__price">${money(l.price * l.qty)}</span>
          <button class="cart-item__remove" data-act="rm" title="Remove">
            <svg viewBox="0 0 24 24"><use href="#i-close"/></svg>
          </button>
        </div>
      </div>`).join('');
  }

  const subtotal = [...cart.values()].reduce((s, l) => s + l.price * l.qty, 0);
  const discount = subtotal * 0.05;
  const total = subtotal - discount;

  $('#sumSubtotal').textContent = money(subtotal);
  $('#sumDiscount').textContent = '− ' + money(discount);
  $('#sumTotal').textContent = money(total);
  $('#btnTotal').textContent = money(total);
}

$('#cartItems').addEventListener('click', e => {
  const act = e.target.closest('[data-act]');
  if (!act) return;
  const name = e.target.closest('.cart-item').dataset.name;
  const line = cart.get(name);
  if (!line) return;

  if (act.dataset.act === 'inc') {
    if (line.qty >= line.stock) { toast('Stock limit reached'); return; }
    line.qty += 1;
  }
  if (act.dataset.act === 'dec') {
    line.qty -= 1;
    if (line.qty <= 0) cart.delete(name);
  }
  if (act.dataset.act === 'rm') cart.delete(name);
  renderCart();
});

$('#clearCart').addEventListener('click', () => { cart.clear(); renderCart(); });

$$('.chip-filter').forEach(chip => {
  chip.addEventListener('click', () => {
    $$('.chip-filter').forEach(c => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    renderProducts();
  });
});

$('#posSearch').addEventListener('input', renderProducts);

$$('.pay-method').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.pay-method').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    payment = btn.textContent.trim();
  });
});

$('#completeSale').addEventListener('click', () => {
  if (!cart.size) { toast('Cart is empty — add a medicine first'); return; }

  const subtotal = [...cart.values()].reduce((s, l) => s + l.price * l.qty, 0);
  const discount = subtotal * 0.05;
  const total = subtotal - discount;
  const lines = [...cart.values()].map(l =>
    `<div class="receipt__line"><span>${l.name} × ${l.qty}</span><span>${money(l.price * l.qty)}</span></div>`).join('');

  $('#receiptBody').innerHTML = `
    <div class="receipt__logo"><svg viewBox="0 0 24 24"><use href="#i-pill"/></svg></div>
    <h4>PharmaCare Pharmacy</h4>
    <p>Makka Al Mukarama Rd · Mogadishu<br>Licence PH-MOG-2026-0142</p>
    <div class="receipt__meta">
      <span>INV-2092</span><span>29 Dec 2026 · 10:24</span>
    </div>
    <div class="receipt__lines">${lines}</div>
    <div class="receipt__totals">
      <div class="receipt__line"><span>Subtotal</span><span>${money(subtotal)}</span></div>
      <div class="receipt__line"><span>Discount (5%)</span><span>− ${money(discount)}</span></div>
      <div class="receipt__line"><span>Payment</span><span>${payment}</span></div>
      <div class="receipt__line receipt__line--total"><span>Total paid</span><span>${money(total)}</span></div>
    </div>
    <div class="receipt__thanks">Sale completed · Served by Abdi Hassan</div>`;

  openModal('#receiptModal');
  cart.clear();
  renderCart();
});

$('#newSaleBtn').addEventListener('click', () => {
  closeModals();
  showScreen('pos');
  toast('Ready for the next customer');
});

/* ─────────────── modals ─────────────── */
function openModal(sel) { $(sel).classList.remove('is-hidden'); }
function closeModals() { $$('.modal').forEach(m => m.classList.add('is-hidden')); }

$$('[data-close-modal]').forEach(btn => btn.addEventListener('click', closeModals));
$$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModals(); }));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModals();
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    $('#globalSearch').focus();
  }
});

$('#openAddMedicine').addEventListener('click', () => {
  $('#medicineForm').reset();
  openModal('#addMedicineModal');
});

$('#saveMedicine').addEventListener('click', () => {
  const f = $('#medicineForm');
  if (!f.reportValidity()) return;
  const d = new FormData(f);
  MEDICINES.unshift({
    name: d.get('name'),
    generic: '—',
    category: d.get('category'),
    batch: d.get('batch'),
    expiry: d.get('expiry'),
    stock: Number(d.get('qty')) || 0,
    reorder: Number(d.get('reorder')) || 0,
    buy: Number(d.get('buy')) || 0,
    sell: Number(d.get('sell')) || 0,
    supplier: d.get('supplier')
  });
  closeModals();
  renderInventory();
  renderProducts();
  toast(d.get('name') + ' added to inventory');
});

/* ─────────────── global search ─────────────── */
$('#globalSearch').addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const q = e.target.value.trim();
  if (!q) return;
  showScreen('inventory');
  $('#inventorySearch').value = q;
  renderInventory();
  toast(`Searching inventory for “${q}”`);
});

/* ─────────────── toasts ─────────────── */
function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<svg viewBox="0 0 24 24"><use href="#i-check"/></svg><span>${msg}</span>`;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('is-out'); setTimeout(() => el.remove(), 240); }, 2800);
}

/* ─────────────── init ─────────────── */
renderInventory();
renderProducts();
renderCart();
drawCharts();
window.addEventListener('resize', drawCharts);
