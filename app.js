/* ===================================================
   Anticipation App — Core Logic, Responsive UX & Sync
   =================================================== */

const STORAGE_KEYS = {
  ITEMS: 'anticipation_items_v1',
  DELETED: 'anticipation_deleted_v1',
  SETTINGS: 'anticipation_settings_v1'
};

const MODULE_INFO = {
  food: {
    label: '美食餐廳',
    icon: '🍽️',
    namePlaceholder: '例如：麵屋一燈、赤鐵廣島燒、屋馬燒肉',
    addressPlaceholder: '例如：104台北市中山區南京東路一段29號'
  },
  cafe: {
    label: '咖啡廳',
    icon: '☕',
    namePlaceholder: '例如：森耕咖啡商行、Fika Fika、興波咖啡',
    addressPlaceholder: '例如：106台北市大安區忠孝東路四段181巷'
  },
  wander: {
    label: '走走晃晃',
    icon: '🚶',
    namePlaceholder: '例如：大安森林公園、北車地下街Y區、中山商圈、大稻埕商圈、淡水商圈、天文館、科教館',
    addressPlaceholder: '例如：111台北市士林區基河路363號'
  },
  experience: {
    label: '生活體驗',
    icon: '🎡',
    namePlaceholder: '例如：草地野餐、看電影、抱石攀岩、手作調香、山裡音樂節、卡丁車',
    addressPlaceholder: '例如：106台北市大安區新生南路二段1號（選填）'
  }
};

const SORT_LABELS = {
  updated: '最新更新',
  rating: '評分高到低',
  visitDate: '踩點日期',
  name: '名稱排序'
};

const CUSTOM_LANDMARK_VALUE = '__custom__';

const DEMO_ITEMS = [
  {
    id: 'demo-food-1',
    type: 'food',
    status: 'done',
    name: '麵屋一燈',
    address: '104台北市中山區南京東路一段29號',
    city: '台北市',
    district: '中山區',
    landmark: '捷運中山',
    location: '台北市 中山區',
    price: '$360',
    cuisine: '拉麵',
    companion: '朋友',
    seating: '',
    quietness: 0,
    vibe: '',
    activityStyle: '',
    reservation: 'no',
    dateFriendly: 'no',
    rating: 4.5,
    visitDate: '2026-11-18',
    notes: '招牌魚介沾麵非常濃郁，現場候位假日大概 20 分鐘。',
    mapUrl: '',
    createdAt: '2026-11-18T12:00:00.000Z',
    updatedAt: '2026-11-18T12:00:00.000Z'
  },
  {
    id: 'demo-food-2',
    type: 'food',
    status: 'wish',
    name: '赤鐵廣島燒',
    address: '103台北市大同區赤峰街49巷2號',
    city: '台北市',
    district: '大同區',
    landmark: '中山商圈 / 赤峰街',
    location: '台北市 大同區',
    price: '約 $400',
    cuisine: '日式鐵板',
    companion: '',
    seating: '',
    quietness: 0,
    vibe: '',
    activityStyle: '',
    reservation: 'yes',
    dateFriendly: 'yes',
    rating: 0,
    visitDate: '',
    notes: '赤峰街人氣名店，熱門時段建議先預約，逛完附近小店可直接來吃。',
    mapUrl: '',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'demo-cafe-1',
    type: 'cafe',
    status: 'done',
    name: '森耕咖啡商行',
    address: '106台北市大安區安和路一段',
    city: '台北市',
    district: '大安區',
    landmark: '捷運信義安和',
    location: '台北市 大安區',
    price: '$180–280',
    cuisine: '',
    companion: '',
    seating: '中',
    quietness: 4,
    vibe: '',
    activityStyle: '',
    reservation: 'no',
    dateFriendly: 'yes',
    rating: 4.5,
    visitDate: '2026-11-29',
    notes: '燈光很柔和，週末下午不會太吵，聊天很舒服，適合約會。',
    mapUrl: '',
    createdAt: '2026-11-29T08:00:00.000Z',
    updatedAt: '2026-11-29T08:00:00.000Z'
  },
  {
    id: 'demo-cafe-2',
    type: 'cafe',
    status: 'wish',
    name: 'Moonshine Coffee',
    address: '110台北市信義區松菸附近',
    city: '台北市',
    district: '信義區',
    landmark: '捷運市政府',
    location: '台北市 信義區',
    price: '約 $250',
    cuisine: '',
    companion: '',
    seating: '不確定',
    quietness: 4,
    vibe: '',
    activityStyle: '',
    reservation: 'depends',
    dateFriendly: 'yes',
    rating: 0,
    visitDate: '',
    notes: '質感很棒的烘焙咖啡店，找個週末下午先去探路。',
    mapUrl: '',
    createdAt: '2026-12-03T10:00:00.000Z',
    updatedAt: '2026-12-03T10:00:00.000Z'
  },
  {
    id: 'demo-wander-1',
    type: 'wander',
    status: 'wish',
    name: '台北市立天文科學教育館',
    address: '111台北市士林區基河路363號',
    city: '台北市',
    district: '士林區',
    landmark: '天文館 / 科教館',
    location: '台北市 士林區',
    price: '$40–100',
    cuisine: '',
    companion: '',
    seating: '',
    quietness: 0,
    vibe: '週末下午 · 雨天備案',
    activityStyle: '',
    reservation: 'no',
    dateFriendly: 'yes',
    rating: 0,
    visitDate: '',
    notes: '逛完天文館還可以順路走去旁邊科教館或士林夜市。',
    mapUrl: '',
    createdAt: '2026-12-04T07:00:00.000Z',
    updatedAt: '2026-12-04T07:00:00.000Z'
  },
  {
    id: 'demo-wander-2',
    type: 'wander',
    status: 'done',
    name: '大稻埕商圈 & 碼頭黃昏',
    address: '103台北市大同區迪化街一段',
    city: '台北市',
    district: '大同區',
    landmark: '大稻埕商圈 / 迪化街',
    location: '台北市 大同區',
    price: '$150',
    cuisine: '',
    companion: '',
    seating: '',
    quietness: 0,
    vibe: '傍晚 5 點 · 吹風看夕陽',
    activityStyle: '',
    reservation: 'no',
    dateFriendly: 'yes',
    rating: 5,
    visitDate: '2026-11-22',
    notes: '下午逛迪化街老店，傍晚走去碼頭看夕陽吹風完全不會尷尬。',
    mapUrl: '',
    createdAt: '2026-11-22T10:00:00.000Z',
    updatedAt: '2026-11-22T10:00:00.000Z'
  },
  {
    id: 'demo-exp-1',
    type: 'experience',
    status: 'wish',
    name: '大安森林公園草地野餐',
    address: '106台北市大安區新生南路二段1號',
    city: '台北市',
    district: '大安區',
    landmark: '大安森林公園',
    location: '台北市 大安區',
    price: '$300',
    cuisine: '',
    companion: '',
    seating: '',
    quietness: 0,
    vibe: '',
    activityStyle: 'static',
    reservation: 'no',
    dateFriendly: 'yes',
    rating: 0,
    visitDate: '',
    notes: '找個涼爽的週六下午，買好咖啡跟甜點鋪野餐墊放空！',
    mapUrl: '',
    createdAt: '2026-12-05T09:00:00.000Z',
    updatedAt: '2026-12-05T09:00:00.000Z'
  },
  {
    id: 'demo-exp-2',
    type: 'experience',
    status: 'wish',
    name: '室內抱石攀岩新手體驗',
    address: '',
    city: '台北市',
    district: '',
    landmark: '',
    location: '台北市',
    price: '$450',
    cuisine: '',
    companion: '',
    seating: '',
    quietness: 0,
    vibe: '',
    activityStyle: 'active',
    reservation: 'depends',
    dateFriendly: 'yes',
    rating: 0,
    visitDate: '',
    notes: '2027 想解鎖的新運動！聽說新手也能很快上手。',
    mapUrl: '',
    createdAt: '2026-12-06T09:00:00.000Z',
    updatedAt: '2026-12-06T09:00:00.000Z'
  }
];

/* ----- App State ----- */
const state = {
  items: [],
  pendingDeletes: [], // [{ id, deletedAt }]
  settings: {
    theme: 'theme-cream',
    syncUrl: '',
    syncToken: '',
    lastSyncedAt: ''
  },
  view: 'home', // 'home' | 'module'
  activeModule: 'food', // 'food' | 'cafe' | 'wander' | 'experience'
  filters: {
    status: 'all', // 'all' | 'wish' | 'done'
    search: '',
    sort: 'updated',
    area: '',
    landmark: '',
    dateOnly: false,
    noReserveOnly: false,
    reserveOnly: false,
    quietOnly: false,
    manySeatsOnly: false,
    activityStyleFilter: '' // '' | 'static' | 'active'
  },
  form: {
    status: 'done',
    type: 'food',
    seating: '中',
    quietness: 4,
    activityStyle: 'static',
    reservation: 'depends',
    dateFriendly: 'depends'
  },
  ideasFilter: 'all', // 'all' | 'static' | 'active'
  syncing: false
};

