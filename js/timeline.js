(function () {
  const data = window.PANEL_DATA;
  const cfg = window.PANEL_CONFIG;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderHeaderNav() {
    const nav = document.getElementById('top-nav');
    if (!nav) return;

    const links = [
      '<a class="nav-pill" href="#overview"><span class="nav-dot nav-dot--slate"></span>Overview</a>',
    ];

    data.schedule.forEach(function (item) {
      links.push(
        '<a class="nav-pill" href="#' + escapeHtml(item.id) + '">' +
          '<span class="nav-dot nav-dot--' + escapeHtml(item.color) + '"></span>' +
          escapeHtml(item.navLabel) +
        '</a>'
      );
    });

    nav.innerHTML = links.join('');
  }

  function renderOverview() {
    document.getElementById('panel-title').textContent = data.title;
    document.getElementById('panel-subtitle').textContent = data.subtitle;
    document.getElementById('panel-overview-text').textContent = data.overview;

    const guideGrid = document.getElementById('session-guide-grid');
    guideGrid.innerHTML = data.sessionGuide
      .map(function (g) {
        return (
          '<div class="guide-item">' +
            '<div class="guide-item-label">' + escapeHtml(g.label) + '</div>' +
            '<p class="guide-item-detail">' + escapeHtml(g.detail) + '</p>' +
          '</div>'
        );
      })
      .join('');

    const sheetLink = document.getElementById('footer-sheet-link');
    if (sheetLink && cfg.SPREADSHEET_URL) {
      sheetLink.href = cfg.SPREADSHEET_URL;
    }
  }

  function getInfographicIcon(id) {
    if (id === 'paper1') {
      return '<svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="18" cy="18" r="14" stroke="#E46453" stroke-width="4" stroke-dasharray="28 10"/><circle cx="18" cy="18" r="6" fill="#74C1C6"/></svg>';
    }
    if (id === 'paper2') {
      return '<svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="12" cy="14" r="6" fill="#6EC0C5" opacity="0.85"/><circle cx="24" cy="14" r="6" fill="#5A697E" opacity="0.85"/><circle cx="18" cy="24" r="6" fill="#E8BE3B" opacity="0.85"/></svg>';
    }
    if (id === 'paper3') {
      return '<svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true"><rect x="4" y="14" width="6" height="16" rx="2" fill="#E8BE3B"/><rect x="12" y="8" width="6" height="22" rx="2" fill="#5A697E"/><rect x="20" y="12" width="6" height="18" rx="2" fill="#6EC0C5"/><rect x="28" y="6" width="6" height="24" rx="2" fill="#E46453"/></svg>';
    }
    return '<svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="18" cy="18" r="14" stroke="#92C497" stroke-width="3"/><circle cx="18" cy="18" r="9" stroke="#5A697E" stroke-width="3"/><circle cx="18" cy="18" r="4" fill="#E46453"/></svg>';
  }

  function buildPaperMetaCard(item) {
    const qaHref = 'paper.html?id=' + encodeURIComponent(item.id);
    const tagsHtml = (item.tags || [])
      .map(function (t) { return '<span class="tag-chip">' + escapeHtml(t) + '</span>'; })
      .join('');

    return (
      '<article class="paper-meta-card">' +
        '<div class="paper-meta-top">' +
          '<span class="time-badge">' + escapeHtml(item.time) + '</span>' +
          '<span class="duration-pill">' + escapeHtml(item.duration) + '</span>' +
        '</div>' +
        '<div class="presenter-row">' +
          '<span class="paper-num-badge">' + escapeHtml(item.paperNumber) + '</span>' +
          '<span>' + escapeHtml(item.presenter) + '</span>' +
        '</div>' +
        '<a class="paper-title-link" href="' + qaHref + '">' +
          escapeHtml(item.title) +
        '</a>' +
        '<div class="tag-list">' + tagsHtml + '</div>' +
        '<div class="infographic-emblem">' +
          getInfographicIcon(item.id) +
          '<span>Click the presentation title or button below to open this paper\'s multilingual Q&amp;A &amp; Guestbook.</span>' +
        '</div>' +
        '<div class="cta-row">' +
          '<a class="btn-qa" href="' + qaHref + '">Open Q&amp;A Guestbook →</a>' +
          '<a class="btn-outline" href="' + escapeHtml(cfg.SLIDES_VIEW_URL) + '" target="_blank" rel="noopener noreferrer">Open Slides ↗</a>' +
        '</div>' +
      '</article>'
    );
  }

  function buildPaperContentCard(item) {
    return (
      '<div class="paper-content-card">' +
        '<div class="slide-frame-wrap">' +
          '<iframe src="' + escapeHtml(cfg.SLIDES_EMBED_URL) + '" allowfullscreen="true" loading="lazy" title="' + escapeHtml(item.paperNumber) + ' Slides"></iframe>' +
        '</div>' +
        '<div class="abstract-box">' +
          '<div class="abstract-label">Abstract</div>' +
          '<p class="abstract-text">' + escapeHtml(item.abstract) + '</p>' +
        '</div>' +
      '</div>'
    );
  }

  function buildMilestoneCard(item) {
    const isDiscussion = item.type === 'discussion';
    const extra = isDiscussion
      ? '<div id="discussion-preview-list" class="discussion-preview-list"></div>' +
        '<div class="cta-row">' +
          '<a class="btn-qa" href="paper.html?id=general">Open General Discussion Guestbook →</a>' +
          '<a class="btn-outline" href="' + escapeHtml(cfg.SPREADSHEET_URL) + '" target="_blank" rel="noopener noreferrer">View Shared Sheet ↗</a>' +
        '</div>'
      : '';

    return (
      '<article class="milestone-card">' +
        '<div class="paper-meta-top">' +
          '<span class="time-badge">' + escapeHtml(item.time) + '</span>' +
          '<span class="duration-pill">' + escapeHtml(item.duration) + '</span>' +
        '</div>' +
        '<h3 class="milestone-title">' + escapeHtml(item.title) + '</h3>' +
        '<p class="milestone-desc">' + escapeHtml(item.description) + '</p>' +
        extra +
      '</article>'
    );
  }

  function renderTimeline() {
    const root = document.getElementById('timeline-root');
    if (!root) return;

    let paperIndex = 0;
    const html = data.schedule
      .map(function (item, idx) {
        const themeClass = 'theme-' + item.color;
        let leftHtml = '';
        let rightHtml = '';
        let connectorSide = 'right';

        if (item.type === 'paper') {
          const metaCard = buildPaperMetaCard(item);
          const contentCard = buildPaperContentCard(item);
          if (paperIndex % 2 === 0) {
            leftHtml = metaCard;
            rightHtml = contentCard;
            connectorSide = 'left';
          } else {
            leftHtml = contentCard;
            rightHtml = metaCard;
            connectorSide = 'right';
          }
          paperIndex += 1;
        } else {
          const milestone = buildMilestoneCard(item);
          if (idx % 2 === 0) {
            leftHtml = milestone;
            rightHtml = '';
            connectorSide = 'left';
          } else {
            leftHtml = '';
            rightHtml = milestone;
            connectorSide = 'right';
          }
        }

        return (
          '<div class="timeline-row ' + themeClass + '" id="' + escapeHtml(item.id) + '">' +
            '<div class="timeline-cell">' + leftHtml + '</div>' +
            '<div class="timeline-spine-col" aria-hidden="true">' +
              '<div class="spine-bar"></div>' +
              '<div class="spine-node"></div>' +
              '<div class="spine-connector spine-connector--' + connectorSide + '"></div>' +
            '</div>' +
            '<div class="timeline-cell">' + rightHtml + '</div>' +
          '</div>'
        );
      })
      .join('');

    root.innerHTML = html;
  }

  async function loadDiscussionPreview() {
    const container = document.getElementById('discussion-preview-list');
    if (!container || !window.PanelAPI) return;

    try {
      const res = await window.PanelAPI.listQuestions('', true);
      const selected = res.items || [];
      if (selected.length === 0) {
        container.innerHTML =
          '<div class="discussion-mini-item">' +
            'No questions have been pinned for the General Discussion yet. Presenters will select 2–3 questions from the paper guestbooks during the session.' +
          '</div>';
        return;
      }

      container.innerHTML = selected
        .slice(0, 3)
        .map(function (q) {
          return (
            '<div class="discussion-mini-item">' +
              '<div class="discussion-mini-meta">Selected · ' + escapeHtml(q.paper_title) + ' · ' + escapeHtml(q.author_name) + '</div>' +
              '<div>' + escapeHtml(q.original_text) + '</div>' +
            '</div>'
          );
        })
        .join('');
    } catch (err) {
      container.innerHTML =
        '<div class="discussion-mini-item">Selected discussion questions will appear here once connected.</div>';
    }
  }

  renderHeaderNav();
  renderOverview();
  renderTimeline();
  loadDiscussionPreview();
})();
