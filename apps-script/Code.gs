/**
 * HKADH2027 Panel Q&A & Multilingual Guestbook — Google Apps Script Backend
 *
 * Spreadsheet ID: 1_6aujQ50XDKsV9J2Ofrbd2Ytfjcu2pGtvzqLISBtymU
 * Sheet Name: Questions
 *
 * Deployment instructions:
 * 1. Open the Google Spreadsheet -> Extensions -> Apps Script.
 * 2. Paste this entire file into Code.gs and save.
 * 3. (Optional) In Project Settings -> Script Properties, add PRESENTER_PASSCODE
 *    if you want a passcode for posting presenter replies from the web UI.
 * 4. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me (sy527991@gmail.com)
 *    - Who has access: Anyone
 * 5. Copy the Web App URL and paste it into js/config.js (APPS_SCRIPT_URL).
 */

const SPREADSHEET_ID = '1_6aujQ50XDKsV9J2Ofrbd2Ytfjcu2pGtvzqLISBtymU';
const SHEET_NAME = 'Questions';

const COLUMNS = [
  'id',
  'paper_id',
  'paper_title',
  'author_name',
  'affiliation',
  'source_lang',
  'original_text',
  'question_ko',
  'reply_ko',
  'reply_en',
  'reply_zh',
  'reply_ja',
  'selected_for_discussion',
  'created_at',
  'replied_at',
];

function getSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.getRange(1, 1, 1, COLUMNS.length).setValues([COLUMNS]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function translateSafe_(text, sourceLang, targetLang) {
  const trimmed = String(text || '').trim();
  if (!trimmed) return '';
  if (sourceLang && sourceLang === targetLang) return trimmed;
  try {
    const src = !sourceLang || sourceLang === 'auto' ? '' : sourceLang;
    return LanguageApp.translate(trimmed, src, targetLang);
  } catch (err) {
    // Fallback to auto-detect if explicit source code fails
    try {
      return LanguageApp.translate(trimmed, '', targetLang);
    } catch (err2) {
      return trimmed;
    }
  }
}

function rowToObject_(row) {
  const obj = {};
  COLUMNS.forEach(function (col, idx) {
    obj[col] = row[idx] !== undefined && row[idx] !== null ? row[idx] : '';
  });
  obj.selected_for_discussion =
    obj.selected_for_discussion === true ||
    String(obj.selected_for_discussion).toUpperCase() === 'TRUE';
  return obj;
}

/**
 * Ensures any presenter reply typed directly into the Google Sheet
 * automatically gets translated into EN, ZH, and JA.
 */
function syncMissingReplyTranslations_(sheet, values) {
  for (let r = 1; r < values.length; r++) {
    const row = values[r];
    const replyKo = String(row[8] || '').trim();
    if (!replyKo) continue;

    let changed = false;
    let replyEn = String(row[9] || '').trim();
    let replyZh = String(row[10] || '').trim();
    let replyJa = String(row[11] || '').trim();
    let repliedAt = String(row[14] || '').trim();

    if (!replyEn) {
      replyEn = translateSafe_(replyKo, 'ko', 'en');
      row[9] = replyEn;
      changed = true;
    }
    if (!replyZh) {
      replyZh = translateSafe_(replyKo, 'ko', 'zh-CN');
      row[10] = replyZh;
      changed = true;
    }
    if (!replyJa) {
      replyJa = translateSafe_(replyKo, 'ko', 'ja');
      row[11] = replyJa;
      changed = true;
    }
    if (!repliedAt) {
      repliedAt = new Date().toISOString();
      row[14] = repliedAt;
      changed = true;
    }

    if (changed) {
      sheet.getRange(r + 1, 10, 1, 6).setValues([[
        replyEn,
        replyZh,
        replyJa,
        row[12] || 'FALSE',
        row[13] || '',
        repliedAt,
      ]]);
    }
  }
}

function doGet(e) {
  const params = (e && e.parameter) || {};
  const action = params.action || 'list';

  if (action === 'health') {
    return jsonResponse_({ ok: true, sheet: SHEET_NAME, timestamp: new Date().toISOString() });
  }

  const sheet = getSheet_();
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) {
    return jsonResponse_({ ok: true, items: [] });
  }

  syncMissingReplyTranslations_(sheet, values);

  const paperFilter = params.paper_id ? String(params.paper_id).trim() : '';
  const selectedOnly = String(params.selected_only || '').toLowerCase() === 'true';

  const items = [];
  for (let r = 1; r < values.length; r++) {
    const item = rowToObject_(values[r]);
    if (!item.id) continue;
    if (paperFilter && item.paper_id !== paperFilter) continue;
    if (selectedOnly && !item.selected_for_discussion) continue;
    items.push(item);
  }

  // Newest first
  items.sort(function (a, b) {
    return String(b.created_at).localeCompare(String(a.created_at));
  });

  return jsonResponse_({ ok: true, items: items });
}