/* ----- Accessible Modal & Focus Trap Stack ----- */
const modalStack = [];

function getFocusableElements(container) {
  if (!container) return [];
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'summary',
    '[tabindex]:not([tabindex="-1"])'
  ].join(',');

  return Array.from(container.querySelectorAll(selector)).filter(el => {
    if (el.offsetParent === null) return false;
    const style = window.getComputedStyle(el);
    return style.visibility !== 'hidden' && style.display !== 'none';
  });
}

function pushModal(el, { focusEl = null, onClose = null, toggleClass = null } = {}) {
  const returnFocusTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;

  if (toggleClass) {
    el.classList.add(toggleClass);
  } else {
    el.classList.remove('hidden');
  }
  document.body.classList.add('modal-open');

  // Avoid duplicates
  const idx = modalStack.findIndex(m => m.el === el);
  if (idx !== -1) modalStack.splice(idx, 1);
  modalStack.push({ el, returnFocusTo, onClose, toggleClass });

  requestAnimationFrame(() => {
    const target = focusEl && focusEl.offsetParent !== null
      ? focusEl
      : getFocusableElements(el)[0];
    if (target) target.focus({ preventScroll: true });
  });
}

function popModal(el) {
  const idx = modalStack.findIndex(m => m.el === el);
  let entry = null;
  if (idx !== -1) {
    entry = modalStack.splice(idx, 1)[0];
  }

  if (entry && entry.toggleClass) {
    el.classList.remove(entry.toggleClass);
  } else if (el.classList.contains('filter-sheet-open')) {
    el.classList.remove('filter-sheet-open');
  } else {
    el.classList.add('hidden');
  }

  if (modalStack.length === 0) {
    document.body.classList.remove('modal-open');
  }

  if (entry && typeof entry.onClose === 'function') {
    entry.onClose();
  }

  if (entry && entry.returnFocusTo && document.contains(entry.returnFocusTo)) {
    requestAnimationFrame(() => {
      try {
        entry.returnFocusTo.focus({ preventScroll: true });
      } catch (_) {}
    });
  }
}

function handleModalKeydown(e) {
  if (modalStack.length === 0) return;
  const top = modalStack[modalStack.length - 1];

  if (e.key === 'Escape') {
    e.preventDefault();
    popModal(top.el);
    return;
  }

  if (e.key === 'Tab') {
    const focusables = getFocusableElements(top.el);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first || !top.el.contains(document.activeElement)) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last || !top.el.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
  }
}

/* ----- Visual Viewport / Mobile Keyboard Adaptation ----- */
function scrollFieldIntoModalView(target) {
  if (!target || !(target instanceof HTMLElement)) return;
  const scroller = target.closest('.modal-body');
  if (!scroller) return;
  const sRect = scroller.getBoundingClientRect();
  const tRect = target.getBoundingClientRect();
  const pad = 16;
  if (tRect.bottom > sRect.bottom - pad) {
    scroller.scrollTop += (tRect.bottom - sRect.bottom) + pad;
  } else if (tRect.top < sRect.top + pad) {
    scroller.scrollTop -= (sRect.top - tRect.top) + pad;
  }
}

function syncVisualViewport() {
  const viewport = window.visualViewport;
  // Follow the keyboard without resizing or repositioning the layout during pinch zoom.
  const visibleArea = viewport?.scale === 1 ? viewport : null;
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty('--vvh', `${visibleArea?.height ?? window.innerHeight}px`);
  rootStyle.setProperty('--vv-top', `${visibleArea?.offsetTop ?? 0}px`);
  if (!viewport || visibleArea) {
    scrollFieldIntoModalView(document.activeElement);
  }
  // If resized to desktop while mobile filter sheet is open, close sheet cleanly
  if (window.innerWidth >= 1024) {
    const filterPanel = document.getElementById('filter-controls-panel');
    if (filterPanel && filterPanel.classList.contains('filter-sheet-open')) {
      popModal(filterPanel);
    }
  }
}

/* ----- Utilities ----- */
function generateId() {
  if (window.crypto && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'item-' + Date.now() + '-' + Math.random().toString(36).slice(2, 9);
}

function todayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildMapLink(item) {
  if (item.mapUrl && /^https?:\/\//i.test(item.mapUrl.trim())) {
    return item.mapUrl.trim();
  }
  const query = item.address
    ? item.address
    : [item.name, item.city, item.district, item.location].filter(Boolean).join(' ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function formatAreaLabel(item) {
  const combined = [item.city, item.district].filter(Boolean).join(' ');
  return combined || item.location || '';
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

/* ----- Persistence ----- */
function loadLocalState() {
  try {
    const rawItems = localStorage.getItem(STORAGE_KEYS.ITEMS);
    state.items = rawItems ? JSON.parse(rawItems).map(normalizeItem) : [];
  } catch {
    state.items = [];
  }

  try {
    const rawDel = localStorage.getItem(STORAGE_KEYS.DELETED);
    state.pendingDeletes = rawDel ? JSON.parse(rawDel) : [];
  } catch {
    state.pendingDeletes = [];
  }

  try {
    const rawSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (rawSettings) {
      state.settings = { ...state.settings, ...JSON.parse(rawSettings) };
    }
  } catch {
    // keep defaults
  }
}

function saveLocalItems() {
  localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(state.items));
  localStorage.setItem(STORAGE_KEYS.DELETED, JSON.stringify(state.pendingDeletes));
}

function saveSettings() {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
}

/* ----- Theme ----- */
function applyTheme(themeName) {
  const valid = ['theme-cream', 'theme-night', 'theme-minimal'];
  const chosen = valid.includes(themeName) ? themeName : 'theme-cream';
  state.settings.theme = chosen;
  document.body.className = chosen + (modalStack.length > 0 ? ' modal-open' : '');

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.content = chosen === 'theme-night' ? '#10131b' : chosen === 'theme-minimal' ? '#0f172a' : '#2d2620';
  }

  document.querySelectorAll('[data-set-theme]').forEach(btn => {
    btn.classList.toggle('theme-opt-active', btn.dataset.setTheme === chosen);
  });
  saveSettings();
}

/* ----- Google Sheets Cloud Sync (Apps Script Web App) ----- */
function updateSyncIndicator(status, labelText) {
  const targets = [
    { dot: document.getElementById('sync-dot'), label: document.getElementById('sync-label') },
    { dot: document.getElementById('sidebar-sync-dot'), label: document.getElementById('sidebar-sync-label') }
  ];

  targets.forEach(({ dot, label }) => {
    if (!dot || !label) return;
    dot.className = 'sync-dot';
    if (status === 'syncing') {
      dot.classList.add('dot-syncing');
      label.textContent = labelText || '同步中…';
    } else if (status === 'synced') {
      dot.classList.add('dot-synced');
      label.textContent = labelText || '已同步';
    } else if (status === 'error') {
      dot.classList.add('dot-error');
      label.textContent = labelText || '同步失敗';
    } else {
      dot.classList.add('dot-local');
      label.textContent = labelText || '本機儲存';
    }
  });
}

function setSettingsSyncMessage(text, type) {
  const el = document.getElementById('sync-status-message');
  el.textContent = text;
  el.className = 'sync-message' + (type === 'ok' ? ' msg-ok' : type === 'err' ? ' msg-err' : '');
}

async function syncWithCloud({ silent = false } = {}) {
  const url = (state.settings.syncUrl || '').trim();
  if (!url) {
    updateSyncIndicator('local', '本機儲存');
    return { ok: false, reason: 'no-url' };
  }
  if (state.syncing) return { ok: false, reason: 'busy' };

  state.syncing = true;
  updateSyncIndicator('syncing', '同步中…');

  try {
    const res = await fetch(url, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'sync',
        token: state.settings.syncToken || '',
        items: state.items,
        deletedIds: state.pendingDeletes
      })
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    if (!data || data.ok === false) {
      throw new Error(data?.error || '伺服器回傳錯誤');
    }

    if (Array.isArray(data.items)) {
      state.items = data.items.map(normalizeItem);
      state.pendingDeletes = [];
      state.settings.lastSyncedAt = new Date().toISOString();
      saveLocalItems();
      saveSettings();
      renderAll();
    }

    updateSyncIndicator('synced', '已同步');
    if (!silent) {
      const timeStr = new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' });
      setSettingsSyncMessage(`同步成功！共 ${state.items.length} 筆資料（${timeStr}）`, 'ok');
      showToast('已同步至 Google 試算表');
    }
    return { ok: true };
  } catch (err) {
    updateSyncIndicator('error', '同步失敗');
    const msg = `同步失敗：${err.message || '請確認網址、通行碼與部署權限'}`;
    if (!silent) {
      setSettingsSyncMessage(msg, 'err');
      showToast('雲端同步失敗，已保留於本機');
    }
    return { ok: false, error: msg };
  } finally {
    state.syncing = false;
  }
}

