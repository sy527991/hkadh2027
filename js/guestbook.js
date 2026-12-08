(function () {
  const data = window.PANEL_DATA;
  const cfg = window.PANEL_CONFIG;

  const params = new URLSearchParams(window.location.search);
  const paperId = params.get('id') || 'paper1';

  const paperItem =
    data.schedule.find(function (s) { return s.id === paperId; }) || {
      id: 'general',
      type: 'discussion',
      time: '10:10 – 10:30',
      duration: '20 min',
      color: 'coral',
      presenter: 'All Panelists (Shin Eunsun, Jeong Kyungjin, Kim Seoyun, Lyu Hyunjung)',
      paperNumber: 'General Discussion',
      title: 'General Discussion & Cross-Paper Questions',
      abstract: data.overview,
      tags: ['Panel Discussion', 'Shared URIs', 'Comparative Modeling'],
    };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDate(iso) {
    if (!iso) return '';
    try {
      const d = new Date(iso);
      return d.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (e) {
      return iso;
    }
  }

  function renderPaperHero() {
    document.title = paperItem.title + ' — HKADH2027 Guestbook';

    const sheetLink = document.getElementById('sheet-link');
    if (sheetLink && cfg.SPREADSHEET_URL) {
      sheetLink.href = cfg.SPREADSHEET_URL;
    }

    const hero = document.getElementById('paper-hero');
    hero.className = 'paper-hero-card theme-' + (paperItem.color || 'coral');

    const tagsHtml = (paperItem.tags || [])
      .map(function (t) { return '<span class="tag-chip">' + escapeHtml(t) + '</span>'; })
      .join('');

    const slideSection =
      paperItem.type === 'paper'
        ? '<details class="collapsible-details">' +
            '<summary>Preview Presentation Slides &amp; Abstract</summary>' +
            '<div class="slide-frame-wrap" style="margin-top: 14px; border-radius: 12px; overflow: hidden;">' +
              '<iframe src="' + escapeHtml(cfg.SLIDES_EMBED_URL) + '" allowfullscreen="true" loading="lazy" title="Presentation Slides"></iframe>' +
            '</div>' +
            '<p class="abstract-text" style="margin-top: 14px;">' + escapeHtml(paperItem.abstract) + '</p>' +
          '</details>'
        : '<details class="collapsible-details">' +
            '<summary>View Panel Overview</summary>' +
            '<p class="abstract-text" style="margin-top: 12px;">' + escapeHtml(paperItem.abstract || paperItem.description) + '</p>' +
          '</details>';

    hero.innerHTML =
      '<div class="paper-meta-top">' +
        '<span class="time-badge">' + escapeHtml(paperItem.time) + '</span>' +
        '<span class="duration-pill">' + escapeHtml(paperItem.duration) + '</span>' +
      '</div>' +
      '<div class="presenter-row" style="margin-top: 10px;">' +
        '<span class="paper-num-badge">' + escapeHtml(paperItem.paperNumber || 'Panel Session') + '</span>' +
        '<span>' + escapeHtml(paperItem.presenter || 'All Panelists') + '</span>' +
      '</div>' +
      '<h1 class="paper-hero-title">' + escapeHtml(paperItem.title) + '</h1>' +
      (tagsHtml ? '<div class="tag-list">' + tagsHtml + '</div>' : '') +
      slideSection;
  }

  function renderConnectionStatus(mode) {
    const el = document.getElementById('connection-status');
    if (!el) return;
    if (mode === 'live') {
      el.innerHTML =
        '<span><span class="status-dot status-dot--live"></span><strong>Connected to Google Sheets</strong> — Live translation &amp; sync active.</span>' +
        '<a href="' + escapeHtml(cfg.SPREADSHEET_URL) + '" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Open Sheet ↗</a>';
    } else {
      el.innerHTML =
        '<span><span class="status-dot status-dot--demo"></span><strong>Local Preview Mode</strong> — Entries are saved in your browser until <code>APPS_SCRIPT_URL</code> is set in <code>js/config.js</code>.</span>' +
        '<a href="' + escapeHtml(cfg.SPREADSHEET_URL) + '" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Target Google Sheet ↗</a>';
    }
  }

  function renderEntries(items) {
    const listEl = document.getElementById('entries-list');
    const countEl = document.getElementById('entries-count');
    countEl.textContent = String(items.length);

    if (items.length === 0) {
      listEl.innerHTML =
        '<div class="entry-card" style="text-align: center; color: var(--text-muted);">' +
          'No guestbook entries yet for this session. Be the first to leave a question or comment!' +
        '</div>';
      return;
    }

    listEl.innerHTML = items
      .map(function (item) {
        const hasReply = Boolean(item.reply_ko && item.reply_ko.trim());
        const selectedClass = item.selected_for_discussion ? ' entry-card--selected' : '';
        const selectedBadge = item.selected_for_discussion
          ? '<span class="discussion-badge">Selected for General Discussion</span>'
          : '';

        const replyHtml = hasReply
          ? '<div class="reply-box" data-entry-id="' + escapeHtml(item.id) + '">' +
              '<div class="reply-header">' +
                '<span class="reply-title">Presenter Reply</span>' +
                '<div class="lang-switcher" role="group" aria-label="Reply language">' +
                  '<button type="button" class="lang-switch-btn active" data-lang="en">English</button>' +
                  '<button type="button" class="lang-switch-btn" data-lang="zh">中文</button>' +
                  '<button type="button" class="lang-switch-btn" data-lang="ja">日本語</button>' +
                  '<button type="button" class="lang-switch-btn" data-lang="ko">한국어</button>' +
                '</div>' +
              '</div>' +
              '<p class="reply-body">' + escapeHtml(item.reply_en || item.reply_ko) + '</p>' +
            '</div>'
          : '';

        return (
          '<article class="entry-card' + selectedClass + '" data-id="' + escapeHtml(item.id) + '">' +
            '<div class="entry-header">' +
              '<div>' +
                '<span class="entry-author">' + escapeHtml(item.author_name || 'Anonymous Guest') + '</span>' +
                (item.affiliation ? '<span class="entry-affiliation">· ' + escapeHtml(item.affiliation) + '</span>' : '') +
              '</div>' +
              '<div class="entry-meta-right">' +
                selectedBadge +
                '<span class="lang-badge">' + escapeHtml(item.source_lang || 'auto') + '</span>' +
                '<span style="font-size: 0.78rem; color: var(--text-muted);">' + escapeHtml(formatDate(item.created_at)) + '</span>' +
              '</div>' +
            '</div>' +
            '<p class="entry-original">' + escapeHtml(item.original_text) + '</p>' +
            '<div class="ko-translation-box">' +
              '<div class="ko-translation-label">Korean Translation (for Presenter)</div>' +
              '<p class="ko-translation-text">' + escapeHtml(item.question_ko || item.original_text) + '</p>' +
            '</div>' +
            replyHtml +
            '<div class="presenter-tools">' +
              '<button type="button" class="btn-outline toggle-reply-form-btn">' +
                (hasReply ? 'Edit Presenter Reply (KO)' : 'Presenter Reply (in Korean)') +
              '</button>' +
              '<button type="button" class="btn-outline toggle-discussion-btn">' +
                (item.selected_for_discussion ? '★ Pinned for Discussion' : '☆ Pin for General Discussion') +
              '</button>' +
              '<form class="presenter-reply-form">' +
                '<div class="field-group" style="margin-bottom: 10px;">' +
                  '<label>Presenter Reply in Korean (automatically translated into EN, ZH, JA)</label>' +
                  '<textarea class="field-textarea reply-ko-input" placeholder="발표자 답변을 한국어로 입력하세요...">' + escapeHtml(item.reply_ko || '') + '</textarea>' +
                '</div>' +
                '<div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">' +
                  '<input type="password" class="field-input reply-passcode-input" style="max-width: 220px;" placeholder="Passcode (if configured)" />' +
                  '<button type="submit" class="btn-qa" style="background: #3A969C;">Save &amp; Translate Reply</button>' +
                '</div>' +
              '</form>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');

    // Wire up language switchers and presenter tools
    const itemById = {};
    items.forEach(function (it) { itemById[it.id] = it; });

    listEl.querySelectorAll('.entry-card').forEach(function (card) {
      const id = card.getAttribute('data-id');
      const entry = itemById[id];
      if (!entry) return;

      card.querySelectorAll('.lang-switch-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          card.querySelectorAll('.lang-switch-btn').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          const lang = btn.getAttribute('data-lang');
          const bodyEl = card.querySelector('.reply-body');
          if (!bodyEl) return;
          if (lang === 'en') bodyEl.textContent = entry.reply_en || entry.reply_ko;
          else if (lang === 'zh') bodyEl.textContent = entry.reply_zh || entry.reply_ko;
          else if (lang === 'ja') bodyEl.textContent = entry.reply_ja || entry.reply_ko;
          else bodyEl.textContent = entry.reply_ko;
        });
      });

      const toggleBtn = card.querySelector('.toggle-reply-form-btn');
      const replyForm = card.querySelector('.presenter-reply-form');
      if (toggleBtn && replyForm) {
        toggleBtn.addEventListener('click', function () {
          replyForm.classList.toggle('open');
        });

        replyForm.addEventListener('submit', async function (e) {
          e.preventDefault();
          const koText = replyForm.querySelector('.reply-ko-input').value.trim();
          const passcode = replyForm.querySelector('.reply-passcode-input').value;
          if (!koText) return;
          const submitBtn = replyForm.querySelector('button[type="submit"]');
          submitBtn.disabled = true;
          submitBtn.textContent = 'Translating...';
          try {
            await window.PanelAPI.submitReply({
              id: id,
              reply_ko: koText,
              passcode: passcode,
            });
            await loadEntries();
          } catch (err) {
            alert(err.message || 'Failed to save reply.');
          } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Save & Translate Reply';
          }
        });
      }

      const discBtn = card.querySelector('.toggle-discussion-btn');
      if (discBtn) {
        discBtn.addEventListener('click', async function () {
          try {
            await window.PanelAPI.toggleDiscussion(id, '');
            await loadEntries();
          } catch (err) {
            alert(err.message || 'Could not update discussion selection.');
          }
        });
      }
    });
  }

  async function loadEntries() {
    try {
      const res = await window.PanelAPI.listQuestions(paperItem.id, false);
      renderConnectionStatus(res.mode);
      renderEntries(res.items || []);
    } catch (err) {
      document.getElementById('entries-list').innerHTML =
        '<div class="entry-card" style="color: var(--coral);">Error loading entries: ' + escapeHtml(err.message) + '</div>';
    }
  }

  function wireForm() {
    const form = document.getElementById('guestbook-form');
    const feedback = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('submit-btn');

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const authorName = document.getElementById('author-name').value.trim();
      const affiliation = document.getElementById('author-affiliation').value.trim();
      const sourceLang = document.getElementById('source-lang').value;
      const originalText = document.getElementById('message-text').value.trim();

      if (!originalText) return;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting & Translating...';
      feedback.textContent = '';

      try {
        await window.PanelAPI.submitQuestion({
          paper_id: paperItem.id,
          paper_title: paperItem.title,
          author_name: authorName || 'Anonymous Guest',
          affiliation: affiliation,
          source_lang: sourceLang,
          original_text: originalText,
        });
        document.getElementById('message-text').value = '';
        feedback.textContent = 'Thank you! Your message has been added to the guestbook.';
        await loadEntries();
      } catch (err) {
        feedback.textContent = 'Error: ' + (err.message || 'Could not submit message.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Post to Guestbook';
      }
    });

    document.getElementById('refresh-btn').addEventListener('click', loadEntries);
  }

  renderPaperHero();
  wireForm();
  loadEntries();
})();
