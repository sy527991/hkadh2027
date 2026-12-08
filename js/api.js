/**
 * API client for Google Apps Script + Google Sheets backend,
 * with automatic localStorage demo fallback when APPS_SCRIPT_URL is not yet configured.
 */
window.PanelAPI = (function () {
  const STORAGE_KEY = 'hkadh2027_panel_demo_questions_v1';

  function isConfigured() {
    return Boolean(
      window.PANEL_CONFIG &&
      window.PANEL_CONFIG.APPS_SCRIPT_URL &&
      window.PANEL_CONFIG.APPS_SCRIPT_URL.trim()
    );
  }

  function getDemoItems() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      // ignore storage errors
    }
    return [];
  }

  function saveDemoItems(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      // ignore storage errors
    }
  }

  async function listQuestions(paperId, selectedOnly) {
    if (!isConfigured()) {
      let items = getDemoItems();
      if (paperId) {
        items = items.filter(function (it) { return it.paper_id === paperId; });
      }
      if (selectedOnly) {
        items = items.filter(function (it) { return Boolean(it.selected_for_discussion); });
      }
      return { ok: true, mode: 'demo', items: items };
    }

    const params = new URLSearchParams({ action: 'list' });
    if (paperId) params.set('paper_id', paperId);
    if (selectedOnly) params.set('selected_only', 'true');

    const url = window.PANEL_CONFIG.APPS_SCRIPT_URL.trim() + '?' + params.toString();
    const res = await fetch(url, { method: 'GET' });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Failed to load questions.');
    return { ok: true, mode: 'live', items: data.items || [] };
  }

  async function submitQuestion(payload) {
    if (!isConfigured()) {
      const items = getDemoItems();
      const now = new Date().toISOString();
      const newItem = {
        id: 'DEMO-' + Date.now(),
        paper_id: payload.paper_id,
        paper_title: payload.paper_title,
        author_name: payload.author_name || 'Anonymous Guest',
        affiliation: payload.affiliation || '',
        source_lang: payload.source_lang || 'auto',
        original_text: payload.original_text,
        question_ko:
          payload.source_lang === 'ko'
            ? payload.original_text
            : '[Demo mode — automatic Korean translation runs via Google Apps Script once APPS_SCRIPT_URL is configured]',
        reply_ko: '',
        reply_en: '',
        reply_zh: '',
        reply_ja: '',
        selected_for_discussion: false,
        created_at: now,
        replied_at: '',
      };
      items.unshift(newItem);
      saveDemoItems(items);
      return { ok: true, mode: 'demo', item: newItem };
    }

    const res = await fetch(window.PANEL_CONFIG.APPS_SCRIPT_URL.trim(), {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ action: 'submit' }, payload)),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Failed to submit message.');
    return { ok: true, mode: 'live', item: data.item };
  }

  async function submitReply(payload) {
    if (!isConfigured()) {
      const items = getDemoItems();
      const idx = items.findIndex(function (it) { return it.id === payload.id; });
      if (idx === -1) throw new Error('Question not found.');
      const now = new Date().toISOString();
      items[idx].reply_ko = payload.reply_ko;
      items[idx].reply_en = '[Demo EN translation] ' + payload.reply_ko;
      items[idx].reply_zh = '[Demo ZH translation] ' + payload.reply_ko;
      items[idx].reply_ja = '[Demo JA translation] ' + payload.reply_ko;
      if (payload.selected_for_discussion !== undefined) {
        items[idx].selected_for_discussion = Boolean(payload.selected_for_discussion);
      }
      items[idx].replied_at = now;
      saveDemoItems(items);
      return { ok: true, mode: 'demo', item: items[idx] };
    }

    const res = await fetch(window.PANEL_CONFIG.APPS_SCRIPT_URL.trim(), {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ action: 'reply' }, payload)),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Failed to save reply.');
    return { ok: true, mode: 'live', item: data.item };
  }

  async function toggleDiscussion(id, passcode) {
    if (!isConfigured()) {
      const items = getDemoItems();
      const idx = items.findIndex(function (it) { return it.id === id; });
      if (idx === -1) throw new Error('Question not found.');
      items[idx].selected_for_discussion = !items[idx].selected_for_discussion;
      saveDemoItems(items);
      return {
        ok: true,
        mode: 'demo',
        id: id,
        selected_for_discussion: items[idx].selected_for_discussion,
      };
    }

    const res = await fetch(window.PANEL_CONFIG.APPS_SCRIPT_URL.trim(), {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'toggle_discussion', id: id, passcode: passcode || '' }),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Failed to toggle discussion selection.');
    return { ok: true, mode: 'live', id: data.id, selected_for_discussion: data.selected_for_discussion };
  }

  return {
    isConfigured: isConfigured,
    listQuestions: listQuestions,
    submitQuestion: submitQuestion,
    submitReply: submitReply,
    toggleDiscussion: toggleDiscussion,
  };
})();