function normalizeReservation(val) {
  if (val === 'yes') return 'yes';
  if (val === 'no') return 'no';
  return 'depends';
}

function normalizeDateFriendly(val) {
  if (val === 'yes' || val === true || val === 'true' || val === 'TRUE') return 'yes';
  if (val === 'no' || val === false || val === 'false' || val === 'FALSE') return 'no';
  return 'depends';
}

function normalizeItem(raw) {
  const address = String(raw.address || '').trim();
  let city = String(raw.city || '').trim();
  let district = String(raw.district || '').trim();
  const rawLocation = String(raw.location || '').trim();

  if (!city && !district && window.TAIWAN_DATA) {
    const parsed = window.TAIWAN_DATA.parseTaiwanAddress(address || rawLocation);
    city = parsed.city;
    district = parsed.district;
  }

  const composedLocation = [city, district].filter(Boolean).join(' ') || rawLocation;

  return {
    id: String(raw.id || generateId()),
    type: ['food', 'cafe', 'wander', 'experience'].includes(raw.type) ? raw.type : 'food',
    status: raw.status === 'wish' ? 'wish' : 'done',
    name: String(raw.name || '').trim(),
    address,
    city,
    district,
    landmark: String(raw.landmark || '').trim(),
    location: composedLocation,
    price: String(raw.price || '').trim(),
    cuisine: String(raw.cuisine || '').trim(),
    companion: String(raw.companion || '').trim(),
    seating: ['待確認', '看情況'].includes(String(raw.seating || '').trim()) ? '不確定' : String(raw.seating || '').trim(),
    quietness: Number(raw.quietness) || 0,
    vibe: String(raw.vibe || '').trim(),
    activityStyle: ['static', 'active'].includes(raw.activityStyle) ? raw.activityStyle : '',
    reservation: normalizeReservation(raw.reservation),
    dateFriendly: normalizeDateFriendly(raw.dateFriendly),
    rating: Number(raw.rating) || 0,
    visitDate: String(raw.visitDate || '').trim(),
    notes: String(raw.notes || '').trim(),
    mapUrl: String(raw.mapUrl || '').trim(),
    createdAt: raw.createdAt || new Date().toISOString(),
    updatedAt: raw.updatedAt || new Date().toISOString()
  };
}

/* ----- Navigation ----- */
function updateNavActiveState(activeKey) {
  document.querySelectorAll('.bottom-nav .nav-item[data-nav]').forEach(btn => {
    const isActive = btn.dataset.nav === activeKey;
    btn.classList.toggle('nav-active', isActive);
    btn.setAttribute('aria-current', isActive ? 'page' : 'false');
  });

  document.querySelectorAll('.desktop-sidebar .sidebar-nav-item[data-nav]').forEach(btn => {
    const isActive = btn.dataset.nav === activeKey;
    btn.classList.toggle('sidebar-nav-active', isActive);
    btn.setAttribute('aria-current', isActive ? 'page' : 'false');
  });
}

function updateSidebarCounts() {
  const setCount = (id, n) => {
    const el = document.getElementById(id);
    if (el) el.textContent = n;
  };
  setCount('sidebar-count-all', state.items.length);
  setCount('sidebar-count-food', state.items.filter(i => i.type === 'food').length);
  setCount('sidebar-count-cafe', state.items.filter(i => i.type === 'cafe').length);
  setCount('sidebar-count-wander', state.items.filter(i => i.type === 'wander').length);
  setCount('sidebar-count-experience', state.items.filter(i => i.type === 'experience').length);
}

