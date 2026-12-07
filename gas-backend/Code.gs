/**
 * Anticipation App — Google Sheets 雲端同步後端 (Google Apps Script)
 *
 * 使用方式：
 * 1. 建立一個新的 Google 試算表
 * 2. 點選上方選單「擴充功能 → Apps Script」
 * 3. 清空原本程式碼，貼上這份檔案全部內容並存檔
 * 4. （選填）修改下方 SECRET_TOKEN 作為個人通行碼
 * 5. 點選右上角「部署 → 新增部署作業 → 網頁應用程式」
 *    - 執行身分：我
 *    - 誰可以存取：所有人
 * 6. 複製「網頁應用程式網址」，貼到 Anticipation App 的設定頁即可跨裝置同步！
 */

const SHEET_NAME = 'Places';

// 選填：設定一組個人通行碼（例如 'my-2027-secret'），留空 '' 表示不設密碼
const SECRET_TOKEN = '';

const COLUMNS = [
  'id',
  'type',
  'status',
  'name',
  'address',
  'city',
  'district',
  'landmark',
  'location',
  'price',
  'cuisine',
  'companion',
  'seating',
  'quietness',
  'vibe',
  'activityStyle',
  'reservation',
  'dateFriendly',
  'rating',
  'visitDate',
  'notes',
  'mapUrl',
  'createdAt',
  'updatedAt'
];

function doGet(e) {
  try {
    const token = (e && e.parameter && e.parameter.token) || '';
    if (!verifyToken(token)) {
      return jsonResponse({ ok: false, error: '通行碼錯誤（Unauthorized）' });
    }
    const sheet = getOrCreateSheet();
    const items = readAllItems(sheet);
    return jsonResponse({ ok: true, count: items.length, items: items });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);

    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const payload = JSON.parse(raw);

    if (!verifyToken(payload.token || '')) {
      return jsonResponse({ ok: false, error: '通行碼錯誤（Unauthorized）' });
    }

    const sheet = getOrCreateSheet();
    const remoteItems = readAllItems(sheet);
    const map = {};

    // 1. 載入雲端現有資料
    remoteItems.forEach(function (item) {
      if (item.id) map[item.id] = item;
    });

    // 2. 合併前端送來的資料（以 updatedAt 較新的版本為準）
    const incoming = Array.isArray(payload.items) ? payload.items : [];
    incoming.forEach(function (rawItem) {
      const item = sanitizeItem(rawItem);
      if (!item.id) return;
      const existing = map[item.id];
      if (!existing || toTime(item.updatedAt) >= toTime(existing.updatedAt)) {
        map[item.id] = item;
      }
    });

    // 3. 套用刪除清單（僅當刪除時間 >= 該筆最後更新時間才刪除）
    const deletedIds = Array.isArray(payload.deletedIds) ? payload.deletedIds : [];
    deletedIds.forEach(function (del) {
      if (!del || !del.id) return;
      const existing = map[del.id];
      if (existing && toTime(del.deletedAt) >= toTime(existing.updatedAt)) {
        delete map[del.id];
      }
    });

    // 4. 依 updatedAt 新到舊排序並寫回試算表
    const merged = Object.keys(map).map(function (k) { return map[k]; });
    merged.sort(function (a, b) {
      return toTime(b.updatedAt) - toTime(a.updatedAt);
    });

    writeAllItems(sheet, merged);
    return jsonResponse({ ok: true, count: merged.length, items: merged });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function verifyToken(incomingToken) {
  if (!SECRET_TOKEN) return true;
  return String(incomingToken || '') === String(SECRET_TOKEN);
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.getRange(1, 1, 1, COLUMNS.length)
      .setValues([COLUMNS])
      .setFontWeight('bold')
      .setBackground('#f2eae0');
    sheet.setFrozenRows(1);
  } else {
    const firstRow = sheet.getRange(1, 1, 1, COLUMNS.length).getValues()[0];
    if (!firstRow[0]) {
      sheet.getRange(1, 1, 1, COLUMNS.length)
        .setValues([COLUMNS])
        .setFontWeight('bold')
        .setBackground('#f2eae0');
      sheet.setFrozenRows(1);
    }
  }
  return sheet;
}