function verifyPresenterPasscode_(passcode) {
  const configured = PropertiesService.getScriptProperties().getProperty('PRESENTER_PASSCODE');
  if (!configured) return true;
  return String(passcode || '') === String(configured);
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const body = JSON.parse(raw);
    const action = body.action || 'submit';
    const sheet = getSheet_();

    if (action === 'submit') {
      const originalText = String(body.original_text || '').trim();
      if (!originalText) {
        return jsonResponse_({ ok: false, error: 'Message text is required.' });
      }

      const paperId = String(body.paper_id || 'general').trim();
      const paperTitle = String(body.paper_title || 'General Discussion').trim();
      const authorName = String(body.author_name || 'Anonymous Guest').trim();
      const affiliation = String(body.affiliation || '').trim();
      const sourceLang = String(body.source_lang || 'auto').trim();

      const questionKo = sourceLang === 'ko'
        ? originalText
        : translateSafe_(originalText, sourceLang, 'ko');

      const now = new Date().toISOString();
      const id = 'Q-' + Date.now() + '-' + Math.floor(Math.random() * 1000);

      const newRow = [
        id,
        paperId,
        paperTitle,
        authorName,
        affiliation,
        sourceLang,
        originalText,
        questionKo,
        '',
        '',
        '',
        '',
        'FALSE',
        now,
        '',
      ];

      sheet.appendRow(newRow);
      return jsonResponse_({ ok: true, item: rowToObject_(newRow) });
    }

    if (action === 'reply') {
      if (!verifyPresenterPasscode_(body.passcode)) {
        return jsonResponse_({ ok: false, error: 'Invalid presenter passcode.' });
      }

      const targetId = String(body.id || '').trim();
      const replyKo = String(body.reply_ko || '').trim();
      if (!targetId || !replyKo) {
        return jsonResponse_({ ok: false, error: 'Question id and Korean reply are required.' });
      }

      const values = sheet.getDataRange().getValues();
      for (let r = 1; r < values.length; r++) {
        if (String(values[r][0]) === targetId) {
          const replyEn = translateSafe_(replyKo, 'ko', 'en');
          const replyZh = translateSafe_(replyKo, 'ko', 'zh-CN');
          const replyJa = translateSafe_(replyKo, 'ko', 'ja');
          const selected = body.selected_for_discussion !== undefined
            ? (body.selected_for_discussion ? 'TRUE' : 'FALSE')
            : (values[r][12] || 'FALSE');
          const repliedAt = new Date().toISOString();

          sheet.getRange(r + 1, 9, 1, 7).setValues([[
            replyKo,
            replyEn,
            replyZh,
            replyJa,
            selected,
            values[r][13] || repliedAt,
            repliedAt,
          ]]);

          const updated = values[r].slice();
          updated[8] = replyKo;
          updated[9] = replyEn;
          updated[10] = replyZh;
          updated[11] = replyJa;
          updated[12] = selected;
          updated[14] = repliedAt;
          return jsonResponse_({ ok: true, item: rowToObject_(updated) });
        }
      }
      return jsonResponse_({ ok: false, error: 'Question not found.' });
    }

    if (action === 'toggle_discussion') {
      if (!verifyPresenterPasscode_(body.passcode)) {
        return jsonResponse_({ ok: false, error: 'Invalid presenter passcode.' });
      }
      const targetId = String(body.id || '').trim();
      const values = sheet.getDataRange().getValues();
      for (let r = 1; r < values.length; r++) {
        if (String(values[r][0]) === targetId) {
          const current = String(values[r][12]).toUpperCase() === 'TRUE';
          const next = !current;
          sheet.getRange(r + 1, 13).setValue(next ? 'TRUE' : 'FALSE');
          return jsonResponse_({ ok: true, id: targetId, selected_for_discussion: next });
        }
      }
      return jsonResponse_({ ok: false, error: 'Question not found.' });
    }

    return jsonResponse_({ ok: false, error: 'Unknown action: ' + action });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}