function navigateToHome() {
  state.view = 'home';
  document.getElementById('view-home').classList.remove('hidden');
  document.getElementById('view-module').classList.add('hidden');
  document.getElementById('top-subtitle').textContent = '2027 LIFE PLAYBOOK';
  document.getElementById('top-title').textContent = 'Anticipation';
  document.getElementById('btn-top-ideas').classList.add('hidden');

  updateNavActiveState('home');
  renderHome();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function resetModuleFilters({ keepStatus = false } = {}) {
  if (!keepStatus) state.filters.status = 'all';
  state.filters.search = '';
  state.filters.sort = 'updated';
  state.filters.area = '';
  state.filters.landmark = '';
  state.filters.dateOnly = false;
  state.filters.noReserveOnly = false;
  state.filters.reserveOnly = false;
  state.filters.quietOnly = false;
  state.filters.manySeatsOnly = false;
  state.filters.activityStyleFilter = '';
  document.getElementById('search-input').value = '';
  document.getElementById('sort-select').value = 'updated';
}

function navigateToModule(moduleType, presetFilter = {}) {
  state.view = 'module';
  state.activeModule = moduleType;
  resetModuleFilters();
  if (presetFilter.status) state.filters.status = presetFilter.status;
  if (presetFilter.dateOnly) state.filters.dateOnly = true;

  document.getElementById('view-home').classList.add('hidden');
  document.getElementById('view-module').classList.remove('hidden');

  const info = MODULE_INFO[moduleType];
  document.getElementById('top-subtitle').textContent = 'POCKET LIST';
  document.getElementById('top-title').textContent = `${info.icon} ${info.label}`;
  document.getElementById('btn-top-ideas').classList.toggle('hidden', moduleType !== 'experience');

  updateNavActiveState(moduleType);
  renderModuleView();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ----- Rendering: Home ----- */
function renderHome() {
  updateSidebarCounts();

  const wishCount = state.items.filter(i => i.status === 'wish').length;
  const doneCount = state.items.filter(i => i.status === 'done').length;
  const dateCount = state.items.filter(i => i.dateFriendly === 'yes').length;

  document.getElementById('stat-wish').textContent = wishCount;
  document.getElementById('stat-done').textContent = doneCount;
  document.getElementById('stat-date').textContent = dateCount;

  const foods = state.items.filter(i => i.type === 'food');
  const cafes = state.items.filter(i => i.type === 'cafe');
  const wanders = state.items.filter(i => i.type === 'wander');
  const exps = state.items.filter(i => i.type === 'experience');

  document.getElementById('home-count-food').textContent =
    `${foods.length} 間 · 想去 ${foods.filter(i => i.status === 'wish').length} / 已吃 ${foods.filter(i => i.status === 'done').length}`;
  document.getElementById('home-count-cafe').textContent =
    `${cafes.length} 間 · 約會精選 ${cafes.filter(i => i.dateFriendly === 'yes').length}`;
  document.getElementById('home-count-wander').textContent =
    `${wanders.length} 個 · 想去 ${wanders.filter(i => i.status === 'wish').length} / 去過 ${wanders.filter(i => i.status === 'done').length}`;
  document.getElementById('home-count-experience').textContent =
    `${exps.length} 項 · 想去 ${exps.filter(i => i.status === 'wish').length} / 已解鎖 ${exps.filter(i => i.status === 'done').length}`;

  const demoBtn = document.getElementById('btn-load-demo');
  demoBtn.classList.toggle('hidden', state.items.length > 0);

  const recentContainer = document.getElementById('home-recent-list');
  if (state.items.length === 0) {
    recentContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">✨</div>
        <div class="empty-title">開始建立你的 2027 口袋地圖</div>
        <div class="empty-desc">先存幾間想去的餐廳、適合約會的咖啡廳，或挑幾個期待的生活體驗吧！</div>
        <div class="empty-actions">
          <button type="button" class="primary-btn" id="btn-empty-first-add">＋ 新增第一筆紀錄</button>
          <button type="button" class="secondary-btn" id="btn-empty-demo">先載入示範資料看看</button>
        </div>
      </div>
    `;
    document.getElementById('btn-empty-first-add').addEventListener('click', () => openEntryModal({ type: 'food', status: 'wish' }));
    document.getElementById('btn-empty-demo').addEventListener('click', loadDemoData);
    return;
  }

  const recent = [...state.items]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 6);

  recentContainer.innerHTML = recent.map(item => renderPlaceCardHTML(item, { showTypeBadge: true })).join('');
  bindCardEvents(recentContainer);
}

/* ----- Rendering: Module View & Active Filters ----- */
function getActiveFilterDescriptors() {
  const list = [];
  if (state.filters.search.trim()) {
    list.push({
      label: `搜尋：${state.filters.search.trim()}`,
      inSheet: false,
      clear: () => {
        state.filters.search = '';
        document.getElementById('search-input').value = '';
      }
    });
  }
  if (state.filters.sort !== 'updated') {
    list.push({
      label: `排序：${SORT_LABELS[state.filters.sort] || state.filters.sort}`,
      inSheet: true,
      clear: () => {
        state.filters.sort = 'updated';
        document.getElementById('sort-select').value = 'updated';
      }
    });
  }
  if (state.filters.area) {
    list.push({
      label: `📍 ${state.filters.area}`,
      inSheet: true,
      clear: () => { state.filters.area = ''; }
    });
  }
  if (state.filters.landmark) {
    list.push({
      label: `🚇 ${state.filters.landmark}`,
      inSheet: true,
      clear: () => { state.filters.landmark = ''; }
    });
  }
  if (state.activeModule === 'experience' && state.filters.activityStyleFilter) {
    list.push({
      label: state.filters.activityStyleFilter === 'static' ? '🎨 靜態' : '⚡ 動態',
      inSheet: true,
      clear: () => { state.filters.activityStyleFilter = ''; }
    });
  }
  if (state.filters.dateOnly) {
    list.push({
      label: '💘 適合約會',
      inSheet: true,
      clear: () => { state.filters.dateOnly = false; }
    });
  }
  if (state.filters.noReserveOnly) {
    list.push({
      label: '🚶 免預約',
      inSheet: true,
      clear: () => { state.filters.noReserveOnly = false; }
    });
  }
  if (state.filters.reserveOnly) {
    list.push({
      label: '📅 需預約',
      inSheet: true,
      clear: () => { state.filters.reserveOnly = false; }
    });
  }
  if (state.activeModule === 'cafe' && state.filters.quietOnly) {
    list.push({
      label: '🤫 安靜 4+',
      inSheet: true,
      clear: () => { state.filters.quietOnly = false; }
    });
  }
  if (state.activeModule === 'cafe' && state.filters.manySeatsOnly) {
    list.push({
      label: '🪑 座位多',
      inSheet: true,
      clear: () => { state.filters.manySeatsOnly = false; }
    });
  }
  return list;
}

function renderModuleView() {
  updateSidebarCounts();

  const info = MODULE_INFO[state.activeModule];
  document.getElementById('top-title').textContent = `${info.icon} ${info.label}`;
  document.getElementById('btn-module-ideas').classList.toggle('hidden', state.activeModule !== 'experience');
  document.getElementById('btn-top-ideas').classList.toggle('hidden', state.activeModule !== 'experience');

  document.querySelectorAll('[data-status]').forEach(chip => {
    chip.classList.toggle('chip-active', chip.dataset.status === state.filters.status);
  });

  // Render module-specific extra filter chips
  const extraContainer = document.getElementById('extra-filters');
  const chips = [];
  if (state.activeModule === 'experience') {
    chips.push(`<button type="button" class="chip ${state.filters.activityStyleFilter === 'static' ? 'chip-active' : ''}" data-style-filter="static">🎨 靜態</button>`);
    chips.push(`<button type="button" class="chip ${state.filters.activityStyleFilter === 'active' ? 'chip-active' : ''}" data-style-filter="active">⚡ 動態</button>`);
  }
  chips.push(`<button type="button" class="chip ${state.filters.dateOnly ? 'chip-active' : ''}" data-extra="dateOnly">💘 適合約會</button>`);
  chips.push(`<button type="button" class="chip ${state.filters.noReserveOnly ? 'chip-active' : ''}" data-extra="noReserveOnly">🚶 免預約</button>`);
  chips.push(`<button type="button" class="chip ${state.filters.reserveOnly ? 'chip-active' : ''}" data-extra="reserveOnly">📅 需預約</button>`);
  if (state.activeModule === 'cafe') {
    chips.push(`<button type="button" class="chip ${state.filters.quietOnly ? 'chip-active' : ''}" data-extra="quietOnly">🤫 安靜 4+</button>`);
    chips.push(`<button type="button" class="chip ${state.filters.manySeatsOnly ? 'chip-active' : ''}" data-extra="manySeatsOnly">🪑 座位多</button>`);
  }
  extraContainer.innerHTML = chips.join('');
  extraContainer.querySelectorAll('[data-extra]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.extra;
      state.filters[key] = !state.filters[key];
      if (key === 'noReserveOnly' && state.filters.noReserveOnly) state.filters.reserveOnly = false;
      if (key === 'reserveOnly' && state.filters.reserveOnly) state.filters.noReserveOnly = false;
      renderModuleView();
    });
  });
  extraContainer.querySelectorAll('[data-style-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.styleFilter;
      state.filters.activityStyleFilter = state.filters.activityStyleFilter === val ? '' : val;
      renderModuleView();
    });
  });

  // Populate dynamic area & landmark filter dropdowns
  const modItems = state.items.filter(i => i.type === state.activeModule);
  populateModuleFilterDropdowns(modItems);
  document.getElementById('sort-select').value = state.filters.sort;

  // Filter items
  const q = state.filters.search.trim().toLowerCase();
  let list = modItems.filter(item => {
    if (state.filters.status !== 'all' && item.status !== state.filters.status) return false;
    if (state.filters.dateOnly && item.dateFriendly !== 'yes') return false;
    if (state.filters.noReserveOnly && item.reservation !== 'no') return false;
    if (state.filters.reserveOnly && item.reservation !== 'yes') return false;
    if (state.activeModule === 'experience' && state.filters.activityStyleFilter && item.activityStyle !== state.filters.activityStyleFilter) return false;
    if (state.activeModule === 'cafe' && state.filters.quietOnly && item.quietness < 4) return false;
    if (state.activeModule === 'cafe' && state.filters.manySeatsOnly && item.seating !== '多') return false;
    if (state.filters.area) {
      const areaLabel = formatAreaLabel(item);
      if (areaLabel !== state.filters.area && item.city !== state.filters.area) return false;
    }
    if (state.filters.landmark && item.landmark !== state.filters.landmark) return false;
    if (q) {
      const haystack = [
        item.name, item.address, item.city, item.district, item.landmark, item.location,
        item.cuisine, item.companion, item.price, item.vibe, item.notes
      ].join(' ').toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  // Sort items
  list.sort((a, b) => {
    if (state.filters.sort === 'rating') {
      return (b.rating || 0) - (a.rating || 0) || new Date(b.updatedAt) - new Date(a.updatedAt);
    }
    if (state.filters.sort === 'visitDate') {
      return (b.visitDate || '').localeCompare(a.visitDate || '') || new Date(b.updatedAt) - new Date(a.updatedAt);
    }
    if (state.filters.sort === 'name') {
      return a.name.localeCompare(b.name, 'zh-Hant');
    }
    return new Date(b.updatedAt) - new Date(a.updatedAt);
  });

  // Update counts, filter button badge, and active filter chips
  const descriptors = getActiveFilterDescriptors();
  const sheetFilterCount = descriptors.filter(d => d.inSheet).length;
  const hasAnyFilter = descriptors.length > 0 || state.filters.status !== 'all';

  const filterBtn = document.getElementById('btn-open-filters');
  const filterBadge = document.getElementById('filter-count-badge');
  filterBtn.classList.toggle('has-active-filters', sheetFilterCount > 0);
  filterBadge.classList.toggle('hidden', sheetFilterCount === 0);
  filterBadge.textContent = sheetFilterCount;

  document.getElementById('module-result-count').textContent =
    modItems.length === list.length
      ? `共 ${list.length} 筆`
      : `顯示 ${list.length} / 共 ${modItems.length} 筆`;

  document.getElementById('btn-sheet-apply-filters').textContent = `查看結果（${list.length} 筆）`;

  const clearAllBtn = document.getElementById('btn-clear-all-filters');
  clearAllBtn.classList.toggle('hidden', !hasAnyFilter);

  const activeChipsEl = document.getElementById('active-filter-chips');
  if (descriptors.length > 0) {
    activeChipsEl.classList.remove('hidden');
    activeChipsEl.innerHTML = descriptors.map((d, idx) => `
      <button type="button" class="active-filter-chip" data-remove-filter="${idx}" aria-label="移除篩選：${escapeHtml(d.label)}">
        <span>${escapeHtml(d.label)}</span>
        <span class="active-chip-x" aria-hidden="true">×</span>
      </button>
    `).join('');
    activeChipsEl.querySelectorAll('[data-remove-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.removeFilter);
        if (descriptors[i]) {
          descriptors[i].clear();
          renderModuleView();
        }
      });
    });
  } else {
    activeChipsEl.classList.add('hidden');
    activeChipsEl.innerHTML = '';
  }

  // Render cards or distinct empty state
  const listEl = document.getElementById('module-card-list');
  if (modItems.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">${info.icon}</div>
        <div class="empty-title">還沒有任何${info.label}紀錄</div>
        <div class="empty-desc">先存幾筆想去的口袋名單，或記錄最近去過的好地方！</div>
        <div class="empty-actions">
          ${state.activeModule === 'experience' ? '<button type="button" class="secondary-btn" id="btn-empty-ideas">💡 找點靈感</button>' : ''}
          <button type="button" class="primary-btn" id="btn-empty-mod-add">＋ 新增${info.label}</button>
        </div>
      </div>
    `;
    const emptyIdeasBtn = document.getElementById('btn-empty-ideas');
    if (emptyIdeasBtn) emptyIdeasBtn.addEventListener('click', openIdeasModal);
    document.getElementById('btn-empty-mod-add').addEventListener('click', () => {
      openEntryModal({ type: state.activeModule, status: 'wish' });
    });
    return;
  }

  if (list.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <div class="empty-title">找不到符合條件的${info.label}</div>
        <div class="empty-desc">可以清除篩選條件或換個關鍵字再試試看。</div>
        <div class="empty-actions">
          <button type="button" class="secondary-btn" id="btn-empty-reset">清除全部篩選</button>
          <button type="button" class="primary-btn" id="btn-empty-mod-add">＋ 新增${info.label}</button>
        </div>
      </div>
    `;
    document.getElementById('btn-empty-reset').addEventListener('click', () => {
      resetModuleFilters();
      renderModuleView();
    });
    document.getElementById('btn-empty-mod-add').addEventListener('click', () => {
      openEntryModal({ type: state.activeModule, status: state.filters.status === 'wish' ? 'wish' : 'done' });
    });
    return;
  }

  listEl.innerHTML = list.map(item => renderPlaceCardHTML(item, { showTypeBadge: false })).join('');
  bindCardEvents(listEl);
}

function renderPlaceCardHTML(item, { showTypeBadge = false } = {}) {
  const info = MODULE_INFO[item.type] || MODULE_INFO.food;
  const statusBadge = item.status === 'wish'
    ? '<span class="badge badge-wish">✨ 想去</span>'
    : '<span class="badge badge-done">✓ 已踩點</span>';
  const typeBadge = showTypeBadge
    ? `<span class="badge badge-type">${info.icon} ${info.label}</span>`
    : '';
  const dateBadge = item.dateFriendly === 'yes'
    ? '<span class="badge badge-date">💘 適合約會</span>'
    : '';
  const reserveBadge = item.reservation === 'yes'
    ? '<span class="badge badge-reserve">📅 需提前預約</span>'
    : '';
  const styleBadge = item.type === 'experience' && item.activityStyle === 'static'
    ? '<span class="badge badge-static">🎨 靜態</span>'
    : (item.type === 'experience' && item.activityStyle === 'active'
      ? '<span class="badge badge-active">⚡ 動態</span>'
      : '');

  const metaParts = [];
  const areaLabel = formatAreaLabel(item);
  if (areaLabel) metaParts.push(`<span class="place-meta-item">📍 ${escapeHtml(areaLabel)}</span>`);
  if (item.landmark) {
    const icon = item.landmark.startsWith('捷運') ? '🚇' : '📌';
    metaParts.push(`<span class="place-meta-item">${icon} ${escapeHtml(item.landmark)}</span>`);
  }
  if (item.reservation === 'no') {
    metaParts.push('<span class="place-meta-item">🚶 免預約</span>');
  }
  if (item.dateFriendly === 'no') {
    metaParts.push('<span class="place-meta-item">🙅 不適合約會</span>');
  }

  if (item.type === 'food') {
    if (item.cuisine) metaParts.push(`<span class="place-meta-item">🏷️ ${escapeHtml(item.cuisine)}</span>`);
    if (item.price) metaParts.push(`<span class="place-meta-item">💰 ${escapeHtml(item.price)}</span>`);
    if (item.companion) metaParts.push(`<span class="place-meta-item">👥 ${escapeHtml(item.companion)}</span>`);
  } else if (item.type === 'cafe') {
    if (item.price) metaParts.push(`<span class="place-meta-item">💰 ${escapeHtml(item.price)}</span>`);
    if (item.seating) metaParts.push(`<span class="place-meta-item">🪑 座位${escapeHtml(item.seating)}</span>`);
    if (item.quietness > 0) metaParts.push(`<span class="place-meta-item">🤫 安靜 ${item.quietness}/5</span>`);
  } else if (item.type === 'wander') {
    if (item.vibe) metaParts.push(`<span class="place-meta-item">🕒 ${escapeHtml(item.vibe)}</span>`);
    if (item.price) metaParts.push(`<span class="place-meta-item">💰 ${escapeHtml(item.price)}</span>`);
  } else if (item.type === 'experience') {
    if (item.price) metaParts.push(`<span class="place-meta-item">💰 ${escapeHtml(item.price)}</span>`);
    if (item.companion) metaParts.push(`<span class="place-meta-item">👥 ${escapeHtml(item.companion)}</span>`);
  }

  if (item.status === 'done' && item.rating > 0) {
    metaParts.push(`<span class="place-meta-item place-rating">★ ${item.rating}</span>`);
  }
  if (item.status === 'done' && item.visitDate) {
    metaParts.push(`<span class="place-meta-item">📅 ${escapeHtml(item.visitDate)}</span>`);
  }

  const mapHref = buildMapLink(item);
  const rightAction = item.status === 'wish'
    ? `<button type="button" class="checkin-btn" data-checkin-id="${escapeHtml(item.id)}">打卡轉已踩點 →</button>`
    : `<button type="button" class="card-link-btn" data-edit-id="${escapeHtml(item.id)}">編輯紀錄</button>`;

  return `
    <article class="place-card">
      <div class="place-card-top">
        <div class="place-title-wrap">
          <div class="place-name">${escapeHtml(item.name)}</div>
        </div>
        <div class="place-badges">
          ${typeBadge}
          ${styleBadge}
          ${statusBadge}
          ${reserveBadge}
          ${dateBadge}
        </div>
      </div>
      ${metaParts.length ? `<div class="place-meta">${metaParts.join('')}</div>` : ''}
      ${item.address ? `<div class="place-address-line">${escapeHtml(item.address)}</div>` : ''}
      ${item.notes ? `<div class="place-notes">${escapeHtml(item.notes)}</div>` : ''}
      <div class="place-footer">
        <div class="place-footer-left">
          <a class="card-link-btn" href="${escapeHtml(mapHref)}" target="_blank" rel="noopener noreferrer">開啟地圖 ↗</a>
          ${item.status === 'wish' ? `<button type="button" class="card-link-btn" data-edit-id="${escapeHtml(item.id)}">編輯</button>` : ''}
        </div>
        ${rightAction}
      </div>
    </article>
  `;
}

function bindCardEvents(container) {
  container.querySelectorAll('[data-edit-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = state.items.find(i => i.id === btn.dataset.editId);
      if (item) openEntryModal({ item });
    });
  });

  container.querySelectorAll('[data-checkin-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = state.items.find(i => i.id === btn.dataset.checkinId);
      if (item) openEntryModal({ item, forceCheckin: true });
    });
  });
}

function renderAll() {
  if (state.view === 'home') {
    renderHome();
  } else {
    renderModuleView();
  }
}

/* ----- Location Dropdowns & Address Parsing ----- */
function initLocationDropdowns() {
  if (!window.TAIWAN_DATA) return;
  const { TAIWAN_DISTRICTS, LANDMARK_GROUPS } = window.TAIWAN_DATA;

  const citySelect = document.getElementById('field-city');
  citySelect.innerHTML = '<option value="">請選擇縣市</option>' +
    Object.keys(TAIWAN_DISTRICTS)
      .map(city => `<option value="${escapeHtml(city)}">${escapeHtml(city)}</option>`)
      .join('');

  const landmarkSelect = document.getElementById('field-landmark-select');
  const groupsHtml = LANDMARK_GROUPS.map(g => {
    const opts = g.options.map(opt => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`).join('');
    return `<optgroup label="${escapeHtml(g.group)}">${opts}</optgroup>`;
  }).join('');

  landmarkSelect.innerHTML =
    '<option value="">不指定（可選填）</option>' +
    groupsHtml +
    `<option value="${CUSTOM_LANDMARK_VALUE}">✏️ 其他（自行輸入）</option>`;
}