function readAllItems(sheet) {
  const lastRow = sheet.getLastRow();
  const lastCol = sheet.getLastColumn();
  if (lastRow <= 1 || lastCol < 1) return [];

  const headerRow = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(function (h) {
    return String(h || '').trim();
  });
  const values = sheet.getRange(2, 1, lastRow - 1, lastCol).getValues();
  const tz = Session.getScriptTimeZone();
  const items = [];

  for (let i = 0; i < values.length; i++) {
    const row = values[i];
    const obj = {};
    for (let c = 0; c < headerRow.length; c++) {
      const col = headerRow[c];
      if (!col) continue;
      let val = row[c];
      if (val instanceof Date) {
        if (col === 'visitDate') {
          val = Utilities.formatDate(val, tz, 'yyyy-MM-dd');
        } else {
          val = val.toISOString();
        }
      }
      obj[col] = val;
    }
    if (!obj.id) continue;
    items.push(sanitizeItem(obj));
  }
  return items;
}

function writeAllItems(sheet, items) {
  // Always ensure header row matches latest COLUMNS schema
  sheet.getRange(1, 1, 1, COLUMNS.length)
    .setValues([COLUMNS])
    .setFontWeight('bold')
    .setBackground('#f2eae0');

  const lastRow = sheet.getLastRow();
  const clearCols = Math.max(sheet.getLastColumn(), COLUMNS.length);
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, clearCols).clearContent();
  }
  if (!items.length) return;

  const rows = items.map(function (item) {
    return COLUMNS.map(function (col) {
      const v = item[col];
      if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
      return v === undefined || v === null ? '' : v;
    });
  });

  const range = sheet.getRange(2, 1, rows.length, COLUMNS.length);
  range.setNumberFormat('@');
  range.setValues(rows);
}

function sanitizeItem(raw) {
  const now = new Date().toISOString();
  const city = String(raw.city || '').trim();
  const district = String(raw.district || '').trim();
  const location = [city, district].filter(Boolean).join(' ') || String(raw.location || '').trim();
  return {
    id: String(raw.id || '').trim(),
    type: ['food', 'cafe', 'wander', 'experience'].indexOf(raw.type) !== -1 ? raw.type : 'food',
    status: raw.status === 'wish' ? 'wish' : 'done',
    name: String(raw.name || '').trim(),
    address: String(raw.address || '').trim(),
    city: city,
    district: district,
    landmark: String(raw.landmark || '').trim(),
    location: location,
    price: String(raw.price || '').trim(),
    cuisine: String(raw.cuisine || '').trim(),
    companion: String(raw.companion || '').trim(),
    seating: String(raw.seating || '').trim(),
    quietness: Number(raw.quietness) || 0,
    vibe: String(raw.vibe || '').trim(),
    activityStyle: ['static', 'active'].indexOf(raw.activityStyle) !== -1 ? raw.activityStyle : '',
    reservation: ['yes', 'no', 'depends'].indexOf(raw.reservation) !== -1 ? raw.reservation : 'depends',
    dateFriendly: (raw.dateFriendly === 'yes' || raw.dateFriendly === true || raw.dateFriendly === 'true' || raw.dateFriendly === 'TRUE')
      ? 'yes'
      : ((raw.dateFriendly === 'no' || raw.dateFriendly === false || raw.dateFriendly === 'false' || raw.dateFriendly === 'FALSE') ? 'no' : 'depends'),
    rating: Number(raw.rating) || 0,
    visitDate: String(raw.visitDate || '').trim(),
    notes: String(raw.notes || '').trim(),
    mapUrl: String(raw.mapUrl || '').trim(),
    createdAt: String(raw.createdAt || now),
    updatedAt: String(raw.updatedAt || now)
  };
}

function toTime(iso) {
  const t = Date.parse(iso);
  return isNaN(t) ? 0 : t;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