function populateDistrictSelect(city, selectedDistrict = '') {
  const districtSelect = document.getElementById('field-district');
  const districts = (window.TAIWAN_DATA && window.TAIWAN_DATA.TAIWAN_DISTRICTS[city]) || [];

  if (!city) {
    districtSelect.innerHTML = '<option value="">請先選縣市</option>';
    return;
  }

  const list = [...districts];
  if (selectedDistrict && !list.includes(selectedDistrict)) {
    list.unshift(selectedDistrict);
  }

  districtSelect.innerHTML = '<option value="">請選擇區域</option>' +
    list.map(d => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join('');
  districtSelect.value = selectedDistrict || '';
}

function setLandmarkFieldValue(landmark) {
  const select = document.getElementById('field-landmark-select');
  const customInput = document.getElementById('field-landmark-custom');
  const val = (landmark || '').trim();

  if (!val) {
    select.value = '';
    customInput.value = '';
    customInput.classList.add('hidden');
    return;
  }

  const hasOption = Array.from(select.options).some(opt => opt.value === val);
  if (hasOption) {
    select.value = val;
    customInput.value = '';
    customInput.classList.add('hidden');
  } else {
    select.value = CUSTOM_LANDMARK_VALUE;
    customInput.value = val;
    customInput.classList.remove('hidden');
  }
}

function getLandmarkFieldValue() {
  const select = document.getElementById('field-landmark-select');
  if (select.value === CUSTOM_LANDMARK_VALUE) {
    return document.getElementById('field-landmark-custom').value.trim();
  }
  return select.value.trim();
}

function handleAddressInput() {
  if (!window.TAIWAN_DATA) return;
  const raw = document.getElementById('field-address').value;
  const hint = document.getElementById('address-parsed-hint');
  const { city, district } = window.TAIWAN_DATA.parseTaiwanAddress(raw);

  if (city) {
    document.getElementById('field-city').value = city;
    populateDistrictSelect(city, district);
    hint.textContent = district ? `✓ ${city} · ${district}` : `✓ ${city}`;
    hint.classList.remove('hidden');
  } else {
    hint.classList.add('hidden');
    hint.textContent = '';
  }
}

function populateModuleFilterDropdowns(modItems) {
  const areaSelect = document.getElementById('filter-area');
  const landmarkSelect = document.getElementById('filter-landmark');

  const areaSet = new Set();
  const landmarkSet = new Set();
  modItems.forEach(item => {
    const label = formatAreaLabel(item);
    if (label) areaSet.add(label);
    if (item.city && item.city !== label) areaSet.add(item.city);
    if (item.landmark) landmarkSet.add(item.landmark);
  });

  const areas = Array.from(areaSet).sort((a, b) => a.localeCompare(b, 'zh-Hant'));
  const landmarks = Array.from(landmarkSet).sort((a, b) => a.localeCompare(b, 'zh-Hant'));

  areaSelect.innerHTML = '<option value="">📍 全部縣市 / 區域</option>' +
    areas.map(a => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join('');
  areaSelect.value = areas.includes(state.filters.area) ? state.filters.area : '';
  if (!areaSelect.value) state.filters.area = '';

  landmarkSelect.innerHTML = '<option value="">🚇 全部捷運 / 地標</option>' +
    landmarks.map(l => `<option value="${escapeHtml(l)}">${escapeHtml(l)}</option>`).join('');
  landmarkSelect.value = landmarks.includes(state.filters.landmark) ? state.filters.landmark : '';
  if (!landmarkSelect.value) state.filters.landmark = '';
}

/* ----- Mobile Filter Sheet Open/Close ----- */
function openFilterSheet() {
  const panel = document.getElementById('filter-controls-panel');
  const trigger = document.getElementById('btn-open-filters');
  trigger.setAttribute('aria-expanded', 'true');
  pushModal(panel, {
    toggleClass: 'filter-sheet-open',
    focusEl: document.getElementById('sort-select'),
    onClose: () => trigger.setAttribute('aria-expanded', 'false')
  });
}

function closeFilterSheet() {
  const panel = document.getElementById('filter-controls-panel');
  popModal(panel);
}

/* ----- Add / Edit / Check-in Modal ----- */
function openEntryModal({ item = null, type = null, status = null, forceCheckin = false } = {}) {
  const modal = document.getElementById('modal-entry');
  const title = document.getElementById('modal-entry-title');
  const deleteBtn = document.getElementById('btn-entry-delete');
  const hint = document.getElementById('address-parsed-hint');
  const formBody = document.getElementById('entry-form');

  if (item) {
    title.textContent = forceCheckin ? '踩點打卡！補上評價' : '編輯紀錄';
    deleteBtn.classList.remove('hidden');
    document.getElementById('field-id').value = item.id;
    document.getElementById('field-name').value = item.name;
    document.getElementById('field-address').value = item.address || '';
    document.getElementById('field-city').value = item.city || '';
    populateDistrictSelect(item.city || '', item.district || '');
    setLandmarkFieldValue(item.landmark || '');
    if (item.city) {
      hint.textContent = item.district ? `✓ ${item.city} · ${item.district}` : `✓ ${item.city}`;
      hint.classList.remove('hidden');
    } else {
      hint.classList.add('hidden');
    }

    document.getElementById('field-price').value = item.price;
    document.getElementById('field-cuisine').value = item.cuisine;
    document.getElementById('field-companion').value = item.companion;
    document.getElementById('field-exp-companion').value = item.companion;
    document.getElementById('field-vibe').value = item.vibe;
    document.getElementById('field-rating').value = item.rating > 0 ? item.rating : 4.5;
    document.getElementById('field-visit-date').value = forceCheckin ? (item.visitDate || todayISO()) : item.visitDate;
    document.getElementById('field-notes').value = item.notes;
    document.getElementById('field-map-url').value = item.mapUrl;

    state.form.status = forceCheckin ? 'done' : item.status;
    state.form.type = item.type;
    state.form.seating = item.seating || '中';
    state.form.quietness = item.quietness > 0 ? item.quietness : 4;
    state.form.activityStyle = item.activityStyle || 'static';
    state.form.reservation = normalizeReservation(item.reservation);
    state.form.dateFriendly = normalizeDateFriendly(item.dateFriendly);
  } else {
    title.textContent = '新增一筆紀錄';
    deleteBtn.classList.add('hidden');
    formBody.reset();
    document.getElementById('field-id').value = '';
    document.getElementById('field-address').value = '';
    document.getElementById('field-city').value = '';
    populateDistrictSelect('', '');
    setLandmarkFieldValue('');
    hint.classList.add('hidden');
    document.getElementById('field-rating').value = 4.5;
    document.getElementById('field-visit-date').value = todayISO();

    state.form.status = status || 'wish';
    state.form.type = type || (state.view === 'module' ? state.activeModule : 'food');
    state.form.seating = '中';
    state.form.quietness = 4;
    state.form.activityStyle = 'static';
    state.form.reservation = 'depends';
    state.form.dateFriendly = 'depends';
  }

  syncFormUI();
  formBody.scrollTop = 0;

  const initialFocus = forceCheckin
    ? document.getElementById('field-rating')
    : document.getElementById('field-name');

  pushModal(modal, { focusEl: initialFocus });
}

function closeEntryModal() {
  popModal(document.getElementById('modal-entry'));
}

function syncFormUI() {
  document.querySelectorAll('[data-form-status]').forEach(btn => {
    btn.classList.toggle('toggle-btn-active', btn.dataset.formStatus === state.form.status);
  });

  document.querySelectorAll('[data-form-type]').forEach(btn => {
    btn.classList.toggle('toggle-btn-active', btn.dataset.formType === state.form.type);
  });

  const modMeta = MODULE_INFO[state.form.type] || MODULE_INFO.food;
  document.getElementById('field-name').placeholder = modMeta.namePlaceholder;
  document.getElementById('field-address').placeholder = modMeta.addressPlaceholder;

  document.getElementById('group-food').classList.toggle('hidden', state.form.type !== 'food');
  document.getElementById('group-cafe').classList.toggle('hidden', state.form.type !== 'cafe');
  document.getElementById('group-wander').classList.toggle('hidden', state.form.type !== 'wander');
  document.getElementById('group-experience').classList.toggle('hidden', state.form.type !== 'experience');

  document.querySelectorAll('[data-activity-style]').forEach(btn => {
    btn.classList.toggle('toggle-btn-active', btn.dataset.activityStyle === state.form.activityStyle);
  });

  document.querySelectorAll('#selector-seating .sel-pill').forEach(btn => {
    btn.classList.toggle('sel-active', btn.dataset.val === state.form.seating);
  });

  document.querySelectorAll('#selector-quietness .sel-pill').forEach(btn => {
    btn.classList.toggle('sel-active', Number(btn.dataset.val) === Number(state.form.quietness));
  });
  document.getElementById('quiet-readout').textContent = `${state.form.quietness} / 5`;

  document.querySelectorAll('[data-reservation]').forEach(btn => {
    const val = btn.dataset.reservation;
    btn.classList.remove('toggle-btn-active', 'toggle-reserve-active');
    if (val === state.form.reservation) {
      btn.classList.add(val === 'yes' ? 'toggle-reserve-active' : 'toggle-btn-active');
    }
  });

  document.querySelectorAll('[data-date-friendly]').forEach(btn => {
    const val = btn.dataset.dateFriendly;
    btn.classList.remove('toggle-btn-active', 'toggle-date-active');
    if (val === state.form.dateFriendly) {
      btn.classList.add(val === 'yes' ? 'toggle-date-active' : 'toggle-btn-active');
    }
  });

  const isDone = state.form.status === 'done';
  document.getElementById('group-visited-meta').classList.toggle('hidden', !isDone);
  document.getElementById('label-notes').textContent = isDone ? '心得與評價備註' : '為什麼想去 / 筆記';
  document.getElementById('rating-readout').textContent = `${document.getElementById('field-rating').value} ★`;
}

function handleEntrySubmit(e) {
  e.preventDefault();
  const nameInput = document.getElementById('field-name');
  const name = nameInput.value.trim();
  if (!name) {
    showToast('請先輸入名稱');
    nameInput.focus({ preventScroll: true });
    scrollFieldIntoModalView(nameInput);
    return;
  }

  const existingId = document.getElementById('field-id').value.trim();
  const now = new Date().toISOString();
  const existing = existingId ? state.items.find(i => i.id === existingId) : null;

  const isDone = state.form.status === 'done';
  const address = document.getElementById('field-address').value.trim();
  const city = document.getElementById('field-city').value.trim();
  const district = document.getElementById('field-district').value.trim();
  const landmark = getLandmarkFieldValue();

  const entry = normalizeItem({
    id: existing ? existing.id : generateId(),
    type: state.form.type,
    status: state.form.status,
    name,
    address,
    city,
    district,
    landmark,
    location: [city, district].filter(Boolean).join(' '),
    price: document.getElementById('field-price').value,
    cuisine: state.form.type === 'food' ? document.getElementById('field-cuisine').value : '',
    companion: state.form.type === 'food'
      ? document.getElementById('field-companion').value
      : (state.form.type === 'experience' ? document.getElementById('field-exp-companion').value : ''),
    seating: state.form.type === 'cafe' ? state.form.seating : '',
    quietness: state.form.type === 'cafe' ? state.form.quietness : 0,
    vibe: state.form.type === 'wander' ? document.getElementById('field-vibe').value : '',
    activityStyle: state.form.type === 'experience' ? state.form.activityStyle : '',
    reservation: state.form.reservation,
    dateFriendly: state.form.dateFriendly,
    rating: isDone ? Number(document.getElementById('field-rating').value) : 0,
    visitDate: isDone ? document.getElementById('field-visit-date').value : '',
    notes: document.getElementById('field-notes').value,
    mapUrl: document.getElementById('field-map-url').value,
    createdAt: existing ? existing.createdAt : now,
    updatedAt: now
  });

  if (existing) {
    const idx = state.items.findIndex(i => i.id === existing.id);
    state.items[idx] = entry;
  } else {
    state.items.unshift(entry);
  }

  saveLocalItems();
  closeEntryModal();
  renderAll();
  showToast(existing ? '已更新紀錄' : (isDone ? '已新增踩點紀錄！' : '已加入想去清單 ✨'));

  if (state.settings.syncUrl) {
    syncWithCloud({ silent: true });
  }
}

function handleEntryDelete() {
  const id = document.getElementById('field-id').value.trim();
  if (!id) return;
  const item = state.items.find(i => i.id === id);
  if (!item) return;

  if (!confirm(`確定要刪除「${item.name}」嗎？`)) return;

  state.items = state.items.filter(i => i.id !== id);
  state.pendingDeletes.push({ id, deletedAt: new Date().toISOString() });
  saveLocalItems();
  closeEntryModal();
  renderAll();
  showToast('已刪除紀錄');

  if (state.settings.syncUrl) {
    syncWithCloud({ silent: true });
  }
}

/* ----- Experience Ideas Inspiration Modal ----- */
function openIdeasModal() {
  state.ideasFilter = 'all';
  document.querySelectorAll('[data-idea-filter]').forEach(btn => {
    btn.classList.toggle('chip-active', btn.dataset.ideaFilter === 'all');
  });
  renderIdeasList();
  pushModal(document.getElementById('modal-ideas'), {
    focusEl: document.getElementById('btn-ideas-close')
  });
}

function closeIdeasModal() {
  popModal(document.getElementById('modal-ideas'));
}

function renderIdeasList() {
  const ideas = (window.TAIWAN_DATA && window.TAIWAN_DATA.EXPERIENCE_IDEAS) || [];
  const filtered = state.ideasFilter === 'all'
    ? ideas
    : ideas.filter(i => i.style === state.ideasFilter);

  const existingNames = new Set(
    state.items.filter(i => i.type === 'experience').map(i => i.name.trim())
  );

  const container = document.getElementById('ideas-list');
  container.innerHTML = filtered.map(idea => {
    const isAdded = existingNames.has(idea.name.trim());
    const badge = idea.style === 'static'
      ? '<span class="badge badge-static">🎨 靜態</span>'
      : '<span class="badge badge-active">⚡ 動態</span>';

    return `
      <div class="idea-card">
        <div class="idea-info">
          <div class="idea-title-row">
            ${badge}
            <span class="idea-name">${escapeHtml(idea.name)}</span>
          </div>
          <div class="idea-desc">${escapeHtml(idea.vibe)}${idea.price ? ` · 約 ${escapeHtml(idea.price)}` : ''}</div>
        </div>
        ${isAdded
          ? '<button type="button" class="idea-added-btn" disabled>✓ 已在清單</button>'
          : `<button type="button" class="idea-add-btn" data-add-idea="${escapeHtml(idea.name)}">＋ 加入想去</button>`
        }
      </div>
    `;
  }).join('');

  container.querySelectorAll('[data-add-idea]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetName = btn.dataset.addIdea;
      const idea = ideas.find(x => x.name === targetName);
      if (!idea) return;

      const now = new Date().toISOString();
      const entry = normalizeItem({
        id: generateId(),
        type: 'experience',
        status: 'wish',
        name: idea.name,
        price: idea.price || '',
        activityStyle: idea.style,
        reservation: idea.reservation || 'depends',
        dateFriendly: idea.dateFriendly || 'depends',
        notes: idea.vibe || '',
        createdAt: now,
        updatedAt: now
      });

      state.items.unshift(entry);
      saveLocalItems();
      renderIdeasList();
      renderAll();
      showToast(`已加入生活體驗：${idea.name} ✨`);
      if (state.settings.syncUrl) syncWithCloud({ silent: true });
    });
  });
}

/* ----- Settings, Backup & Demo ----- */
function openSettingsModal() {
  document.getElementById('sync-url-input').value = state.settings.syncUrl || '';
  document.getElementById('sync-token-input').value = state.settings.syncToken || '';
  if (state.settings.lastSyncedAt) {
    const t = new Date(state.settings.lastSyncedAt).toLocaleString('zh-TW');
    setSettingsSyncMessage(`上次同步：${t}`, 'ok');
  } else {
    setSettingsSyncMessage('尚未設定雲端同步，目前資料儲存在此裝置瀏覽器。', '');
  }
  pushModal(document.getElementById('modal-settings'), {
    focusEl: document.getElementById('btn-settings-close')
  });
}

function closeSettingsModal() {
  popModal(document.getElementById('modal-settings'));
}

function loadDemoData() {
  const existingIds = new Set(state.items.map(i => i.id));
  const toAdd = DEMO_ITEMS.filter(d => !existingIds.has(d.id)).map(d => ({
    ...d,
    updatedAt: new Date().toISOString()
  }));
  state.items = [...toAdd, ...state.items];
  saveLocalItems();
  renderAll();
  showToast(`已載入 ${toAdd.length} 筆示範資料`);
  if (state.settings.syncUrl) {
    syncWithCloud({ silent: true });
  }
}

function exportJsonBackup() {
  const payload = {
    app: 'Anticipation',
    exportedAt: new Date().toISOString(),
    items: state.items
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `anticipation-backup-${todayISO()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('已下載 JSON 備份');
}

function importJsonBackup(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      const list = Array.isArray(parsed) ? parsed : parsed.items;
      if (!Array.isArray(list)) throw new Error('格式不正確');

      const map = new Map(state.items.map(i => [i.id, i]));
      list.forEach(raw => {
        const item = normalizeItem(raw);
        map.set(item.id, item);
      });
      state.items = Array.from(map.values());
      saveLocalItems();
      renderAll();
      showToast(`已匯入 ${list.length} 筆資料`);
      if (state.settings.syncUrl) syncWithCloud({ silent: true });
    } catch {
      showToast('匯入失敗：請選擇正確的 JSON 備份檔');
    }
  };
  reader.readAsText(file);
}

/* ----- Bind All Event Listeners ----- */
function initEvents() {
  // Quick Add entry points (Mobile FAB, Desktop Sidebar, Home button)
  const triggerQuickAdd = () => {
    openEntryModal({
      type: state.view === 'module' ? state.activeModule : 'food',
      status: 'wish'
    });
  };
  document.getElementById('btn-fab-add').addEventListener('click', triggerQuickAdd);
  document.getElementById('btn-sidebar-add').addEventListener('click', triggerQuickAdd);
  document.getElementById('btn-home-add').addEventListener('click', triggerQuickAdd);

  // Settings & Sync triggers (Mobile Header + Desktop Sidebar)
  const triggerSyncClick = () => {
    if (state.settings.syncUrl) syncWithCloud();
    else openSettingsModal();
  };
  document.getElementById('btn-settings').addEventListener('click', openSettingsModal);
  document.getElementById('btn-sidebar-settings').addEventListener('click', openSettingsModal);
  document.getElementById('btn-sync-pill').addEventListener('click', triggerSyncClick);
  document.getElementById('btn-sidebar-sync').addEventListener('click', triggerSyncClick);

  // Ideas modal triggers
  document.getElementById('btn-home-ideas').addEventListener('click', openIdeasModal);
  document.getElementById('btn-sidebar-ideas').addEventListener('click', openIdeasModal);
  document.getElementById('btn-top-ideas').addEventListener('click', openIdeasModal);
  document.getElementById('btn-module-ideas').addEventListener('click', openIdeasModal);

  // Home stats quick jump
  document.querySelectorAll('.stat-card').forEach(card => {
    card.addEventListener('click', () => {
      const mode = card.dataset.quickFilter;
      if (mode === 'wish') navigateToModule('food', { status: 'wish' });
      else if (mode === 'done') navigateToModule('food', { status: 'done' });
      else if (mode === 'date') navigateToModule('cafe', { dateOnly: true });
    });
  });

  // Home module cards
  document.querySelectorAll('[data-open-module]').forEach(btn => {
    btn.addEventListener('click', () => navigateToModule(btn.dataset.openModule));
  });
  document.getElementById('btn-load-demo').addEventListener('click', loadDemoData);

  // Navigation (Bottom nav + Desktop sidebar)
  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.nav;
      if (target === 'home') navigateToHome();
      else navigateToModule(target);
    });
  });

  // Module filters & search
  document.querySelectorAll('[data-status]').forEach(chip => {
    chip.addEventListener('click', () => {
      state.filters.status = chip.dataset.status;
      renderModuleView();
    });
  });

  document.getElementById('search-input').addEventListener('input', e => {
    state.filters.search = e.target.value;
    renderModuleView();
  });

  document.getElementById('sort-select').addEventListener('change', e => {
    state.filters.sort = e.target.value;
    renderModuleView();
  });

  document.getElementById('filter-area').addEventListener('change', e => {
    state.filters.area = e.target.value;
    renderModuleView();
  });

  document.getElementById('filter-landmark').addEventListener('change', e => {
    state.filters.landmark = e.target.value;
    renderModuleView();
  });

  document.getElementById('btn-clear-all-filters').addEventListener('click', () => {
    resetModuleFilters();
    renderModuleView();
  });

  // Mobile Filter Sheet controls
  document.getElementById('btn-open-filters').addEventListener('click', openFilterSheet);
  document.getElementById('btn-close-filters').addEventListener('click', closeFilterSheet);
  document.getElementById('btn-sheet-apply-filters').addEventListener('click', closeFilterSheet);
  document.getElementById('btn-sheet-reset-filters').addEventListener('click', () => {
    resetModuleFilters({ keepStatus: true });
    renderModuleView();
  });
  document.getElementById('filter-controls-panel').addEventListener('click', e => {
    if (e.target.id === 'filter-controls-panel' && e.target.classList.contains('filter-sheet-open')) {
      closeFilterSheet();
    }
  });

  // Address auto-parsing & linked city/district/landmark selects
  document.getElementById('field-address').addEventListener('input', handleAddressInput);
  document.getElementById('field-city').addEventListener('change', e => {
    populateDistrictSelect(e.target.value, '');
    const hint = document.getElementById('address-parsed-hint');
    if (e.target.value) {
      hint.textContent = `✓ ${e.target.value}`;
      hint.classList.remove('hidden');
    } else {
      hint.classList.add('hidden');
    }
  });
  document.getElementById('field-district').addEventListener('change', e => {
    const city = document.getElementById('field-city').value;
    const hint = document.getElementById('address-parsed-hint');
    if (city && e.target.value) {
      hint.textContent = `✓ ${city} · ${e.target.value}`;
      hint.classList.remove('hidden');
    }
  });
  document.getElementById('field-landmark-select').addEventListener('change', e => {
    const customInput = document.getElementById('field-landmark-custom');
    if (e.target.value === CUSTOM_LANDMARK_VALUE) {
      customInput.classList.remove('hidden');
      customInput.focus({ preventScroll: true });
    } else {
      customInput.value = '';
      customInput.classList.add('hidden');
    }
  });

  // Entry form controls
  document.getElementById('btn-entry-cancel').addEventListener('click', closeEntryModal);
  document.getElementById('modal-entry').addEventListener('click', e => {
    if (e.target.id === 'modal-entry') closeEntryModal();
  });

  // Scroll inside the form on focus. Viewport events handle the keyboard animation.
  document.addEventListener('focusin', e => {
    if (e.target.matches('.modal-body :is(input, textarea, select)')) {
      scrollFieldIntoModalView(e.target);
    }
  });

  document.querySelectorAll('[data-form-status]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.form.status = btn.dataset.formStatus;
      syncFormUI();
    });
  });

  document.querySelectorAll('[data-form-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.form.type = btn.dataset.formType;
      syncFormUI();
    });
  });

  document.querySelectorAll('#selector-seating .sel-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.form.seating = btn.dataset.val;
      syncFormUI();
    });
  });

  document.querySelectorAll('#selector-quietness .sel-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.form.quietness = Number(btn.dataset.val);
      syncFormUI();
    });
  });

  document.querySelectorAll('[data-activity-style]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.form.activityStyle = btn.dataset.activityStyle;
      syncFormUI();
    });
  });

  document.querySelectorAll('[data-reservation]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.form.reservation = btn.dataset.reservation;
      syncFormUI();
    });
  });

  document.querySelectorAll('[data-date-friendly]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.form.dateFriendly = btn.dataset.dateFriendly;
      syncFormUI();
    });
  });

  document.getElementById('field-rating').addEventListener('input', e => {
    document.getElementById('rating-readout').textContent = `${e.target.value} ★`;
  });

  document.querySelectorAll('.quick-pills').forEach(group => {
    const input = document.getElementById(group.dataset.target);
    group.querySelectorAll('.quick-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        input.value = pill.textContent;
        input.focus({ preventScroll: true });
      });
    });
  });

  document.getElementById('entry-form').addEventListener('submit', handleEntrySubmit);
  document.getElementById('btn-entry-delete').addEventListener('click', handleEntryDelete);

  // Settings modal
  document.getElementById('btn-settings-close').addEventListener('click', closeSettingsModal);
  document.getElementById('modal-settings').addEventListener('click', e => {
    if (e.target.id === 'modal-settings') closeSettingsModal();
  });

  document.querySelectorAll('[data-set-theme]').forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme));
  });

  document.getElementById('btn-save-sync').addEventListener('click', async () => {
    state.settings.syncUrl = document.getElementById('sync-url-input').value.trim();
    state.settings.syncToken = document.getElementById('sync-token-input').value.trim();
    saveSettings();
    if (!state.settings.syncUrl) {
      updateSyncIndicator('local', '本機儲存');
      setSettingsSyncMessage('已清除雲端網址，改回純本機儲存。', '');
      return;
    }
    await syncWithCloud({ silent: false });
  });

  document.getElementById('btn-manual-sync').addEventListener('click', () => {
    if (!state.settings.syncUrl) {
      setSettingsSyncMessage('請先貼上 Apps Script 網址並儲存。', 'err');
      return;
    }
    syncWithCloud({ silent: false });
  });

  document.getElementById('btn-export-json').addEventListener('click', exportJsonBackup);
  const fileInput = document.getElementById('input-import-json');
  fileInput.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (file) importJsonBackup(file);
    e.target.value = '';
  });
  const fileLabel = fileInput.closest('label');
  if (fileLabel) {
    fileLabel.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fileInput.click();
      }
    });
  }

  document.getElementById('btn-settings-demo').addEventListener('click', () => {
    loadDemoData();
    closeSettingsModal();
  });

  document.getElementById('btn-clear-local').addEventListener('click', () => {
    if (!confirm('確定要清空這台裝置上的所有本機資料嗎？（不會主動刪除雲端試算表）')) return;
    state.items = [];
    state.pendingDeletes = [];
    saveLocalItems();
    renderAll();
    closeSettingsModal();
    showToast('已清空本機資料');
  });

  // Ideas modal
  document.getElementById('btn-ideas-close').addEventListener('click', closeIdeasModal);
  document.getElementById('modal-ideas').addEventListener('click', e => {
    if (e.target.id === 'modal-ideas') closeIdeasModal();
  });
  document.querySelectorAll('[data-idea-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.ideasFilter = btn.dataset.ideaFilter;
      document.querySelectorAll('[data-idea-filter]').forEach(b => {
        b.classList.toggle('chip-active', b.dataset.ideaFilter === state.ideasFilter);
      });
      renderIdeasList();
    });
  });

  // Global keyboard handler (Focus trap + Escape)
  document.addEventListener('keydown', handleModalKeydown);

  // VisualViewport & resize sync
  window.addEventListener('resize', syncVisualViewport);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncVisualViewport);
    window.visualViewport.addEventListener('scroll', syncVisualViewport);
  }
}

/* ----- Bootstrap ----- */
function initApp() {
  loadLocalState();
  initLocationDropdowns();
  syncVisualViewport();
  applyTheme(state.settings.theme);
  initEvents();
  navigateToHome();

  if (state.settings.syncUrl) {
    syncWithCloud({ silent: true });
  } else {
    updateSyncIndicator('local', '本機儲存');
  }
}

document.addEventListener('DOMContentLoaded', initApp);
